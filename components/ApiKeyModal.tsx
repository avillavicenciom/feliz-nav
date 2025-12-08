import React, { useState } from 'react';

interface ApiKeyModalProps {
  isOpen: boolean;
  onSubmit: (key: string) => void;
  onCancel: () => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onSubmit, onCancel }) => {
  const [inputKey, setInputKey] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputKey.trim()) {
      onSubmit(inputKey.trim());
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-md bg-white dark:bg-[#211111] rounded-2xl p-8 shadow-2xl border border-white/20">
        <div className="mb-6 flex justify-center text-primary">
          <span className="material-symbols-outlined text-5xl">key</span>
        </div>
        <h2 className="text-2xl font-bold text-[#1b0d0e] dark:text-[#f9fafb] mb-2 text-center">
          Introduce tu API Key
        </h2>
        <p className="text-[#1b0d0e]/70 dark:text-[#f9fafb]/70 mb-6 leading-relaxed text-sm text-center">
          Para generar imágenes necesitamos tu API Key de Google Gemini. No guardamos esta clave.
        </p>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            placeholder="Pegar API Key aquí..."
            className="w-full rounded-xl border-2 border-[#e7cfd0] dark:border-primary/30 bg-white dark:bg-background-dark p-3 text-sm focus:border-primary focus:ring-primary focus:outline-none transition-colors"
            autoFocus
          />
          
          <div className="flex gap-3 mt-2">
            <button 
              type="button"
              onClick={onCancel}
              className="flex-1 py-3 px-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-[#1b0d0e] dark:text-white font-bold rounded-xl transition-colors"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              disabled={!inputKey.trim()}
              className="flex-1 py-3 px-4 bg-primary hover:bg-red-700 text-white font-bold rounded-xl transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Guardar y Continuar
            </button>
          </div>
        </form>
        
        <p className="mt-6 text-xs text-center text-gray-400">
          Obtén tu clave en <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary transition-colors">Google AI Studio</a>
        </p>
      </div>
    </div>
  );
};