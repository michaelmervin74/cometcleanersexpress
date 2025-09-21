/**
 * CometCleanersExpress.com - Price Calculator
 * Interactive pricing calculator for all services
 */

// Pricing data from Comet Cleaners official pricing
const PRICING_DATA = {
    "wash_fold": {
        base_rate: 1.99,
        tiers: [
            { min: 0, max: 999, rate: 1.99, discount: 0 }
        ]
    },
    "laundry": {
        "standard_dress_shirt": 3.97,
        "pants_shorts_jeans": 5.97,
        "jeans_medium_heavy_starch": 6.97
    },
    "dry_cleaning": {
        "blouse": 5.97,
        "sweater": 7.97,
        "shirt": 5.97,
        "pants_shorts": 5.97,
        "blazer": 7.97,
        "skirt": 7.97,
        "dress": 11.97,
        "two_pc_suit": 13.94,
        "tie_scarf": 5.97,
        "coat": 21.97
    },
    "household": {
        "any_size_comforter": 27.97,
        "down_comforter": 32.97,
        "any_size_blanket": 14.97,
        "tablecloth": 14.97,
        "sheets_per_set": 9.97,
        "curtains": 28.97
    },
    "sneaker_cleaning": {
        "athletic": 25.00,
        "casual": 20.00,
        "premium": 35.00,
        "restoration": 45.00
    },
    "alterations": {
        "hem_pants": 15.00,
        "hem_dress": 20.00,
        "take_in": 25.00,
        "let_out": 30.00,
        "resize": 40.00
    }
};

// Additional fees
const ADDITIONAL_FEES = {
    rush_service: 5.00,
    special_handling: 3.00
};

// Form field templates for different services
const FORM_TEMPLATES = {
    "wash_fold": {
        fields: [
            {
                type: "number",
                name: "weight",
                label: "Weight (lbs)",
                placeholder: "Enter weight in pounds",
                min: 1,
                max: 100,
                required: true
            }
        ]
    },
    "laundry": {
        fields: [
            {
                type: "select",
                name: "item_type",
                label: "Item Type",
                options: [
                    { value: "standard_dress_shirt", text: "Standard Dress Shirt", price: 3.97 },
                    { value: "pants_shorts_jeans", text: "Pants/Shorts/Jeans", price: 5.97 },
                    { value: "jeans_medium_heavy_starch", text: "Jeans (Medium-Heavy Starch)", price: 6.97 }
                ],
                required: true
            },
            {
                type: "number",
                name: "quantity",
                label: "Quantity",
                placeholder: "Number of items",
                min: 1,
                max: 50,
                required: true
            }
        ]
    },
    "dry_cleaning": {
        fields: [
            {
                type: "select",
                name: "item-type",
                label: "Item Type",
                required: true,
                options: [
                    { value: "", text: "Select item type" },
                    { value: "blouse", text: "Blouse - $5.97" },
                    { value: "sweater", text: "Sweater - $7.97" },
                    { value: "shirt", text: "Shirt - $5.97" },
                    { value: "pants_shorts", text: "Pants/Shorts - $5.97" },
                    { value: "blazer", text: "Blazer - $7.97" },
                    { value: "skirt", text: "Skirt - $7.97" },
                    { value: "dress", text: "Dress - $11.97" },
                    { value: "two_pc_suit", text: "2-Pc Suit - $13.94" },
                    { value: "tie_scarf", text: "Tie/Scarf - $5.97" },
                    { value: "coat", text: "Coat - $21.97" }
                ]
            },
            {
                type: "number",
                name: "quantity",
                label: "Quantity",
                required: true,
                min: 1,
                max: 50,
                value: 1
            }
        ]
    },
    "household": {
        fields: [
            {
                type: "select",
                name: "item_type",
                label: "Household Item",
                options: [
                    { value: "any_size_comforter", text: "Any Size Comforter - $27.97" },
                    { value: "down_comforter", text: "Down Comforter - $32.97" },
                    { value: "any_size_blanket", text: "Any Size Blanket - $14.97" },
                    { value: "tablecloth", text: "Tablecloth - $14.97" },
                    { value: "sheets_per_set", text: "Sheets (Per Set) - $9.97" },
                    { value: "curtains", text: "Curtains - $28.97" }
                ],
                required: true
            },
            {
                type: "number",
                name: "quantity",
                label: "Quantity",
                placeholder: "Number of items",
                min: 1,
                max: 10,
                required: true
            }
        ]
    },
    "wash-fold": {
        fields: [
            {
                type: "number",
                name: "weight",
                label: "Weight (pounds)",
                required: true,
                min: 1,
                max: 100,
                step: 0.5,
                placeholder: "Enter weight in pounds"
            },
            {
                type: "select",
                name: "load-type",
                label: "Load Type",
                required: false,
                options: [
                    { value: "mixed", text: "Mixed Colors" },
                    { value: "whites", text: "Whites Only" },
                    { value: "colors", text: "Colors Only" }
                ]
            }
        ]
    },
    "alterations": {
        fields: [
            {
                type: "select",
                name: "alteration-type",
                label: "Alteration Type",
                required: true,
                options: [
                    { value: "", text: "Select alteration type" },
                    { value: "hem_pants", text: "Hem Pants" },
                    { value: "hem_dress", text: "Hem Dress" },
                    { value: "take_in", text: "Take In (Waist)" },
                    { value: "let_out", text: "Let Out (Waist)" },
                    { value: "resize", text: "Resize Garment" }
                ]
            },
            {
                type: "number",
                name: "quantity",
                label: "Quantity",
                required: true,
                min: 1,
                max: 10,
                value: 1
            }
        ]
    },
    "sneaker-cleaning": {
        fields: [
            {
                type: "select",
                name: "sneaker-type",
                label: "Sneaker Type",
                required: true,
                options: [
                    { value: "", text: "Select sneaker type" },
                    { value: "athletic", text: "Athletic Sneakers" },
                    { value: "casual", text: "Casual Sneakers" },
                    { value: "premium", text: "Designer/Premium" },
                    { value: "restoration", text: "Restoration Service" }
                ]
            },
            {
                type: "number",
                name: "pairs",
                label: "Number of Pairs",
                required: true,
                min: 1,
                max: 10,
                value: 1
            }
        ]
    }
};

