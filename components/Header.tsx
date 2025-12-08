import React from 'react';

interface HeaderProps {
  onDownload: () => void;
  isDownloading: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onDownload, isDownloading }) => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e7eb] dark:border-[#374151] px-6 py-3 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm z-50">
      <div className="flex items-center gap-3 text-primary">
        <span className="material-symbols-outlined text-3xl">celebration</span>
        <h1 className="text-[#1b0d0e] dark:text-[#f9fafb] text-lg font-bold leading-tight tracking-[-0.015em] hidden sm:block">
          Creador de Felicitaciones Navideñas
        </h1>
        <h1 className="text-[#1b0d0e] dark:text-[#f9fafb] text-lg font-bold leading-tight tracking-[-0.015em] sm:hidden">
          Felicitaciones IA
        </h1>
      </div>
      <button 
        onClick={onDownload}
        disabled={isDownloading}
        className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] gap-2 hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span className="material-symbols-outlined text-base">
          {isDownloading ? 'progress_activity' : 'download'}
        </span>
        <span className="truncate">
          {isDownloading ? 'Procesando...' : 'Descargar'}
        </span>
      </button>
    </header>
  );
};
