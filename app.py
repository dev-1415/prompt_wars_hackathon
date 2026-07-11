from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from google import genai
from openai import AsyncOpenAI
import httpx
import os
import json
import logging
from dotenv import load_dotenv

load_dotenv()

log = logging.getLogger("varshaguard")

app = FastAPI(title="Monsoon Preparedness & Citizen Assistance")
app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

gemini_client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash")
MAPS_KEY = os.getenv("MAPS_KEY", "")

openai_key = os.getenv("OPENAI_API_KEY", "")
openai_client = AsyncOpenAI(api_key=openai_key) if openai_key else None
OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-4o-mini")

SUPPORTED_LANGUAGES = {
    "en": "English",
    "hi": "हिन्दी (Hindi)",
    "ta": "தமிழ் (Tamil)",
    "te": "తెలుగు (Telugu)",
    "mr": "मराठी (Marathi)",
}


# ---------------------------------------------------------------------------
# Weather helpers (Open-Meteo – free, no key required)
# ---------------------------------------------------------------------------

async def get_coordinates(city: str):
    async with httpx.AsyncClient(timeout=10) as client:
        resp = await client.get(
            "https://geocoding-api.open-meteo.com/v1/search",
            params={"name": city, "count": 1, "language": "en"},
        )
        data = resp.json()
        if "results" in data and data["results"]:
            r = data["results"][0]
            return {
                "lat": r["latitude"],
                "lon": r["longitude"],
                "name": r.get("name", city),
                "country": r.get("country", ""),
            }
    return None


async def get_weather(lat: float, lon: float):
    async with httpx.AsyncClient(timeout=10) as client:
        resp = await client.get(
            "https://api.open-meteo.com/v1/forecast",
            params={
                "latitude": lat,
                "longitude": lon,
                "current": ",".join([
                    "temperature_2m", "relative_humidity_2m",
                    "apparent_temperature", "precipitation", "rain",
                    "weather_code", "wind_speed_10m", "wind_direction_10m",
                ]),
                "daily": ",".join([
                    "weather_code", "temperature_2m_max", "temperature_2m_min",
                    "precipitation_sum", "rain_sum",
                    "precipitation_probability_max", "wind_speed_10m_max",
                ]),
                "timezone": "auto",
                "forecast_days": 7,
            },
        )
        return resp.json()


# ---------------------------------------------------------------------------
# Gemini helpers
# ---------------------------------------------------------------------------

def _parse_json_response(text: str) -> dict | None:
    text = text.strip()
    if text.startswith("```"):
        lines = text.split("\n", 1)
        text = lines[1] if len(lines) > 1 else text
        if text.endswith("```"):
            text = text[:-3]
        text = text.strip()
        if text.startswith("json"):
            text = text[4:].strip()
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        start = text.find("{")
        end = text.rfind("}") + 1
        if start != -1 and end > start:
            try:
                return json.loads(text[start:end])
            except json.JSONDecodeError:
                pass
    return None


async def _ask_gemini(prompt: str) -> str:
    """Try Gemini first; fall back to OpenAI on any error."""
    try:
        response = await gemini_client.aio.models.generate_content(
            model=GEMINI_MODEL,
            contents=prompt,
        )
        return response.text
    except Exception as e:
        log.warning("Gemini failed (%s), falling back to OpenAI", e)
        if not openai_client:
            raise
        return await _ask_openai(prompt)


async def _ask_openai(prompt: str) -> str:
    response = await openai_client.chat.completions.create(
        model=OPENAI_MODEL,
        messages=[{"role": "user", "content": prompt}],
    )
    return response.choices[0].message.content


# ---------------------------------------------------------------------------
# Guardrail classifier (Chain-of-Thought)
# ---------------------------------------------------------------------------

