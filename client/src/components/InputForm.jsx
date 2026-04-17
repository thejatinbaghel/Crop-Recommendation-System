import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Leaf, RefreshCcw, Wand2, Loader2 } from 'lucide-react';

export default function InputForm({ onSubmit, isLoading }) {
  const { t } = useLanguage();
  
  const generateInitialData = () => ({
    nitrogen: '', phosphorus: '', potassium: '',
    temperature: '', humidity: '', ph: '',
    rainfall: '', location: '', season: 'Kharif',
    waterAvailability: 'Medium'
  });

  const [formData, setFormData] = useState(generateInitialData());

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFillSample = () => {
    const samples = [
      {
        nitrogen: '90', phosphorus: '42', potassium: '43',
        temperature: '25.5', humidity: '80', ph: '6.5',
        rainfall: '200', location: 'Punjab', season: 'Kharif',
        waterAvailability: 'High'
      },
      {
        nitrogen: '20', phosphorus: '15', potassium: '10',
        temperature: '32.0', humidity: '50', ph: '7.8',
        rainfall: '30', location: 'Rajasthan', season: 'Kharif',
        waterAvailability: 'Low'
      },
      {
        nitrogen: '60', phosphorus: '30', potassium: '25',
        temperature: '18.5', humidity: '60', ph: '6.0',
        rainfall: '100', location: 'Haryana', season: 'Rabi',
        waterAvailability: 'Medium'
      },
      {
        nitrogen: '110', phosphorus: '50', potassium: '60',
        temperature: '28.0', humidity: '85', ph: '5.5',
        rainfall: '250', location: 'Kerala', season: 'Kharif',
        waterAvailability: 'High'
      },
      {
        nitrogen: '45', phosphorus: '25', potassium: '30',
        temperature: '35.0', humidity: '40', ph: '8.2',
        rainfall: '60', location: 'Gujarat', season: 'Zaid',
        waterAvailability: 'Medium'
      }
    ];

    const randomSample = samples[Math.floor(Math.random() * samples.length)];
    setFormData(randomSample);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 md:p-8 shadow-xl border border-green-100">
      <div className="flex flex-wrap gap-4 justify-between items-center mb-8 pb-4 border-b border-green-50">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Leaf className="text-green-600" />
          Field Parameters
        </h2>
        <div className="flex gap-2">
          <button 
            type="button" 
            onClick={handleFillSample}
            className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition text-sm font-medium"
          >
            <Wand2 className="w-4 h-4" /> {t('fillSampleData')}
          </button>
          <button 
            type="button" 
            onClick={() => setFormData(generateInitialData())}
            className="flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition text-sm font-medium"
          >
            <RefreshCcw className="w-4 h-4" /> {t('resetForm')}
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <InputField label={t('nitrogen')} name="nitrogen" type="number" value={formData.nitrogen} onChange={handleChange} required />
          <InputField label={t('phosphorus')} name="phosphorus" type="number" value={formData.phosphorus} onChange={handleChange} required />
          <InputField label={t('potassium')} name="potassium" type="number" value={formData.potassium} onChange={handleChange} required />
          <InputField label={t('temperature')} name="temperature" type="number" step="0.1" value={formData.temperature} onChange={handleChange} required />
          <InputField label={t('humidity')} name="humidity" type="number" value={formData.humidity} onChange={handleChange} required />
          <InputField label={t('ph')} name="ph" type="number" step="0.1" value={formData.ph} onChange={handleChange} required />
          <InputField label={t('rainfall')} name="rainfall" type="number" value={formData.rainfall} onChange={handleChange} required />
          <InputField label={t('location')} name="location" type="text" value={formData.location} onChange={handleChange} required />
          
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">{t('season')}</label>
            <select name="season" value={formData.season} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all">
              <option value="Kharif">Kharif (Monsoon)</option>
              <option value="Rabi">Rabi (Winter)</option>
              <option value="Zaid">Zaid (Summer)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">{t('waterAvailability')}</label>
            <select name="waterAvailability" value={formData.waterAvailability} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all">
              <option value="High">High (Abundant)</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low (Scarce)</option>
            </select>
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white rounded-xl font-bold shadow-lg shadow-green-200 hover:shadow-xl hover:shadow-green-200 transform hover:-translate-y-0.5 transition-all flex justify-center items-center gap-2"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Leaf className="w-5 h-5" />}
            {isLoading ? t('cropsLoading') : t('getRecommendation')}
          </button>
        </div>
      </form>
    </div>
  );
}

function InputField({ label, name, type, ...rest }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700">{label}</label>
      <input
        type={type}
        name={name}
        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
        {...rest}
      />
    </div>
  );
}
