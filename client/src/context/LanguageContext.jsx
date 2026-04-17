import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en'); // 'en' or 'hi'

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  const translations = {
    en: {
      title: 'AI Crop Recommendation System',
      subtitle: 'Get the best crop suggestions based on your soil, weather, and location conditions.',
      nitrogen: 'Nitrogen (N) - mg/kg',
      phosphorus: 'Phosphorus (P) - mg/kg',
      potassium: 'Potassium (K) - mg/kg',
      temperature: 'Temperature (°C)',
      humidity: 'Humidity (%)',
      ph: 'pH Level',
      rainfall: 'Rainfall (mm)',
      location: 'Location (State/District)',
      season: 'Season',
      waterAvailability: 'Water Availability',
      getRecommendation: 'Get Recommendations',
      resetForm: 'Reset Form',
      fillSampleData: 'Auto-fill Sample Data',
      chatbotTitle: 'Agriculture Assistant',
      askSomething: 'Ask something about farming...',
      cropsLoading: 'Analyzing your soil data. Please wait...',
    },
    hi: {
      title: 'एआई फसल अनुशंसा प्रणाली',
      subtitle: 'अपनी मिट्टी, मौसम और स्थान की स्थिति के आधार पर सर्वोत्तम फसल सुझाव प्राप्त करें।',
      nitrogen: 'नाइट्रोजन (N) - mg/kg',
      phosphorus: 'फास्फोरस (P) - mg/kg',
      potassium: 'पोटेशियम (K) - mg/kg',
      temperature: 'तापमान (°C)',
      humidity: 'नमी (%)',
      ph: 'pH स्तर',
      rainfall: 'वर्षा (mm)',
      location: 'स्थान (राज्य/जिला)',
      season: 'मौसम',
      waterAvailability: 'पानी की उपलब्धता',
      getRecommendation: 'अनुशंसा प्राप्त करें',
      resetForm: 'फॉर्म रीसेट करें',
      fillSampleData: 'नमूना डेटा भरें',
      chatbotTitle: 'कृषि सहायक',
      askSomething: 'खेती के बारे में कुछ पूछें...',
      cropsLoading: 'आपके मिट्टी डेटा का विश्लेषण किया जा रहा है। कृपया प्रतीक्षा करें...',
    }
  };

  const t = (key) => translations[language][key] || key;

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
