import React from 'react';
import { StyleOption } from '../types';
import { STYLES } from '../constants';

interface StyleSelectorProps {
  selectedStyleId: string;
  onSelectStyle: (id: string) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyleId, onSelectStyle }) => {
  return (
    <div className="flex flex-col">
      <h2 className="text-[#1b0d0e] dark:text-[#f9fafb] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3">
        2. Elige un Estilo
      </h2>
      <div className="grid grid-cols-2 gap-3 p-4">
        {STYLES.map((style: StyleOption) => (
          <div 
            key={style.id} 
            onClick={() => onSelectStyle(style.id)}
            className="flex flex-col gap-2 cursor-pointer group"
          >
            <div className="relative w-full aspect-square rounded-xl overflow-hidden">
              <img 
                src={style.thumbnailUrl} 
                alt={style.name}
                className={`w-full h-full object-cover transition-all ${
                  selectedStyleId === style.id 
                    ? 'ring-4 ring-primary ring-inset' 
                    : 'group-hover:scale-105'
                }`}
              />
              {selectedStyleId === style.id && (
                 <div className="absolute inset-0 border-4 border-primary rounded-xl pointer-events-none"></div>
              )}
            </div>
            <p className={`text-sm font-medium text-center ${
              selectedStyleId === style.id 
                ? 'text-primary font-bold' 
                : 'text-[#1b0d0e] dark:text-[#f9fafb]'
            }`}>
              {style.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};