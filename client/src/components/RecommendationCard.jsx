import React from 'react';
import { Droplets, IndianRupee, Info } from 'lucide-react';

export default function RecommendationCard({ crop, rank }) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-green-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-2xl font-bold text-green-800 capitalize flex items-center gap-2">
          <span className="bg-green-100 text-green-700 text-sm w-7 h-7 flex items-center justify-center rounded-full">
            #{rank}
          </span>
          {crop.name}
        </h3>
      </div>
      
      <div className="space-y-4">
        <div className="bg-green-50 rounded-xl p-3">
          <p className="text-gray-700 text-sm leading-relaxed flex items-start gap-2">
            <Info className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
            <span>{crop.reason}</span>
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 h-full">
            <div className="flex items-center gap-1.5 text-blue-700 font-semibold text-sm mb-1">
              <Droplets className="w-4 h-4" />
              Water req.
            </div>
            <p className="text-blue-900 text-xs font-medium">{crop.water_requirement}</p>
          </div>
          
          <div className="bg-yellow-50 p-3 rounded-xl border border-yellow-100 h-full">
            <div className="flex items-center gap-1.5 text-yellow-700 font-semibold text-sm mb-1">
              <IndianRupee className="w-4 h-4" />
              Profitability
            </div>
            <p className="text-yellow-900 text-xs font-medium">{crop.profit_potential}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