GUARDRAIL_PROMPT = """You are a strict query classifier for a Monsoon Preparedness & Citizen Assistance application.

Follow this Chain-of-Thought process exactly:

Step 1 – Topic Identification
Identify the core subject of the user's query in one sentence.

Step 2 – Relevance Assessment
Determine whether the query relates to ANY of these topics:
• Monsoon season, rainfall, weather forecasts or conditions
• Flood preparedness, water-logging, drainage issues
• Emergency preparedness, disaster management, evacuation
• Travel safety during monsoon / rain / storms
• Health & safety during monsoon (waterborne diseases, injuries, etc.)
• Emergency supplies, checklists, important documents
• Government advisories, helpline numbers, rescue services
• Infrastructure safety (roads, bridges, buildings in rain)
• Agricultural impact of monsoon
• General greetings or conversation starters (ALLOW – natural interaction)

Step 3 – Relevance Score (1-10) with reasoning
1-3  → Completely unrelated (cooking recipes, movie reviews, coding, etc.)
4-6  → Tangentially related (general safety, climate change)
7-10 → Directly related to monsoon preparedness

Step 4 – Decision
ALLOW if score >= 4, REJECT if score < 4.

User query: \"{query}\"

Respond ONLY with valid JSON – no markdown fences, no extra text:
{{"step1":"...","step2":"...","step3":"...","score":<int>,"decision":"ALLOW or REJECT"}}"""


async def classify_query(query: str) -> dict:
    prompt = GUARDRAIL_PROMPT.replace("{query}", query.replace('"', '\\"'))
    text = await _ask_gemini(prompt)
    result = _parse_json_response(text)
    if result and "decision" in result:
        return result
    return {"decision": "ALLOW", "score": 5, "step1": "parse-fallback"}


# ---------------------------------------------------------------------------
# Dashboard content generator
# ---------------------------------------------------------------------------

DASHBOARD_PROMPT = """You are a Monsoon Preparedness & Citizen Assistance expert.
Generate comprehensive, actionable dashboard content based on the weather data below.

IMPORTANT: Respond ENTIRELY in {lang_name}.

Location: {location}
Current Time (IST): {ist_time}
Weather Data:
{weather_json}

Factor the current IST time into your advice — for example:
• Night-time travel is riskier during monsoon (poor visibility, waterlogged roads hard to see).
• Morning/evening rush hours compound flood-related traffic jams.
• If it's late night, advise staying indoors until daylight if conditions are bad.
• Mention time-relevant tips (e.g. "carry a torch" at night, "avoid low-lying underpasses during evening commute").

Respond ONLY with valid JSON (no markdown fences):
{{
  "weather_summary": "2-3 sentence summary of current weather and monsoon implications, mentioning time of day context",
  "alert_level": "low|moderate|high|severe",
  "alert_message": "Brief alert if concerning, empty string if normal",
  "preparedness_plan": {{
    "before": ["5 actionable steps to take before heavy rain"],
    "during": ["5 actionable steps during heavy rain/flooding"],
    "after":  ["5 actionable steps after rain subsides"]
  }},
  "emergency_checklist": ["8-10 essential items/actions"],
  "travel_advisory": {{
    "status": "safe|caution|avoid",
    "message": "2-3 sentence travel advisory that considers the current time of day",
    "recommendations": ["5 travel safety tips relevant to current time"]
  }},
  "safety_tips": ["6 immediate safety recommendations"]
}}"""


async def generate_dashboard(weather_data: dict, location: str, language: str) -> dict:
    from datetime import datetime, timezone, timedelta
    ist = timezone(timedelta(hours=5, minutes=30))
    ist_now = datetime.now(ist).strftime("%I:%M %p, %A %d %B %Y")

    lang_name = SUPPORTED_LANGUAGES.get(language, "English")
    prompt = (
        DASHBOARD_PROMPT
        .replace("{lang_name}", lang_name)
        .replace("{location}", location)
        .replace("{ist_time}", ist_now)
        .replace("{weather_json}", json.dumps(weather_data, indent=2))
    )
    text = await _ask_gemini(prompt)
    result = _parse_json_response(text)
    return result or {"error": "Failed to generate dashboard content"}


# ---------------------------------------------------------------------------
# Chat response generator
# ---------------------------------------------------------------------------

