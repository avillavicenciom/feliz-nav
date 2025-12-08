import React from 'react';

interface ApiKeyOverlayProps {
  onSelect: () => void;
}

export const ApiKeyOverlay: React.FC<ApiKeyOverlayProps> = ({ onSelect }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-md bg-white dark:bg-[#211111] rounded-2xl p-8 shadow-2xl border border-white/20 text-center">
        <div className="mb-6 flex justify-center text-primary">
          <span className="material-symbols-outlined text-6xl">lock_open</span>
        </div>
        <h2 className="text-2xl font-bold text-[#1b0d0e] dark:text-[#f9fafb] mb-4">
          Acceso Requerido
        </h2>
        <p className="text-[#1b0d0e]/70 dark:text-[#f9fafb]/70 mb-8 leading-relaxed text-sm">
          Para utilizar los modelos avanzados de generación de imágenes (Gemini 3 Pro), es necesario seleccionar una API Key válida con facturación habilitada en Google AI Studio.
        </p>
        
        <button 
          onClick={onSelect}
          className="w-full py-4 px-6 bg-primary hover:bg-red-700 text-white font-bold rounded-xl transition-all transform hover:scale-[1.02] shadow-lg flex items-center justify-center gap-3 cursor-pointer"
        >
          <span className="material-symbols-outlined">key</span>
          Seleccionar API Key
        </button>
        
        <p className="mt-6 text-xs text-gray-400">
          <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary transition-colors">
            Información sobre facturación de Gemini API
          </a>
        </p>
      </div>
    </div>
  );
};