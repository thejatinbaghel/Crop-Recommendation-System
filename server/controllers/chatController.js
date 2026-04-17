const { generateChatResponse } = require('../services/geminiService');

const chatWithAssistant = async (req, res) => {
    try {
        const { history, question, language } = req.body;
        
        if (!question) {
            return res.status(400).json({ error: 'Question is required.' });
        }

        const answer = await generateChatResponse(history || [], question, language || 'en');
        
        return res.json({ answer });
    } catch (error) {
         console.error('Error in chat generation:', error);
         res.status(500).json({ error: error.message || 'Error chatting with AI.' });
    }
};

module.exports = { chatWithAssistant };
