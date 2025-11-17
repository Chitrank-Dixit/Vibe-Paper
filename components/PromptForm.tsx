
import React from 'react';
import { GenerateIcon, LoadingSpinnerIcon } from './icons';

interface PromptFormProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onSubmit: (prompt: string) => void;
  isLoading: boolean;
}

export const PromptForm: React.FC<PromptFormProps> = ({ prompt, setPrompt, onSubmit, isLoading }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(prompt);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl sticky top-[80px] md:top-[88px] z-10 p-2 bg-gray-900/50 backdrop-blur-sm rounded-lg">
      <div className="relative">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your vibe... e.g., 'serene japanese garden at sunrise'"
          className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg p-4 pr-28 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 resize-none"
          rows={2}
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !prompt.trim()}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-purple-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <LoadingSpinnerIcon />
              Generating...
            </>
          ) : (
            <>
              <GenerateIcon />
              Generate
            </>
          )}
        </button>
      </div>
    </form>
  );
};