/**
 * Initialize price calculator
 */
document.addEventListener('DOMContentLoaded', function() {
    initializePriceCalculator();
});

function initializePriceCalculator() {
    const serviceTypeSelect = document.getElementById('service-type');
    const dynamicFields = document.getElementById('dynamic-fields');
    
    if (serviceTypeSelect && dynamicFields) {
        // Listen for service type changes
        serviceTypeSelect.addEventListener('change', function() {
            const selectedService = this.value;
            updateDynamicFields(selectedService);
        });
        
        // Initialize with empty state
        updateDynamicFields('');
    }
}

/**
 * Update dynamic form fields based on service type
 */
function updateDynamicFields(serviceType) {
    const dynamicFields = document.getElementById('dynamic-fields');
    if (!dynamicFields) return;
    
    // Clear existing fields
    dynamicFields.innerHTML = '';
    
    if (!serviceType || !FORM_TEMPLATES[serviceType]) {
        return;
    }
    
    const template = FORM_TEMPLATES[serviceType];
    
    template.fields.forEach(field => {
        const fieldElement = createFormField(field);
        dynamicFields.appendChild(fieldElement);
    });
}

/**
 * Create form field element
 */
function createFormField(fieldConfig) {
    const fieldGroup = document.createElement('div');
    fieldGroup.className = 'form-group';
    
    const label = document.createElement('label');
    label.className = 'form-label';
    label.textContent = fieldConfig.label;
    if (fieldConfig.required) {
        label.innerHTML += ' *';
    }
    label.setAttribute('for', fieldConfig.name);
    
    let input;
    
    if (fieldConfig.type === 'select') {
        input = document.createElement('select');
        input.className = 'form-select';
        input.name = fieldConfig.name;
        input.id = fieldConfig.name;
        input.required = fieldConfig.required;
        
        fieldConfig.options.forEach(option => {
            const optionElement = document.createElement('option');
            optionElement.value = option.value;
            optionElement.textContent = option.text;
            input.appendChild(optionElement);
        });
    } else {
        input = document.createElement('input');
        input.type = fieldConfig.type;
        input.className = 'form-input';
        input.name = fieldConfig.name;
        input.id = fieldConfig.name;
        input.required = fieldConfig.required;
        
        if (fieldConfig.min !== undefined) input.min = fieldConfig.min;
        if (fieldConfig.max !== undefined) input.max = fieldConfig.max;
        if (fieldConfig.step !== undefined) input.step = fieldConfig.step;
        if (fieldConfig.value !== undefined) input.value = fieldConfig.value;
        if (fieldConfig.placeholder) input.placeholder = fieldConfig.placeholder;
    }
    
    fieldGroup.appendChild(label);
    fieldGroup.appendChild(input);
    
    return fieldGroup;
}