CHAT_SYSTEM = """You are a Monsoon Preparedness & Citizen Assistance expert chatbot.
You help people prepare for and stay safe during the monsoon season.

RULES:
• Respond ENTIRELY in {lang_name}.
• Be specific to the user's location and current weather when possible.
• Provide practical, actionable advice with safety measures and emergency info.
• Keep answers focused and well-structured. Use bullet points when listing items.
• If the user asks about a specific city's weather or a route between two places,
  the system will automatically fetch that data and display it on the dashboard.
  Acknowledge this naturally — e.g. "Let me pull up the weather for [city]..." or
  "I'm checking the route conditions for you...". Keep your text response helpful
  and conversational; the dashboard/route results will appear separately.

Current location: {location}
Current weather data:
{weather_json}

Conversation so far:
{history}

User's question: {query}"""


async def generate_chat_response(
    query: str,
    weather_data: dict | None,
    location: str,
    language: str,
    history: list,
) -> str:
    lang_name = SUPPORTED_LANGUAGES.get(language, "English")
    weather_json = json.dumps(weather_data, indent=2) if weather_data else "Not available"

    history_text = ""
    for msg in history[-10:]:
        role = "User" if msg.get("role") == "user" else "Assistant"
        history_text += f"{role}: {msg.get('content', '')}\n"

    prompt = (
        CHAT_SYSTEM
        .replace("{lang_name}", lang_name)
        .replace("{location}", location or "Not specified")
        .replace("{weather_json}", weather_json)
        .replace("{history}", history_text or "None")
        .replace("{query}", query)
    )
    return await _ask_gemini(prompt)


REJECT_PROMPT = """The user asked something unrelated to monsoon preparedness.
Politely tell them (in {lang_name}) that you specialise in monsoon preparedness,
weather safety, emergency planning, and travel advisories. Keep it brief and
friendly, and suggest what kinds of questions you CAN help with."""


# ---------------------------------------------------------------------------
# Intent classifier for agentic actions
# ---------------------------------------------------------------------------

INTENT_PROMPT = """You are an intent classifier for a Monsoon Preparedness app.
Analyse the user's message and determine if they are:
1. Asking about weather/preparedness for a SPECIFIC CITY
2. Asking about a ROUTE between two places
3. Just having a general conversation / asking a general question

Follow this Chain-of-Thought:

Step 1 – Does the message mention a specific city/place for weather info?
Step 2 – Does the message mention two places (origin and destination) suggesting travel/route?
Step 3 – Does the message mention a travel mode? Map common terms:
  - "drive", "car", "cab", "taxi" → "driving"
  - "walk", "on foot" → "walking"
  - "bike", "motorcycle", "scooter", "two wheeler", "ride", "scooty" → "bicycling"
  - "bus", "train", "metro", "transit", "public transport" → "transit"
  If no mode is mentioned, use "driving" as default.
Step 4 – Classify and extract.

User message: "{query}"

Respond ONLY with valid JSON (no markdown fences):
{{
  "intent": "city" | "route" | "general",
  "city": "extracted city name or empty string",
  "origin": "extracted origin or empty string (only for route intent)",
  "destination": "extracted destination or empty string (only for route intent)",
  "mode": "driving" | "walking" | "bicycling" | "transit",
  "reasoning": "one-sentence explanation"
}}"""


async def classify_intent(query: str) -> dict:
    prompt = INTENT_PROMPT.replace("{query}", query.replace('"', '\\"'))
    text = await _ask_gemini(prompt)
    result = _parse_json_response(text)
    if result and "intent" in result:
        return result
    return {"intent": "general", "city": "", "origin": "", "destination": "", "reasoning": "fallback"}


# ---------------------------------------------------------------------------
# Pydantic request models
# ---------------------------------------------------------------------------

class WeatherRequest(BaseModel):
    city: str

class DashboardRequest(BaseModel):
    city: str
    language: str = "en"

class ChatRequest(BaseModel):
    message: str
    city: str = ""
    language: str = "en"
    history: list = []
    weather_data: dict | None = None


# ---------------------------------------------------------------------------
# API routes
# ---------------------------------------------------------------------------

@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    return templates.TemplateResponse(request, "index.html")


@app.get("/api/languages")
async def get_languages():
    return SUPPORTED_LANGUAGES


@app.post("/api/weather")
async def weather_endpoint(req: WeatherRequest):
    coords = await get_coordinates(req.city)
    if not coords:
        return {"error": f"City '{req.city}' not found. Please try another name."}
    weather = await get_weather(coords["lat"], coords["lon"])
    weather["location"] = coords
    return weather


