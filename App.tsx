
import React, { useState, useCallback } from 'react';
import { GeneratedImage } from './types';
import { generateWallpapers } from './services/geminiService';
import { PromptForm } from './components/PromptForm';
import { ImageGrid } from './components/ImageGrid';
import { FullscreenModal } from './components/FullscreenModal';
import { SparklesIcon } from './components/icons';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('rainy cyberpunk lo-fi');
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);

  const handleSubmit = useCallback(async (currentPrompt: string) => {
    if (!currentPrompt || isLoading) return;

    setIsLoading(true);
    setError(null);
    setImages([]); // Clear previous images

    try {
      const imageSrcs = await generateWallpapers(currentPrompt);
      const newImages: GeneratedImage[] = imageSrcs.map(src => ({
        src,
        prompt: currentPrompt,
      }));
      setImages(newImages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const handleImageClick = (image: GeneratedImage) => {
    setSelectedImage(image);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  const handleDownload = () => {
    if (!selectedImage) return;
    const link = document.createElement('a');
    link.href = selectedImage.src;
    // create a filename from prompt
    const filename = `${selectedImage.prompt.slice(0, 30).replace(/\s/g, '_')}_${Date.now()}.jpeg`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleRemix = () => {
    if (!selectedImage) return;
    setPrompt(selectedImage.prompt);
    handleCloseModal();
    // Scroll to top to see the prompt input
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 text-gray-100 flex flex-col">
      <header className="p-4 text-center sticky top-0 bg-gray-900/50 backdrop-blur-sm z-10">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tighter bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text flex items-center justify-center gap-2">
          <SparklesIcon className="w-8 h-8"/>
          VibePaper
        </h1>
        <p className="text-gray-400 mt-1 text-sm md:text-base">Generate phone wallpapers from your vibe</p>
      </header>
      
      <main className="flex-grow container mx-auto p-4 flex flex-col items-center w-full max-w-5xl">
        <PromptForm
          prompt={prompt}
          setPrompt={setPrompt}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
        
        {error && (
          <div className="mt-4 bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-md w-full max-w-2xl text-center">
            <p><strong>Error:</strong> {error}</p>
          </div>
        )}

        <ImageGrid 
          images={images} 
          isLoading={isLoading} 
          onImageClick={handleImageClick} 
        />
      </main>

      <footer className="text-center p-4 text-xs text-gray-500">
        <p>Powered by Gemini. Wallpapers are 9:16 aspect ratio.</p>
      </footer>

      <FullscreenModal
        image={selectedImage}
        onClose={handleCloseModal}
        onDownload={handleDownload}
        onRemix={handleRemix}
      />
    </div>
  );
};

export default App;