/**
 * Update calculator form based on selected service type
 */
function updateCalculatorForm() {
    const serviceType = document.getElementById('service-type').value;
    const dynamicFields = document.getElementById('dynamic-fields');
    
    if (!dynamicFields) {
        console.error('Dynamic fields container not found');
        return;
    }
    
    // Clear existing fields
    dynamicFields.innerHTML = '';
    
    if (!serviceType) {
        return;
    }
    
    const template = FORM_TEMPLATES[serviceType];
    if (!template) {
        console.error('No template found for service type:', serviceType);
        return;
    }
    
    // Create form fields based on template
    template.fields.forEach(fieldConfig => {
        const fieldElement = createFormField(fieldConfig);
        dynamicFields.appendChild(fieldElement);
    });
}

/**
 * Calculate price based on form data
 */
function calculatePrice() {
    const serviceType = document.getElementById('service-type').value;
    
    if (!serviceType) {
        showPriceResult('Please select a service type first.', 'error');
        return;
    }
    
    let basePrice = 0;
    let breakdown = [];
    
    try {
        // Get form data from dynamic fields
        const formData = new FormData();
        const dynamicFields = document.getElementById('dynamic-fields');
        const inputs = dynamicFields.querySelectorAll('input, select');
        
        inputs.forEach(input => {
            if (input.name && input.value) {
                formData.append(input.name, input.value);
            }
        });
        
        switch (serviceType) {
            case 'dry_cleaning':
                basePrice = calculateDryCleaningPrice(formData, breakdown);
                break;
            case 'wash_fold':
                basePrice = calculateWashFoldPrice(formData, breakdown);
                break;
            case 'laundry':
                basePrice = calculateLaundryPrice(formData, breakdown);
                break;
            case 'household':
                basePrice = calculateHouseholdPrice(formData, breakdown);
                break;
            case 'alterations':
                basePrice = calculateAlterationsPrice(formData, breakdown);
                break;
            case 'sneaker_cleaning':
                basePrice = calculateSneakerCleaningPrice(formData, breakdown);
                break;
            default:
                throw new Error('Invalid service type');
        }
        
        // Add additional fees
        let additionalFees = 0;
        if (formData.get('rush-service')) {
            additionalFees += ADDITIONAL_FEES.rush_service;
            breakdown.push({ item: 'Rush Service', price: ADDITIONAL_FEES.rush_service });
        }
        
        if (formData.get('special-handling')) {
            additionalFees += ADDITIONAL_FEES.special_handling;
            breakdown.push({ item: 'Special Handling', price: ADDITIONAL_FEES.special_handling });
        }
        
        const totalPrice = basePrice + additionalFees;
        
        showPriceResult(null, 'success', totalPrice, breakdown, serviceType);
        
        // Track calculation
        if (typeof gtag !== 'undefined') {
            gtag('event', 'price_calculation', {
                event_category: 'engagement',
                event_label: serviceType,
                value: Math.round(totalPrice * 100) // Convert to cents
            });
        }
        
    } catch (error) {
        console.error('Price calculation error:', error);
        showPriceResult('There was an error calculating the price. Please check your inputs and try again.', 'error');
    }
}

/**
 * Calculate dry cleaning price
 */