@app.post("/api/dashboard")
async def dashboard_endpoint(req: DashboardRequest):
    coords = await get_coordinates(req.city)
    if not coords:
        return {"error": f"City '{req.city}' not found."}
    weather = await get_weather(coords["lat"], coords["lon"])
    location_str = f"{coords['name']}, {coords['country']}"
    dashboard = await generate_dashboard(weather, location_str, req.language)
    return {
        "weather": weather,
        "location": coords,
        "dashboard": dashboard,
    }


@app.post("/api/chat")
async def chat_endpoint(req: ChatRequest):
    import asyncio

    try:
        guardrail_task = asyncio.create_task(classify_query(req.message))
        intent_task = asyncio.create_task(classify_intent(req.message))
        classification, intent = await asyncio.gather(guardrail_task, intent_task)
    except Exception as e:
        log.warning("Guardrail/intent classification error: %s", e)
        classification = {"decision": "ALLOW", "score": 5}
        intent = {"intent": "general"}

    log.info("Intent: %s", intent.get("intent"))

    if classification.get("decision") == "REJECT":
        lang_name = SUPPORTED_LANGUAGES.get(req.language, "English")
        reject_text = await _ask_gemini(
            REJECT_PROMPT.replace("{lang_name}", lang_name)
        )
        return {
            "response": reject_text,
            "guardrail": classification,
            "blocked": True,
        }

    action = None

    if intent.get("intent") == "city" and intent.get("city"):
        city = intent["city"]
        try:
            coords = await get_coordinates(city)
            if coords:
                weather = await get_weather(coords["lat"], coords["lon"])
                location_str = f"{coords['name']}, {coords['country']}"
                dashboard = await generate_dashboard(weather, location_str, req.language)
                action = {
                    "type": "city_dashboard",
                    "city": city,
                    "data": {
                        "weather": weather,
                        "location": coords,
                        "dashboard": dashboard,
                    },
                }
                req.weather_data = weather
                req.city = city
        except Exception as e:
            log.warning("City action failed: %s", e)

    elif intent.get("intent") == "route" and intent.get("origin") and intent.get("destination"):
        origin = intent["origin"]
        destination = intent["destination"]
        mode = intent.get("mode", "driving")
        if mode not in TRAVEL_MODES:
            mode = "driving"
        if MAPS_KEY:
            try:
                directions = await get_directions(origin, destination, mode)
                if directions.get("status") != "OK" and mode != "driving":
                    log.warning("Mode '%s' returned %s, retrying with driving", mode, directions.get("status"))
                    mode = "driving"
                    directions = await get_directions(origin, destination, mode)
                if directions.get("status") == "OK":
                    route = directions["routes"][0]
                    leg = route["legs"][0]
                    overview = {
                        "origin": leg["start_address"],
                        "destination": leg["end_address"],
                        "distance": leg["distance"]["text"],
                        "duration": leg["duration"]["text"],
                        "start_location": leg["start_location"],
                        "end_location": leg["end_location"],
                        "warnings": route.get("warnings", []),
                        "mode": mode,
                    }
                    polyline = route.get("overview_polyline", {}).get("points", "")
                    waypoints = sample_waypoints(directions)
                    weather_list = await get_waypoint_weather(waypoints)

                    waypoint_summaries = []
                    for i, wp in enumerate(waypoints):
                        w = weather_list[i] if i < len(weather_list) else weather_list[0]
                        cur = w.get("current", {})
                        waypoint_summaries.append({
                            "lat": wp["lat"], "lng": wp["lng"],
                            "temp": cur.get("temperature_2m"),
                            "humidity": cur.get("relative_humidity_2m"),
                            "rain": cur.get("rain", cur.get("precipitation", 0)),
                            "wind": cur.get("wind_speed_10m"),
                            "weather_code": cur.get("weather_code"),
                        })

                    from datetime import datetime, timezone, timedelta
                    ist = timezone(timedelta(hours=5, minutes=30))
                    ist_now = datetime.now(ist).strftime("%I:%M %p, %A %d %B %Y")

                    lang_name = SUPPORTED_LANGUAGES.get(req.language, "English")
                    travel_mode_label = TRAVEL_MODES.get(mode, "Driving")
                    route_prompt = (
                        ROUTE_PROMPT
                        .replace("{lang_name}", lang_name)
                        .replace("{travel_mode_label}", travel_mode_label)
                        .replace("{ist_time}", ist_now)
                        .replace("{origin}", overview["origin"])
                        .replace("{destination}", overview["destination"])
                        .replace("{distance}", overview["distance"])
                        .replace("{duration}", overview["duration"])
                        .replace("{warnings}", json.dumps(overview["warnings"]) if overview["warnings"] else "None reported")
                        .replace("{waypoint_weather}", json.dumps(waypoint_summaries, indent=2))
                    )
                    text = await _ask_gemini(route_prompt)
                    analysis = _parse_json_response(text)

                    action = {
                        "type": "route_analysis",
                        "origin": origin,
                        "destination": destination,
                        "data": {
                            "overview": overview,
                            "polyline": polyline,
                            "waypoints": waypoint_summaries,
                            "analysis": analysis or {"error": "Failed to analyse route"},
                        },
                    }
            except Exception as e:
                log.warning("Route action failed: %s", e)

    try:
        response_text = await generate_chat_response(
            req.message,
            req.weather_data,
            req.city,
            req.language,
            req.history,
        )
    except Exception:
        response_text = "I've fetched the data for you — check the dashboard! Let me know if you have more questions." if action else "Sorry, I'm a bit overloaded right now. Please try again in a moment."

    result = {
        "response": response_text,
        "guardrail": classification,
        "blocked": False,
    }
    if action:
        result["action"] = action
    return result


