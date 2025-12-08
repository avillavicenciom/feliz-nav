import React from 'react';
import { AppStatus } from '../types';

interface AIControlsProps {
  prompt: string;
  onPromptChange: (val: string) => void;
  onGenerate: () => void;
  status: AppStatus;
  isDisabled: boolean;
}

export const AIControls: React.FC<AIControlsProps> = ({ prompt, onPromptChange, onGenerate, status, isDisabled }) => {
  return (
    <div className="lg:col-span-3 flex flex-col gap-8">
      {/* Primary Generation Button - Moved to Top */}
      <div className="flex flex-col items-center justify-center">
        <button 
           onClick={onGenerate}
           disabled={status === AppStatus.LOADING}
           className="flex w-full max-w-sm cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-6 bg-primary text-white text-lg font-bold leading-normal tracking-[0.015em] gap-3 hover:bg-red-700 transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95 duration-200"
        >
          <span>
             {status === AppStatus.LOADING ? 'Creando Magia...' : 'Generar Felicitación'}
          </span>
        </button>
      </div>

      {/* Refine Section - Moved below and conditional style */}
      <div className={`flex flex-col bg-white dark:bg-background-dark/50 rounded-xl border border-[#e5e7eb] dark:border-[#374151] p-6 transition-all duration-300 ${isDisabled ? 'opacity-50 pointer-events-none grayscale' : ''}`}>
        <div className="flex items-center gap-2 pb-3">
             <span className="material-symbols-outlined text-primary">auto_fix_high</span>
             <h2 className="text-[#1b0d0e] dark:text-[#f9fafb] text-[20px] font-bold leading-tight tracking-[-0.015em]">
              Perfecciona con IA
            </h2>
        </div>
       
        <p className="text-[#1b0d0e]/70 dark:text-[#f9fafb]/70 text-sm font-normal leading-normal pb-4">
          Describe los cambios que quieres hacer en la imagen generada.
        </p>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="sr-only" htmlFor="prompt-input">Prompt de Edición</label>
            <input 
              id="prompt-input" 
              value={prompt}
              onChange={(e) => onPromptChange(e.target.value)}
              className="w-full rounded-xl border-2 border-[#e7cfd0] dark:border-primary/30 bg-white dark:bg-background-dark p-3 text-sm focus:border-primary focus:ring-primary focus:outline-none transition-colors placeholder:text-gray-400" 
              placeholder="Ej: añade más luces, haz que nieve..." 
              type="text"
              disabled={isDisabled}
            />
          </div>
          <button 
            onClick={onGenerate}
            disabled={status === AppStatus.LOADING || isDisabled}
            className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-primary/10 dark:bg-primary/20 text-primary dark:text-white text-sm font-bold leading-normal tracking-[0.015em] gap-2 hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined text-base">
              {status === AppStatus.LOADING ? 'progress_activity' : 'check'}
            </span>
            <span className="truncate">
               {status === AppStatus.LOADING ? 'Aplicando...' : 'Aplicar Cambios'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};