function calculateDryCleaningPrice(formData, breakdown) {
    const itemType = formData.get('item-type');
    const quantity = parseInt(formData.get('quantity')) || 1;
    
    if (!itemType) {
        throw new Error('Please select an item type');
    }
    
    const unitPrice = PRICING_DATA.dry_cleaning[itemType];
    if (!unitPrice) {
        throw new Error('Invalid item type');
    }
    
    const totalPrice = unitPrice * quantity;
    
    breakdown.push({
        item: `${quantity}x ${getItemDisplayName(itemType)}`,
        price: totalPrice
    });
    
    return totalPrice;
}

/**
 * Calculate laundry price
 */
function calculateLaundryPrice(formData, breakdown) {
    const itemType = formData.get('item_type');
    const quantity = parseInt(formData.get('quantity')) || 1;
    
    if (!itemType) {
        throw new Error('Please select an item type');
    }
    
    const price = PRICING_DATA.laundry[itemType];
    if (!price) {
        throw new Error('Invalid item type');
    }
    
    const totalPrice = price * quantity;
    breakdown.push({
        item: `${getItemDisplayName(itemType)} (${quantity}x)`,
        price: totalPrice
    });
    
    return totalPrice;
}

/**
 * Calculate household items price
 */
function calculateHouseholdPrice(formData, breakdown) {
    const itemType = formData.get('item_type');
    const quantity = parseInt(formData.get('quantity')) || 1;
    
    if (!itemType) {
        throw new Error('Please select a household item');
    }
    
    const price = PRICING_DATA.household[itemType];
    if (!price) {
        throw new Error('Invalid household item type');
    }
    
    const totalPrice = price * quantity;
    breakdown.push({
        item: `${getHouseholdDisplayName(itemType)} (${quantity}x)`,
        price: totalPrice
    });
    
    return totalPrice;
}

/**
 * Calculate wash & fold price
 */
function calculateWashFoldPrice(formData, breakdown) {
    const weight = parseFloat(formData.get('weight'));
    
    if (!weight || weight <= 0) {
        throw new Error('Please enter a valid weight');
    }
    
    // Determine pricing tier
    let rate = PRICING_DATA.wash_fold.base_rate;
    let tier = 'Standard';
    
    for (const tierData of PRICING_DATA.wash_fold.tiers) {
        if (weight >= tierData.min && weight <= tierData.max) {
            rate = tierData.rate;
            if (tierData.discount > 0) {
                tier = `Volume Discount (${Math.round(tierData.discount * 100)}% off)`;
            }
            break;
        }
    }
    
    const totalPrice = weight * rate;
    
    breakdown.push({
        item: `${weight} lbs @ $${rate.toFixed(2)}/lb (${tier})`,
        price: totalPrice
    });
    
    return totalPrice;
}

/**
 * Calculate alterations price
 */
function calculateAlterationsPrice(formData, breakdown) {
    const alterationType = formData.get('alteration-type');
    const quantity = parseInt(formData.get('quantity')) || 1;
    
    if (!alterationType) {
        throw new Error('Please select an alteration type');
    }
    
    const unitPrice = PRICING_DATA.alterations[alterationType];
    if (!unitPrice) {
        throw new Error('Invalid alteration type');
    }
    
    const totalPrice = unitPrice * quantity;
    
    breakdown.push({
        item: `${quantity}x ${getAlterationDisplayName(alterationType)}`,
        price: totalPrice
    });
    
    return totalPrice;
}

/**
 * Calculate sneaker cleaning price
 */
function calculateSneakerCleaningPrice(formData, breakdown) {
    const sneakerType = formData.get('sneaker-type');
    const pairs = parseInt(formData.get('pairs')) || 1;
    
    if (!sneakerType) {
        throw new Error('Please select a sneaker type');
    }
    
    const unitPrice = PRICING_DATA.sneaker_cleaning[sneakerType];
    if (!unitPrice) {
        throw new Error('Invalid sneaker type');
    }
    
    const totalPrice = unitPrice * pairs;
    
    breakdown.push({
        item: `${pairs} pair(s) ${getSneakerDisplayName(sneakerType)}`,
        price: totalPrice
    });
    
    return totalPrice;
}