# ---------------------------------------------------------------------------
# Route preparedness
# ---------------------------------------------------------------------------

TRAVEL_MODES = {
    "driving": "Driving (Car/Motorcycle)",
    "walking": "Walking",
    "bicycling": "Two Wheeler (Bike/Scooter)",
    "transit": "Public Transit (Bus/Train/Metro)",
}

ROUTE_PROMPT = """You are a Monsoon Preparedness & Route Safety expert.
Analyse the route and weather data below and provide travel preparedness advice.

IMPORTANT: Respond ENTIRELY in {lang_name}.
IMPORTANT: Tailor all advice specifically for the travel mode: {travel_mode_label}.
IMPORTANT: Factor in the current IST time — night travel, rush hours, and visibility matter.

Route: {origin} → {destination}
Travel Mode: {travel_mode_label}
Current Time (IST): {ist_time}
Distance: {distance}, Duration: {duration}
Route warnings from Maps API: {warnings}

Weather conditions along the route (sampled at waypoints):
{waypoint_weather}

Respond ONLY with valid JSON (no markdown fences):
{{
  "route_risk": "low|moderate|high|severe",
  "summary": "3-4 sentence overview of route conditions and monsoon risk, specific to {travel_mode_label}",
  "warnings": ["list of 3-5 specific warnings for this route and travel mode"],
  "recommendations": ["list of 5-6 actionable safety recommendations specific to {travel_mode_label}"],
  "emergency_stops": "Advice on where to stop/shelter if conditions worsen",
  "essentials": ["list of 5-6 items to carry for this journey by {travel_mode_label}"]
}}"""


async def get_directions(origin: str, destination: str, mode: str = "driving"):
    async with httpx.AsyncClient(timeout=15) as client:
        resp = await client.get(
            "https://maps.googleapis.com/maps/api/directions/json",
            params={
                "origin": origin,
                "destination": destination,
                "mode": mode,
                "key": MAPS_KEY,
                "alternatives": "false",
            },
        )
        return resp.json()


def sample_waypoints(route: dict, num_points: int = 5) -> list:
    """Extract evenly-spaced lat/lng points along the route legs."""
    steps = route["routes"][0]["legs"][0]["steps"]
    total = len(steps)
    if total <= num_points:
        indices = range(total)
    else:
        indices = [int(i * (total - 1) / (num_points - 1)) for i in range(num_points)]

    points = []
    for idx in indices:
        loc = steps[idx]["end_location"]
        points.append({"lat": loc["lat"], "lng": loc["lng"]})
    return points


