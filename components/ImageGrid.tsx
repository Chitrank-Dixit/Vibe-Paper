
import React from 'react';
import { GeneratedImage } from '../types';
import { ImageIcon } from './icons';

interface ImageGridProps {
  images: GeneratedImage[];
  isLoading: boolean;
  onImageClick: (image: GeneratedImage) => void;
}

const SkeletonCard: React.FC = () => (
  <div className="aspect-[9/16] bg-gray-800 rounded-lg animate-pulse"></div>
);

const ImageCard: React.FC<{ image: GeneratedImage; onClick: () => void }> = ({ image, onClick }) => (
  <div
    className="aspect-[9/16] bg-gray-800 rounded-lg overflow-hidden cursor-pointer group relative transition-transform duration-300 ease-in-out hover:scale-105"
    onClick={onClick}
  >
    <img src={image.src} alt={image.prompt} className="w-full h-full object-cover" />
    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
      <p className="text-white text-center text-sm">{image.prompt}</p>
    </div>
  </div>
);

export const ImageGrid: React.FC<ImageGridProps> = ({ images, isLoading, onImageClick }) => {
  if (isLoading) {
    return (
      <div className="w-full max-w-5xl mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center text-center text-gray-500 mt-16">
        <ImageIcon className="w-24 h-24 mb-4" />
        <h2 className="text-xl font-semibold text-gray-400">Your wallpapers will appear here</h2>
        <p>Describe a vibe and hit 'Generate' to begin.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
      {images.map((image, index) => (
        <ImageCard key={index} image={image} onClick={() => onImageClick(image)} />
      ))}
    </div>
  );
};
