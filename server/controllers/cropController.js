const { applyRules } = require('../utils/ruleEngine');
const { generateCropRecommendation } = require('../services/geminiService');

const getRecommendation = async (req, res) => {
    try {
        const { formData, language } = req.body;
        
        if (!formData || !formData.location || !formData.season || formData.rainfall == null) {
            return res.status(400).json({ error: 'Missing required form fields.' });
        }

        const constraints = applyRules(formData);
        
        const recommendations = await generateCropRecommendation(formData, constraints, language || 'en');
        
        return res.json(recommendations);
    } catch (error) {
        console.error('Error generating recommendation:', error);
        res.status(500).json({ error: error.message || 'Error communicating with AI.' });
    }
};

module.exports = { getRecommendation };
