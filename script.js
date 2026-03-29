// ==================== CONSULTATION CATEGORIES DATA ====================
const consultationCategories = [
    {
        category: "Health",
        subcategories: ["Healthcare", "Nutrition & Diet", "Psychological / Mental Health", "Fitness & Sports"]
    },
    {
        category: "Business",
        subcategories: ["Business & Management", "Startup & Entrepreneurship", "HR Consultation", "Marketing & Sales", "Digital Marketing", "CSR & Social Impact"]
    },
    {
        category: "Technology",
        subcategories: ["IT & Software", "Cybersecurity", "Cloud & DevOps", "Data Analytics & AI"]
    },
    {
        category: "Education",
        subcategories: ["Academic Consultation", "Career Consultation", "Skill Development"]
    },
    {
        category: "Finance",
        subcategories: ["Financial Planning", "Tax Consultation", "Insurance Consultation"]
    },
    {
        category: "Legal",
        subcategories: ["Legal Consultation", "Intellectual Property (IP)"]
    },
    {
        category: "Engineering",
        subcategories: ["Engineering Services", "Quality Management", "Safety & Industrial"]
    },
    {
        category: "Design",
        subcategories: ["Architecture", "Interior Design", "Fashion & Image"]
    },
    {
        category: "Public Sector",
        subcategories: ["Government / Policy", "Urban & Infrastructure"]
    },
    {
        category: "Environment",
        subcategories: ["Environmental Consultation", "Energy & Power"]
    },
    {
        category: "Agriculture",
        subcategories: ["Agricultural Consultation"]
    },
    {
        category: "Media & Service",
        subcategories: ["Media & Entertainment", "Public Relations (PR)", "Event Management", "Hospitality & Tourism"]
    },
    {
        category: "Logistics & Trade",
        subcategories: ["Supply Chain & Logistics", "Retail & E-commerce"]
    },
    {
        category: "Others",
        subcategories: ["Real Estate", "Travel & Immigration", "Risk Management", "Life / Spiritual Consultation"]
    }
];

// ==================== EXPERTISE SELECTION FOR RETIREES ====================
let selectedExpertise = [];

// Initialize expertise selection when user selects "Retiree"
document.addEventListener('DOMContentLoaded', function() {
    // Add expertise selection to retiree signup
    const userTypes = document.querySelectorAll('.user-type[data-type="retiree"]');
    userTypes.forEach(type => {
        type.addEventListener('click', function() {
            setTimeout(() => {
                addExpertiseFieldToForm();
            }, 100);
        });
    });
    
    // Load previously selected expertise
    const savedExpertise = localStorage.getItem('selectedExpertise');
    if (savedExpertise) {
        selectedExpertise = JSON.parse(savedExpertise);
    }
});

function addExpertiseFieldToForm() {
    const signupForm = document.getElementById('signupForm');
    if (!signupForm || document.getElementById('expertiseField')) return;
    
    const expertiseHTML = `
        <div class="form-group" id="expertiseField">
            <label>
                <i class="fas fa-star"></i> Areas of Expertise
            </label>
            <div style="margin: 1rem 0;">
                <button type="button" class="btn-secondary" onclick="openExpertiseSelection()" style="width: 100%; padding: 12px;">
                    <i class="fas fa-list"></i> Select Your Consultation Fields
                </button>
                <div id="selectedExpertiseDisplay" style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1rem; min-height: 40px;">
                    ${selectedExpertise.map(item => 
                        `<span style="background: #4361ee; color: white; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.85rem;">${item}</span>`
                    ).join('')}
                </div>
            </div>
            <input type="hidden" id="userExpertise" name="expertise" value='${JSON.stringify(selectedExpertise)}'>
        </div>
    `;
    
    // Insert before submit button
    const submitButton = signupForm.querySelector('.btn-primary');
    if (submitButton) {
        submitButton.insertAdjacentHTML('beforebegin', expertiseHTML);
    }
}

