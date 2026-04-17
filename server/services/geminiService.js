const { GoogleGenAI } = require('@google/genai');

// We use process.env.GEMINI_API_KEY
const ai = new GoogleGenAI({});

const generateCropRecommendation = async (data, constraints, language) => {
    try {
        const prompt = `You are an expert agricultural advisor in India.
        
Based on the following conditions for a farm:
- Nitrogen (N): ${data.nitrogen}
- Phosphorus (P): ${data.phosphorus}
- Potassium (K): ${data.potassium}
- Temperature: ${data.temperature} °C
- Humidity: ${data.humidity} %
- pH level: ${data.ph}
- Rainfall: ${data.rainfall} mm
- Location: ${data.location}
- Season: ${data.season}
- Water availability: ${data.waterAvailability}

Hard Constraints (Rule Engine applied):
${constraints.length > 0 ? constraints.map(c => '- ' + c).join('\n') : 'None'}

Tasks:
* Suggest top 3 most suitable crops.
* Explain why each crop is suitable.
* Mention water requirement.
* Mention expected profit potential in Indian context.
* Keep explanation simple for farmers.
* Provide the response primarily in ${language === 'hi' ? 'Hindi text format (but keys remain English)' : 'English'}.

Return response STRICTLY in valid JSON format ONLY, without markdown code blocks, using this schema:
{
  "crops": [
    {
      "name": "Crop Name",
      "reason": "Reason for suitability",
      "water_requirement": "Water requirement details",
      "profit_potential": "Estimated profit potential details"
    }
  ]
}`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-lite',
            contents: prompt,
            config: {
                temperature: 0.2, // low temperature for consistent JSON output
            }
        });

        let responseText = response.text;
        // Clean up markdown wrapping if present
        if (responseText.startsWith('\`\`\`json')) {
            responseText = responseText.replace(/\`\`\`json\n/g, '').replace(/\`\`\`$/g, '');
        } else if (responseText.startsWith('\`\`\`')) {
            responseText = responseText.replace(/\`\`\`\n/g, '').replace(/\`\`\`$/g, '');
        }

        const jsonResult = JSON.parse(responseText.trim());
        return jsonResult;

    } catch (error) {
        console.error('Gemini API Error:', error);

        const errorMsg = (error.message || error.toString()).toLowerCase();
        // Local Fallback Engine for Quota/Rate Limiting (429) or other API errors
        if (errorMsg.includes('429') || errorMsg.includes('quota') || errorMsg.includes('rate limit')) {
            console.log('API Quota Exceeded. Using Local Fallback Recommendation Engine.');

            let recommendedCrops = [];

            // Simple rule-based fallback logic
            if (data.rainfall > 150 && data.waterAvailability !== 'Low') {
                recommendedCrops.push({
                    name: "Rice (Local Fallback)",
                    reason: "High rainfall and water availability making it ideal for rice cultivation.",
                    water_requirement: "High",
                    profit_potential: "Consistently good given the high local demand."
                });
            } else if (data.rainfall < 50) {
                recommendedCrops.push({
                    name: "Pearl Millet / Bajra (Local Fallback)",
                    reason: "Extremely drought resistant and suited for low rainfall conditions.",
                    water_requirement: "Low",
                    profit_potential: "Moderate, but highly reliable in dry zones."
                });
            } else {
                recommendedCrops.push({
                    name: "Wheat (Local Fallback)",
                    reason: "Adaptable to moderate conditions and generally a reliable staple crop.",
                    water_requirement: "Moderate",
                    profit_potential: "Stable profit margins due to consistent market price."
                });
            }

            if (data.ph < 6) {
                recommendedCrops.push({
                    name: "Potato (Local Fallback)",
                    reason: "Potatoes thrive in slightly acidic soil.",
                    water_requirement: "Moderate",
                    profit_potential: "High profitability if protected from late blight."
                });
            } else {
                recommendedCrops.push({
                    name: "Maize (Local Fallback)",
                    reason: "Versatile crop that grows well in broader pH ranges.",
                    water_requirement: "Moderate",
                    profit_potential: "Strong potential due to animal feed and industrial demand."
                });
            }

            recommendedCrops.push({
                name: "Legumes / Pulses (Local Fallback)",
                reason: "Improves soil health by fixing nitrogen, highly recommended as a rotation crop.",
                water_requirement: "Low to Moderate",
                profit_potential: "Good profitability with lower fertilizer input costs."
            });

            return { crops: recommendedCrops };
        }

        throw new Error('Failed to generate crop recommendation from AI.');
    }
};

const generateChatResponse = async (history, newQuestion, language) => {
    try {
        let conversation = history.map(msg => `${msg.role === 'user' ? 'Farmer' : 'Advisor'}: ${msg.content}`).join('\n');

        const prompt = `You are an expert, friendly agricultural advisor in India helping a farmer.
Conversation History:
${conversation}

Farmer: ${newQuestion}

Provide a helpful, simple, and practical answer to the farmer's question.
If they mention farming details, cater to their context.
Please answer primarily in ${language === 'hi' ? 'Hindi' : 'English'}.

Respond directly to the farmer without any conversational filler prefixes.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-lite',
            contents: prompt,
            config: {
                temperature: 0.6,
            }
        });

        return response.text;

    } catch (error) {
        console.error('Gemini Chat API Error:', error);
        const errorMsg = (error.message || error.toString()).toLowerCase();
        if (errorMsg.includes('429') || errorMsg.includes('quota') || errorMsg.includes('rate limit')) {
            return "I am currently experiencing high traffic and reaching my AI usage limits. As a local fallback, I recommend checking local agricultural extension services or trying again in a few minutes.";
        }
        throw new Error('Failed to chat with AI.');
    }
}

module.exports = { generateCropRecommendation, generateChatResponse };
