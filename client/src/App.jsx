import React, { useState } from 'react';
import { Sprout, Languages, AlertCircle } from 'lucide-react';
import { useLanguage } from './context/LanguageContext';
import InputForm from './components/InputForm';
import RecommendationCard from './components/RecommendationCard';
import Chatbot from './components/Chatbot';

function App() {
  const { t, language, toggleLanguage } = useLanguage();
  const [recommendations, setRecommendations] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchRecommendations = async (formData) => {
    setIsLoading(true);
    setError('');
    setRecommendations(null);

    try {
      const res = await fetch('http://localhost:5000/api/recommend-crop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formData, language }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Failed to fetch recommendations');
      }
      
      if (data.crops && Array.isArray(data.crops)) {
        setRecommendations(data.crops);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred while communicating with the server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative pb-20">
      <nav className="bg-white/80 backdrop-blur-lg sticky top-0 z-40 border-b border-green-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 text-green-700">
            <div className="bg-green-100 p-2 rounded-xl">
              <Sprout className="w-6 h-6" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">{t('title')}</h1>
          </div>
          
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 bg-green-50 text-green-700 hover:bg-green-100 px-4 py-2 rounded-full font-medium transition text-sm"
          >
            <Languages className="w-4 h-4" />
            {language === 'en' ? 'हिंदी में बदलें' : 'English'}
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-lg text-gray-600 font-medium">{t('subtitle')}</p>
        </div>

        <InputForm onSubmit={fetchRecommendations} isLoading={isLoading} />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl flex items-start gap-3 shadow-sm">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        {recommendations && (
          <div className="space-y-6 animate-in slide-in-from-bottom flex flex-col gap-4 mt-8">
            <h2 className="text-2xl font-bold text-gray-800 text-center">Top Recommendations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((crop, idx) => (
                <RecommendationCard key={idx} crop={crop} rank={idx + 1} />
              ))}
            </div>
          </div>
        )}
      </main>

      <Chatbot />
    </div>
  );
}

export default App;
