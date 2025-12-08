import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { StyleSelector } from './components/StyleSelector';
import { MessageInput } from './components/MessageInput';
import { PreviewCanvas } from './components/PreviewCanvas';
import { AIControls } from './components/AIControls';
import { ApiKeyModal } from './components/ApiKeyModal';
import { STYLES, DEFAULT_IMAGE, DEFAULT_MESSAGE } from './constants';
import { AppStatus, CardState } from './types';
import { generateImageEdit } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<CardState>({
    imageSrc: DEFAULT_IMAGE,
    uploadedImageBase64: null,
    message: DEFAULT_MESSAGE,
    selectedStyleId: STYLES[0].id,
    editPrompt: '',
  });

  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [canvasRef, setCanvasRef] = useState<HTMLCanvasElement | null>(null);
  
  // New State for Manual API Key Management
  const [userApiKey, setUserApiKey] = useState<string>('');
  const [isKeyModalOpen, setIsKeyModalOpen] = useState<boolean>(false);
  const [hasGeneratedOnce, setHasGeneratedOnce] = useState<boolean>(false);

  const handleImageSelected = useCallback((base64: string) => {
    setState(prev => ({
      ...prev,
      uploadedImageBase64: base64,
      imageSrc: base64 // Preview the uploaded image immediately
    }));
    // Reset generated status if user uploads a new photo manually
    setHasGeneratedOnce(false); 
  }, []);

  const handleStyleSelected = useCallback((id: string) => {
    setState(prev => ({ ...prev, selectedStyleId: id }));
  }, []);

  const handleMessageChange = useCallback((msg: string) => {
    setState(prev => ({ ...prev, message: msg }));
  }, []);

  const handlePromptChange = useCallback((prompt: string) => {
    setState(prev => ({ ...prev, editPrompt: prompt }));
  }, []);

  const triggerGeneration = async (apiKey: string) => {
    setStatus(AppStatus.LOADING);
    
    try {
      const selectedStyle = STYLES.find(s => s.id === state.selectedStyleId);
      const stylePrompt = selectedStyle ? selectedStyle.promptModifier : '';
      
      // Use current image as source if it's not the default
      const sourceImage = (state.imageSrc && state.imageSrc !== DEFAULT_IMAGE) 
        ? state.imageSrc 
        : null;

      const newImageBase64 = await generateImageEdit(
        apiKey,
        sourceImage, 
        stylePrompt, 
        state.editPrompt,
        state.message
      );

      setState(prev => ({
        ...prev,
        imageSrc: newImageBase64,
        editPrompt: '' // Clear edit prompt after success
      }));
      setHasGeneratedOnce(true);
      setStatus(AppStatus.SUCCESS);
    } catch (error: any) {
      console.error("Generation failed", error);
      setStatus(AppStatus.ERROR);
      
      if (
        error.message?.includes('403') ||
        error.message?.includes('PERMISSION_DENIED') || 
        error.message?.includes('API_KEY_INVALID')
      ) {
         setUserApiKey(''); // Reset key
         setIsKeyModalOpen(true);
         alert("La API Key introducida no es válida o no tiene permisos. Por favor revísala.");
      } else {
         alert("Hubo un error generando la imagen. Por favor intenta de nuevo.");
      }
    }
  };

  const handleGenerateClick = () => {
    if (status === AppStatus.LOADING) return;

    if (!userApiKey) {
      setIsKeyModalOpen(true);
      return;
    }

    triggerGeneration(userApiKey);
  };

  const handleKeySubmit = (key: string) => {
    setUserApiKey(key);
    setIsKeyModalOpen(false);
    // Immediately trigger generation after entering key
    triggerGeneration(key);
  };

  const handleDownload = () => {
    if (!canvasRef) return;
    
    const link = document.createElement('a');
    link.download = 'felicitacion-navidad.png';
    link.href = canvasRef.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col font-display">
      <ApiKeyModal 
        isOpen={isKeyModalOpen} 
        onSubmit={handleKeySubmit} 
        onCancel={() => setIsKeyModalOpen(false)}
      />
      
      <Header onDownload={handleDownload} isDownloading={status === AppStatus.LOADING} />
      
      <main className="flex-grow p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Heading */}
          <div className="flex flex-wrap justify-between gap-3 p-4 text-center">
            <p className="text-[#1b0d0e] dark:text-[#f9fafb] text-4xl font-black leading-tight tracking-[-0.033em] w-full">
              Crea tu tarjeta de Navidad perfecta con IA
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
            {/* Left Column */}
            <div className="lg:col-span-3 flex flex-col gap-8">
              <ImageUploader onImageSelected={handleImageSelected} />
              <StyleSelector 
                selectedStyleId={state.selectedStyleId} 
                onSelectStyle={handleStyleSelected} 
              />
              <MessageInput 
                message={state.message} 
                onMessageChange={handleMessageChange} 
              />
            </div>

            {/* Center Column - Preview */}
            <PreviewCanvas 
              imageSrc={state.imageSrc} 
              message={state.message} 
              setCanvasRef={setCanvasRef}
            />

            {/* Right Column - Controls */}
            <AIControls 
              prompt={state.editPrompt}
              onPromptChange={handlePromptChange}
              onGenerate={handleGenerateClick}
              status={status}
              isDisabled={!hasGeneratedOnce}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;