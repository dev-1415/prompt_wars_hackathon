import os
import json
from flask import Flask, request, jsonify, render_template, send_from_directory
import google.generativeai as genai
import typing_extensions as typing
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__, static_folder='static', template_folder='templates')

# Define structured schema to prevent hallucinations and structural format mismatches
class Meal(typing.TypedDict):
    name: str
    description: str
    prep_time_minutes: int
    instructions: list[str]

class GroceryItem(typing.TypedDict):
    item: str
    quantity: str
    estimated_cost_inr: int

class Substitution(typing.TypedDict):
    original_ingredient: str
    substitute_ingredient: str
    reason: str

class BudgetAnalysis(typing.TypedDict):
    estimated_total_cost_inr: int
    is_feasible: bool
    explanation: str

class CookingPlan(typing.TypedDict):
    breakfast: Meal
    lunch: Meal
    dinner: Meal
    grocery_list: list[GroceryItem]
    substitutions: list[Substitution]
    budget_analysis: BudgetAnalysis

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/generate', methods=['POST'])
def generate_plan():
    data = request.json or {}
    
    # 1. Get input options
    busy_level = data.get('busy_level', 'moderate') # e.g. low, moderate, high
    dietary_restrictions = data.get('dietary_restrictions', 'None')
    number_of_people = data.get('number_of_people', 1)
    target_budget = data.get('target_budget') # optional target budget in INR
    user_api_key = data.get('api_key')
    
    # 2. Setup Gemini API Key
    # Priority: 1. User provided key in request 2. Environment variable
    api_key = user_api_key or os.getenv('GEMINI_API_KEY')
    if not api_key:
        return jsonify({'error': 'Gemini API Key is required. Please provide it in the settings panel or set it as GEMINI_API_KEY in the server environment.'}), 400
    
    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel(
            model_name="gemini-3.5-flash",
            system_instruction=(
                "You are an expert chef and meal planner specializing in Indian cuisine and market pricing. "
                "Your task is to generate a realistic, daily cooking to-do list and meal plan (Breakfast, Lunch, Dinner) "
                "based on the user's day, dietary preferences, and target budget in Indian Rupees (INR / ₹).\n\n"
                "Strict Anti-Hallucination Guidelines:\n"
                "1. All estimated ingredient costs MUST be in INR (₹) and match realistic, local Indian market prices (e.g., standard rates for vegetables, rice, lentils, dairy, oil).\n"
                "2. The meal preparations, cooking steps, and preparation times must match the busy level. If the user is highly busy, recommend easy, quick-to-prepare recipes.\n"
                "3. Ensure the budget analysis correctly computes the sum of the grocery list and compares it logically to the user's target budget (if provided). If no target budget is specified, determine if the plan is economically reasonable for an average Indian household (typically under ₹300-500 per day depending on the count of people).\n"
                "4. Only recommend genuine cooking ingredients and standard kitchen-safe substitutions."
            )
        )
        
        # Build prompt
        prompt = f"""
        Generate a daily cooking plan for {number_of_people} person(s).
        - User's Busy Level: {busy_level}
        - Dietary Restrictions: {dietary_restrictions}
        - Target Budget: {f"₹{target_budget} INR" if target_budget else "Not specified"}
        
        Ensure that the entire plan matches these constraints perfectly. Return a structured JSON object according to the requested schema.
        """
        
        response = model.generate_content(
            prompt,
            generation_config={
                "response_mime_type": "application/json",
                "response_schema": CookingPlan,
                "temperature": 0.1, # Keep temperature very low to prevent hallucinations and ensure logical pricing
            }
        )
        
        # Parse the structured JSON response
        result_json = json.loads(response.text)
        return jsonify(result_json)
        
    except Exception as e:
        return jsonify({'error': f"Failed to generate cooking plan: {str(e)}"}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)
