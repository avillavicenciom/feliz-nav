import React from 'react';

interface MessageInputProps {
  message: string;
  onMessageChange: (msg: string) => void;
}

export const MessageInput: React.FC<MessageInputProps> = ({ message, onMessageChange }) => {
  return (
    <div className="flex flex-col">
      <h2 className="text-[#1b0d0e] dark:text-[#f9fafb] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3">
        3. Escribe tu Mensaje
      </h2>
      <div className="px-4">
        <textarea 
          value={message}
          onChange={(e) => onMessageChange(e.target.value)}
          className="w-full rounded-xl border-2 border-[#e7cfd0] dark:border-primary/30 bg-white dark:bg-background-dark p-3 text-sm focus:border-primary focus:ring-primary focus:outline-none transition-colors placeholder:text-gray-400" 
          placeholder="¡Feliz Navidad y Próspero Año Nuevo!" 
          rows={4}
        />
      </div>
    </div>
  );
};