function openExpertiseSelection() {
    // Create modal for expertise selection
    const modalHTML = `
        <div class="modal" id="expertiseModal" style="display: flex;">
            <div class="modal-content" style="max-width: 800px; max-height: 80vh; overflow-y: auto;">
                <span class="close-modal" onclick="closeExpertiseModal()">&times;</span>
                <h2>Select Your Expertise Areas</h2>
                <p>Choose from 40+ consultation fields (select multiple):</p>
                
                <div id="expertiseOptions" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 0.5rem; margin: 1.5rem 0; max-height: 400px; overflow-y: auto; padding: 1rem; background: #f8f9ff; border-radius: 8px;">
                    ${consultationCategories.flatMap(cat => 
                        cat.subcategories.map(sub => `
                            <button type="button" class="expertise-option" onclick="toggleExpertise('${sub}')" 
                                style="padding: 0.75rem; border: 2px solid ${selectedExpertise.includes(sub) ? '#4361ee' : '#e9ecef'}; 
                                       background: ${selectedExpertise.includes(sub) ? '#4361ee' : 'white'}; 
                                       color: ${selectedExpertise.includes(sub) ? 'white' : 'inherit'};
                                       border-radius: 8px; cursor: pointer; text-align: left;">
                                ${sub}
                            </button>
                        `)
                    ).join('')}
                </div>
                
                <div style="margin: 1.5rem 0;">
                    <h4>Selected Expertise (${selectedExpertise.length}):</h4>
                    <div id="selectedExpertiseList" style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem; min-height: 50px; padding: 1rem; background: #f8f9ff; border-radius: 8px;">
                        ${selectedExpertise.map(item => `
                            <span style="background: #4361ee; color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem; display: inline-flex; align-items: center;">
                                ${item}
                                <button onclick="removeExpertise('${item}')" style="background: none; border: none; color: white; margin-left: 0.5rem; cursor: pointer; font-size: 1.2rem;">×</button>
                            </span>
                        `).join('')}
                    </div>
                </div>
                
                <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
                    <button class="btn-secondary" onclick="closeExpertiseModal()">Cancel</button>
                    <button class="btn-primary" onclick="saveExpertiseSelection()">Save Selection (${selectedExpertise.length})</button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to page
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function toggleExpertise(expertise) {
    const index = selectedExpertise.indexOf(expertise);
    if (index === -1) {
        selectedExpertise.push(expertise);
    } else {
        selectedExpertise.splice(index, 1);
    }
    
    // Update button appearance
    const button = document.querySelector(`.expertise-option[onclick="toggleExpertise('${expertise}')"]`);
    if (button) {
        button.style.background = selectedExpertise.includes(expertise) ? '#4361ee' : 'white';
        button.style.color = selectedExpertise.includes(expertise) ? 'white' : 'inherit';
        button.style.borderColor = selectedExpertise.includes(expertise) ? '#4361ee' : '#e9ecef';
    }
    
    // Update selected list
    updateExpertiseDisplay();
}

function removeExpertise(expertise) {
    selectedExpertise = selectedExpertise.filter(item => item !== expertise);
    updateExpertiseDisplay();
}

function updateExpertiseDisplay() {
    // Update modal list
    const listContainer = document.getElementById('selectedExpertiseList');
    if (listContainer) {
        listContainer.innerHTML = selectedExpertise.map(item => `
            <span style="background: #4361ee; color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem; display: inline-flex; align-items: center;">
                ${item}
                <button onclick="removeExpertise('${item}')" style="background: none; border: none; color: white; margin-left: 0.5rem; cursor: pointer; font-size: 1.2rem;">×</button>
            </span>
        `).join('');
    }
    
    // Update save button count
    const saveButton = document.querySelector('.modal-content .btn-primary');
    if (saveButton) {
        saveButton.textContent = `Save Selection (${selectedExpertise.length})`;
    }
    
    // Update form display
    const displayContainer = document.getElementById('selectedExpertiseDisplay');
    if (displayContainer) {
        displayContainer.innerHTML = selectedExpertise.map(item => 
            `<span style="background: #4361ee; color: white; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.85rem;">${item}</span>`
        ).join('');
    }
    
    // Update hidden input
    const hiddenInput = document.getElementById('userExpertise');
    if (hiddenInput) {
        hiddenInput.value = JSON.stringify(selectedExpertise);
    }
}

function closeExpertiseModal() {
    const modal = document.getElementById('expertiseModal');
    if (modal) {
        modal.remove();
    }
}

function saveExpertiseSelection() {
    if (selectedExpertise.length === 0) {
        alert('Please select at least one area of expertise');
        return;
    }
    
    // Save to localStorage
    localStorage.setItem('selectedExpertise', JSON.stringify(selectedExpertise));
    
    // Update form
    updateExpertiseDisplay();
    
    // Close modal
    closeExpertiseModal();
    
    // Show confirmation
    showNotification(`Selected ${selectedExpertise.length} expertise areas`, 'success');
}

// ==================== UPDATE SIGNUP FUNCTION ====================
// Update your existing handleSignup function to include expertise
async function handleSignup(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const userType = document.getElementById('signupUserType').value;
    const terms = document.getElementById('terms').checked;
    
    // Get expertise for retirees
    let expertise = [];
    if (userType === 'retiree') {
        expertise = selectedExpertise;
        if (expertise.length === 0) {
            showNotification('Please select at least one area of expertise', 'error');
            return;
        }
    }
    
    // Validation (keep your existing validation)
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    if (!terms) {
        showNotification('Please accept the terms and conditions', 'error');
        return;
    }
    
    if (password.length < 8) {
        showNotification('Password must be at least 8 characters long', 'error');
        return;
    }
    
    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const existingUser = users.find(u => u.email === email);
    
    if (existingUser) {
        showNotification('Email already registered', 'error');
        return;
    }
    
    // Create new user WITH EXPERTISE
    const newUser = {
        id: Date.now().toString(),
        name: `${firstName} ${lastName}`,
        email,
        password,
        userType,
        expertise: userType === 'retiree' ? expertise : [],
        profileComplete: false,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto login
    const currentUser = {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        userType: newUser.userType,
        expertise: newUser.expertise,
        profileComplete: false
    };
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    showNotification('Account created successfully!', 'success');
    
    // Clear expertise selection
    selectedExpertise = [];
    localStorage.removeItem('selectedExpertise');
    
    // Redirect to profile setup
    setTimeout(() => {
        window.location.href = 'profile-setup.html';
    }, 1500);
}