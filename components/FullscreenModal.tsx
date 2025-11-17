
import React from 'react';
import { GeneratedImage } from '../types';
import { CloseIcon, DownloadIcon, RemixIcon } from './icons';

interface FullscreenModalProps {
  image: GeneratedImage | null;
  onClose: () => void;
  onDownload: () => void;
  onRemix: () => void;
}

export const FullscreenModal: React.FC<FullscreenModalProps> = ({ image, onClose, onDownload, onRemix }) => {
  if (!image) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative max-w-md w-full max-h-full flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on content
      >
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white bg-gray-800/50 rounded-full p-2 hover:bg-gray-700 transition-colors"
          aria-label="Close"
        >
          <CloseIcon />
        </button>

        <div className="aspect-[9/16] w-full rounded-lg overflow-hidden shadow-2xl shadow-purple-500/20">
            <img src={image.src} alt={image.prompt} className="w-full h-full object-contain" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={onDownload}
            className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-md font-semibold hover:bg-blue-700 transition-colors duration-200"
          >
            <DownloadIcon />
            Download
          </button>
          <button 
            onClick={onRemix}
            className="flex items-center justify-center gap-2 bg-purple-600 text-white px-4 py-3 rounded-md font-semibold hover:bg-purple-700 transition-colors duration-200"
          >
            <RemixIcon />
            Remix
          </button>
        </div>
      </div>
    </div>
  );
};
