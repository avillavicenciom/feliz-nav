import React, { useRef } from 'react';

interface ImageUploaderProps {
  onImageSelected: (base64: string) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        onImageSelected(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  return (
    <div className="flex flex-col">
      <h2 className="text-[#1b0d0e] dark:text-[#f9fafb] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3">
        1. Sube tu Foto
      </h2>
      <div className="flex flex-col p-4">
        <div 
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className="flex flex-col items-center gap-4 rounded-xl border-2 border-dashed border-[#e7cfd0] dark:border-primary/30 px-6 py-10 hover:bg-primary/5 transition-colors"
        >
          <div className="flex flex-col items-center gap-2">
            <p className="text-[#1b0d0e] dark:text-[#f9fafb] text-lg font-bold leading-tight tracking-[-0.015em] text-center">
              Arrastra tu imagen aquí
            </p>
            <p className="text-[#1b0d0e]/70 dark:text-[#f9fafb]/70 text-sm font-normal leading-normal text-center">
              o selecciónala desde tu dispositivo.
            </p>
          </div>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-[#f3e7e8] dark:bg-primary/20 text-[#1b0d0e] dark:text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#eaddde] dark:hover:bg-primary/30 transition-colors"
          >
            <span className="truncate">Seleccionar archivo</span>
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />
        </div>
      </div>
    </div>
  );
};