/**
 * Show price calculation result
 */
function showPriceResult(message, type, totalPrice = null, breakdown = [], serviceType = null) {
    const priceDisplay = document.getElementById('price-display');
    if (!priceDisplay) return;
    
    if (type === 'error') {
        priceDisplay.innerHTML = `
            <div class="price-error">
                <svg class="error-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <h3>Error</h3>
                <p>${message}</p>
            </div>
        `;
    } else if (type === 'success' && totalPrice !== null) {
        let breakdownHtml = '';
        if (breakdown.length > 0) {
            breakdownHtml = '<div class="price-breakdown"><h4>Price Breakdown:</h4><ul>';
            breakdown.forEach(item => {
                breakdownHtml += `<li><span class="breakdown-item">${item.item}</span><span class="breakdown-price">$${item.price.toFixed(2)}</span></li>`;
            });
            breakdownHtml += '</ul></div>';
        }
        
        priceDisplay.innerHTML = `
            <div class="price-success">
                <svg class="success-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                <h3>Your Estimate</h3>
                <div class="total-price">$${totalPrice.toFixed(2)}</div>
                <p class="price-note">Estimated total price (prices may vary based on item condition and special requirements)</p>
                ${breakdownHtml}
                <div class="price-actions">
                    <a href="/schedule-pickup.html" class="btn btn-primary btn-large">Schedule Pickup</a>
                    <button onclick="resetCalculator()" class="btn btn-outline">Calculate Another</button>
                </div>
            </div>
        `;
    }
    
    // Add animation
    priceDisplay.style.opacity = '0';
    setTimeout(() => {
        priceDisplay.style.opacity = '1';
    }, 100);
}

/**
 * Get display name for item type
 */
function getItemDisplayName(itemType) {
    const names = {
        'suit': 'Men\'s Suit',
        'shirt': 'Dress Shirt',
        'pants': 'Dress Pants',
        'coat': 'Coat/Jacket',
        'blouse': 'Blouse/Shirt',
        'dress_simple': 'Simple Dress',
        'dress_complex': 'Complex Dress',
        'silk_blouse': 'Silk Blouse'
    };
    return names[itemType] || itemType;
}

/**
 * Get display name for alteration type
 */
function getAlterationDisplayName(alterationType) {
    const names = {
        'hem_pants': 'Hem Pants',
        'hem_dress': 'Hem Dress',
        'take_in': 'Take In (Waist)',
        'let_out': 'Let Out (Waist)',
        'resize': 'Resize Garment'
    };
    return names[alterationType] || alterationType;
}

/**
 * Get display name for sneaker type
 */
function getSneakerDisplayName(sneakerType) {
    const names = {
        'athletic': 'Athletic Sneakers',
        'casual': 'Casual Sneakers',
        'premium': 'Designer/Premium',
        'restoration': 'Restoration Service'
    };
    return names[sneakerType] || sneakerType;
}

/**
 * Get display name for household item type
 */
function getHouseholdDisplayName(itemType) {
    const names = {
        'any_size_comforter': 'Any Size Comforter',
        'down_comforter': 'Down Comforter',
        'any_size_blanket': 'Any Size Blanket',
        'tablecloth': 'Tablecloth',
        'sheets_per_set': 'Sheets (Per Set)',
        'curtains': 'Curtains'
    };
    return names[itemType] || itemType;
}

/**
 * Reset calculator to initial state
 */
function resetCalculator() {
    const form = document.getElementById('price-calculator-form');
    const dynamicFields = document.getElementById('dynamic-fields');
    const priceDisplay = document.getElementById('price-display');
    
    if (form) form.reset();
    if (dynamicFields) dynamicFields.innerHTML = '';
    if (priceDisplay) {
        priceDisplay.innerHTML = `
            <div class="price-placeholder">
                <svg class="calculator-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                </svg>
                <h3>Your Estimate</h3>
                <p>Select a service and enter your details to see pricing</p>
            </div>
        `;
    }
}

// Global function for HTML onclick handlers
window.calculatePrice = calculatePrice;
window.updateCalculatorForm = updateCalculatorForm;
window.resetCalculator = resetCalculator;
