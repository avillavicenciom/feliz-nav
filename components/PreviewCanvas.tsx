import React, { useEffect, useRef } from 'react';

interface PreviewCanvasProps {
  imageSrc: string;
  message: string;
  setCanvasRef: (ref: HTMLCanvasElement | null) => void;
}

export const PreviewCanvas: React.FC<PreviewCanvasProps> = ({ imageSrc, message, setCanvasRef }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) {
      setCanvasRef(canvasRef.current);
    }
  }, [setCanvasRef]);

  // We use a canvas to actually render the composition for easier downloading
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;

    img.onload = () => {
      // Set resolution based on image natural size
      canvas.width = img.naturalWidth || 1080;
      canvas.height = img.naturalHeight || 1440; 

      // Draw Image
      // The image from AI will now contain the text and be in 3:4 aspect ratio
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

  }, [imageSrc]); // Removed 'message' dependency as it's no longer drawn here

  return (
    <div className="lg:col-span-6 flex flex-col items-center justify-center bg-white dark:bg-background-dark/50 rounded-xl border border-[#e5e7eb] dark:border-[#374151] p-4 relative overflow-hidden">
      {/* Visual Container representing the preview */}
      <div className="w-full max-w-lg aspect-[3/4] relative shadow-2xl rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
         {/* Hidden Canvas for actual rendering/downloading logic */}
         <canvas 
            ref={canvasRef} 
            className="absolute top-0 left-0 w-full h-full object-contain"
            style={{ width: '100%', height: '100%' }}
         />
      </div>
    </div>
  );
};