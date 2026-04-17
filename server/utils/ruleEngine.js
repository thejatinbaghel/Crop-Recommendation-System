// A simple rule-based engine to pre-filter or advise the Gemini model based on constraints.

const applyRules = (data) => {
    let constraints = [];
    
    if (data.rainfall < 50) {
        constraints.push('ABSOLUTELY DO NOT suggest Rice or any water-intensive crops. Suggest drought-resistant crops only.');
    }
    
    if (data.ph > 8) {
        constraints.push('The soil is highly alkaline. Avoid acidic crops. Suggest crops suitable for alkaline soil.');
    } else if (data.ph < 5.5) {
        constraints.push('The soil is acidic. Suggest crops suitable for acidic soil.');
    }

    if (data.waterAvailability === 'Low') {
        constraints.push('Water availability is extremely Low. Water-intensive crops must be strictly excluded.');
    }

    return constraints;
};

module.exports = { applyRules };
