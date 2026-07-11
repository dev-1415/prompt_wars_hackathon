document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const generatorForm = document.getElementById('generator-form');
    const apiKeyInput = document.getElementById('api-key');
    const busyLevelSelect = document.getElementById('busy-level');
    const dietaryInput = document.getElementById('dietary');
    const peopleCountInput = document.getElementById('people-count');
    const budgetInput = document.getElementById('budget');
    const generateBtn = document.getElementById('generate-btn');
    const btnText = generateBtn.querySelector('.btn-text');
    const spinner = generateBtn.querySelector('.spinner');
    
    const emptyState = document.getElementById('empty-state');
    const errorCard = document.getElementById('error-card');
    const errorMessage = document.getElementById('error-message');
    const dashboard = document.getElementById('dashboard');
    const dashboardSubtitle = document.getElementById('dashboard-subtitle');
    
    // Tab switching elements
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    // Meal Plan fields
    const meals = {
        breakfast: {
            title: document.getElementById('breakfast-title'),
            time: document.getElementById('breakfast-time'),
            desc: document.getElementById('breakfast-desc'),
            steps: document.getElementById('breakfast-steps')
        },
        lunch: {
            title: document.getElementById('lunch-title'),
            time: document.getElementById('lunch-time'),
            desc: document.getElementById('lunch-desc'),
            steps: document.getElementById('lunch-steps')
        },
        dinner: {
            title: document.getElementById('dinner-title'),
            time: document.getElementById('dinner-time'),
            desc: document.getElementById('dinner-desc'),
            steps: document.getElementById('dinner-steps')
        }
    };
    
    // Other Panels
    const groceryChecklist = document.getElementById('grocery-checklist-items');
    const groceryCount = document.getElementById('grocery-count');
    const groceryProgress = document.getElementById('grocery-progress');
    const progressText = document.getElementById('progress-text');
    
    const subsGrid = document.getElementById('subs-items-grid');
    
    const totalEstimatedCost = document.getElementById('total-estimated-cost');
    const comparisonSection = document.getElementById('comparison-section');
    const spentLabel = document.getElementById('spent-label');
    const targetLabel = document.getElementById('target-label');
    const budgetMeter = document.getElementById('budget-meter');
    const feasibilityRating = document.getElementById('feasibility-rating');
    const feasibilityExplanation = document.getElementById('feasibility-explanation');
    const feasibilityCard = document.getElementById('feasibility-card');

    // Load API Key from local storage if exists
    const savedApiKey = localStorage.getItem('gemini_api_key');
    if (savedApiKey) {
        apiKeyInput.value = savedApiKey;
    }

    // Tab Navigation Logic
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Toggle active buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Toggle active panels
            tabPanels.forEach(panel => {
                if (panel.id === targetTab) {
                    panel.classList.add('active');
                } else {
                    panel.classList.remove('active');
                }
            });
        });
    });

    // Form Submission
    generatorForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Save API key
        const apiKey = apiKeyInput.value.trim();
        localStorage.setItem('gemini_api_key', apiKey);
        
        // UI Loading State
        btnText.classList.add('hidden');
        spinner.classList.remove('hidden');
        generateBtn.disabled = true;
        errorCard.classList.add('hidden');
        
        const requestData = {
            api_key: apiKey,
            busy_level: busyLevelSelect.value,
            dietary_restrictions: dietaryInput.value.trim() || 'None',
            number_of_people: parseInt(peopleCountInput.value) || 2,
            target_budget: budgetInput.value ? parseInt(budgetInput.value) : null
        };
        
        try {
            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestData)
            });
            
            const result = await response.json();
            
            if (!response.ok) {
                throw new Error(result.error || 'Something went wrong while generating the cooking plan.');
            }
            
            const normalizedData = normalizeData(result);
            renderDashboard(normalizedData, requestData.target_budget);
            
        } catch (err) {
            console.error(err);
            errorMessage.textContent = err.message;
            errorCard.classList.remove('hidden');
            dashboard.classList.add('hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } finally {
            btnText.classList.remove('hidden');
            spinner.classList.add('hidden');
            generateBtn.disabled = false;
        }
    });

    function normalizeData(data) {
        if (!data) return data;
        
        // Handle grocery_list
        if (data.groceryList && !data.grocery_list) {
            data.grocery_list = data.groceryList;
        }
        if (data.grocery_list) {
            data.grocery_list.forEach(item => {
                if (item.estimatedCostInr !== undefined && item.estimated_cost_inr === undefined) {
                    item.estimated_cost_inr = item.estimatedCostInr;
                }
            });
        }
        
        // Handle substitutions
        if (data.substitutions) {
            data.substitutions.forEach(sub => {
                if (sub.originalIngredient !== undefined && sub.original_ingredient === undefined) {
                    sub.original_ingredient = sub.originalIngredient;
                }
                if (sub.substituteIngredient !== undefined && sub.substitute_ingredient === undefined) {
                    sub.substitute_ingredient = sub.substituteIngredient;
                }
            });
        }
        
        // Handle budget_analysis
        if (data.budgetAnalysis && !data.budget_analysis) {
            data.budget_analysis = data.budgetAnalysis;
        }
        if (data.budget_analysis) {
            if (data.budget_analysis.estimatedTotalCostInr !== undefined && data.budget_analysis.estimated_total_cost_inr === undefined) {
                data.budget_analysis.estimated_total_cost_inr = data.budget_analysis.estimatedTotalCostInr;
            }
            if (data.budget_analysis.isFeasible !== undefined && data.budget_analysis.is_feasible === undefined) {
                data.budget_analysis.is_feasible = data.budget_analysis.isFeasible;
            }
        }
        
        return data;
    }

    // Render Data into Dashboard
    function renderDashboard(data, targetBudget) {
        // Hide empty state, show dashboard
        emptyState.classList.add('hidden');
        dashboard.classList.remove('hidden');
        
        // Update subtitle
        dashboardSubtitle.textContent = `Custom cooking plan for ${peopleCountInput.value} person(s) | Prefs: ${dietaryInput.value || 'None'}`;
        
        // 1. Populate Meals
        populateMealCard('breakfast', data.breakfast);
        populateMealCard('lunch', data.lunch);
        populateMealCard('dinner', data.dinner);
        
        // 2. Populate Grocery List
        groceryChecklist.innerHTML = '';
        if (data.grocery_list && data.grocery_list.length > 0) {
            groceryCount.textContent = data.grocery_list.length;
            groceryCount.classList.remove('hidden');
            
            data.grocery_list.forEach((item, idx) => {
                const li = document.createElement('li');
                li.className = 'grocery-item';
                li.innerHTML = `
                    <div class="grocery-item-left">
                        <input type="checkbox" class="grocery-checkbox" id="grocery-item-${idx}">
                        <span class="grocery-text">${item.item} (${item.quantity})</span>
                    </div>
                    <span class="grocery-cost">₹${item.estimated_cost_inr}</span>
                `;
                
                // Add event listener to checkbox for progress calculation
                const checkbox = li.querySelector('.grocery-checkbox');
                checkbox.addEventListener('change', updateGroceryProgress);
                
                // Clicking the item container toggles checkbox
                li.addEventListener('click', (e) => {
                    if (e.target !== checkbox) {
                        checkbox.checked = !checkbox.checked;
                        // Trigger change event manually
                        checkbox.dispatchEvent(new Event('change'));
                    }
                });
                
                groceryChecklist.appendChild(li);
            });
            updateGroceryProgress();
        } else {
            groceryChecklist.innerHTML = '<li class="grocery-item">No grocery items needed.</li>';
            groceryCount.textContent = '0';
            updateGroceryProgress();
        }
        
        // 3. Populate Substitutions
        subsGrid.innerHTML = '';
        if (data.substitutions && data.substitutions.length > 0) {
            data.substitutions.forEach(sub => {
                const card = document.createElement('div');
                card.className = 'sub-card';
                card.innerHTML = `
                    <div class="sub-header">
                        <span class="sub-orig">${sub.original_ingredient}</span>
                        <span class="sub-arrow">➔</span>
                        <span class="sub-repl">${sub.substitute_ingredient}</span>
                    </div>
                    <p class="sub-reason">${sub.reason}</p>
                `;
                subsGrid.appendChild(card);
            });
        } else {
            subsGrid.innerHTML = '<p class="text-secondary">No substitutions needed for this plan.</p>';
        }
        
        // 4. Populate Budget Analysis
        const totalCost = data.budget_analysis.estimated_total_cost_inr;
        totalEstimatedCost.textContent = `₹${totalCost}`;
        
        if (targetBudget) {
            comparisonSection.classList.remove('hidden');
            spentLabel.textContent = `₹${totalCost}`;
            targetLabel.textContent = `₹${targetBudget}`;
            
            // Calculate percentage
            const percentage = Math.min((totalCost / targetBudget) * 100, 100);
            budgetMeter.style.width = `${percentage}%`;
            
            // Reset styles
            budgetMeter.className = 'meter-fill';
            if (totalCost <= targetBudget) {
                budgetMeter.classList.add('within-budget');
            } else {
                budgetMeter.classList.add('over-budget');
            }
        } else {
            comparisonSection.classList.add('hidden');
        }
        
        // Feasibility card updates
        feasibilityRating.textContent = data.budget_analysis.is_feasible ? 'Feasible & Within Budget' : 'Exceeds Target Budget';
        feasibilityRating.className = 'status-indicator';
        feasibilityRating.classList.add(data.budget_analysis.is_feasible ? 'feasible' : 'not-feasible');
        feasibilityExplanation.textContent = data.budget_analysis.explanation;
        
        // Smooth scroll to top of dashboard on creation
        dashboard.scrollIntoView({ behavior: 'smooth' });
    }

    function populateMealCard(mealType, mealData) {
        const target = meals[mealType];
        if (!mealData) return;
        
        target.title.textContent = mealData.name;
        target.time.textContent = mealData.prep_time_minutes;
        target.desc.textContent = mealData.description;
        
        target.steps.innerHTML = '';
        if (mealData.instructions && mealData.instructions.length > 0) {
            mealData.instructions.forEach(step => {
                const li = document.createElement('li');
                li.textContent = step;
                target.steps.appendChild(li);
            });
        }
    }

    // Update the grocery completion progress bar and text
    function updateGroceryProgress() {
        const checkboxes = document.querySelectorAll('.grocery-checkbox');
        if (checkboxes.length === 0) {
            groceryProgress.style.width = '0%';
            progressText.textContent = '0% Completed';
            return;
        }
        
        const checkedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
        const percentage = Math.round((checkedCount / checkboxes.length) * 100);
        
        groceryProgress.style.width = `${percentage}%`;
        progressText.textContent = `${percentage}% Completed (${checkedCount}/${checkboxes.length})`;
    }
});