async def get_waypoint_weather(points: list) -> list:
    """Fetch current weather for each waypoint from Open-Meteo."""
    lats = ",".join(str(p["lat"]) for p in points)
    lons = ",".join(str(p["lng"]) for p in points)

    async with httpx.AsyncClient(timeout=15) as client:
        resp = await client.get(
            "https://api.open-meteo.com/v1/forecast",
            params={
                "latitude": lats,
                "longitude": lons,
                "current": "temperature_2m,relative_humidity_2m,precipitation,rain,weather_code,wind_speed_10m",
                "timezone": "auto",
                "forecast_days": 1,
            },
        )
        data = resp.json()

    if isinstance(data, list):
        return data
    return [data]


class RouteRequest(BaseModel):
    origin: str
    destination: str
    language: str = "en"
    mode: str = "driving"


@app.post("/api/route")
async def route_endpoint(req: RouteRequest):
    if not MAPS_KEY:
        return {"error": "Maps API key not configured."}

    mode = req.mode if req.mode in TRAVEL_MODES else "driving"
    directions = await get_directions(req.origin, req.destination, mode)

    if directions.get("status") != "OK" and mode != "driving":
        log.warning("Mode '%s' returned %s for %s→%s, retrying with driving", mode, directions.get("status"), req.origin, req.destination)
        mode = "driving"
        directions = await get_directions(req.origin, req.destination, mode)

    if directions.get("status") != "OK":
        return {"error": f"Could not find route: {directions.get('status')}"}

    route = directions["routes"][0]
    leg = route["legs"][0]
    overview = {
        "origin": leg["start_address"],
        "destination": leg["end_address"],
        "distance": leg["distance"]["text"],
        "duration": leg["duration"]["text"],
        "start_location": leg["start_location"],
        "end_location": leg["end_location"],
        "mode": mode,
    }

    warnings = route.get("warnings", [])
    overview["warnings"] = warnings

    polyline = route.get("overview_polyline", {}).get("points", "")

    waypoints = sample_waypoints(directions)
    weather_list = await get_waypoint_weather(waypoints)

    waypoint_summaries = []
    for i, wp in enumerate(waypoints):
        w = weather_list[i] if i < len(weather_list) else weather_list[0]
        cur = w.get("current", {})
        waypoint_summaries.append({
            "lat": wp["lat"],
            "lng": wp["lng"],
            "temp": cur.get("temperature_2m"),
            "humidity": cur.get("relative_humidity_2m"),
            "rain": cur.get("rain", cur.get("precipitation", 0)),
            "wind": cur.get("wind_speed_10m"),
            "weather_code": cur.get("weather_code"),
        })

    from datetime import datetime, timezone, timedelta
    ist = timezone(timedelta(hours=5, minutes=30))
    ist_now = datetime.now(ist).strftime("%I:%M %p, %A %d %B %Y")

    lang_name = SUPPORTED_LANGUAGES.get(req.language, "English")
    travel_mode_label = TRAVEL_MODES.get(mode, "Driving")
    prompt = (
        ROUTE_PROMPT
        .replace("{lang_name}", lang_name)
        .replace("{travel_mode_label}", travel_mode_label)
        .replace("{ist_time}", ist_now)
        .replace("{origin}", overview["origin"])
        .replace("{destination}", overview["destination"])
        .replace("{distance}", overview["distance"])
        .replace("{duration}", overview["duration"])
        .replace("{warnings}", json.dumps(warnings) if warnings else "None reported")
        .replace("{waypoint_weather}", json.dumps(waypoint_summaries, indent=2))
    )

    text = await _ask_gemini(prompt)
    analysis = _parse_json_response(text)

    return {
        "overview": overview,
        "polyline": polyline,
        "waypoints": waypoint_summaries,
        "analysis": analysis or {"error": "Failed to analyse route"},
    }


@app.get("/api/maps-key")
async def maps_key_endpoint():
    return {"key": MAPS_KEY}


# ---------------------------------------------------------------------------
# Local dev
# ---------------------------------------------------------------------------

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)
