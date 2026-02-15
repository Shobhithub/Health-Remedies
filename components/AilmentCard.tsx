
import React from 'react';
import { Ailment } from '../types';

interface AilmentCardProps {
  ailment: Ailment;
  onClick: (id: string) => void;
}

const AilmentCard: React.FC<AilmentCardProps> = ({ ailment, onClick }) => {
  return (
    <div 
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all cursor-pointer transform hover:-translate-y-1"
      onClick={() => onClick(ailment.id)}
    >
      <div className="h-48 overflow-hidden relative">
        <img 
          src={ailment.imageUrl} 
          alt={ailment.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-emerald-700 uppercase tracking-wider">
          {ailment.category}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
          {ailment.name}
        </h3>
        <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">
          {ailment.shortDescription}
        </p>
        <div className="mt-4 flex items-center text-emerald-600 text-sm font-semibold">
          View Remedies
          <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default AilmentCard;
