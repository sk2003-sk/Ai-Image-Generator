import { useState } from "react";

export default function PromptForm({ onGenerate }) {
  const handleRandomGenerate = () => {
    const randomPrompts = [
      "beautiful landscape",
      "abstract art", 
      "nature photography",
      "urban cityscape",
      "ocean waves",
      "mountain vista",
      "forest path",
      "sunset sky",
      "colorful flowers",
      "modern architecture"
    ];
    const randomPrompt = randomPrompts[Math.floor(Math.random() * randomPrompts.length)];
    onGenerate(randomPrompt);
  };

  return (
    <div className="relative">
      <div className="max-w-3xl mx-auto">
        <div className="relative bg-[#40414f] border border-[#565869] rounded-lg">
          <button
            type="button"
            onClick={handleRandomGenerate}
            className="w-full py-4 px-6 text-[#ececf1] placeholder-[#8e8ea0] bg-transparent focus:outline-none flex items-center justify-center gap-2 hover:bg-[#4a4b5a] transition-colors rounded-lg"
          >
            <span>🎲 Generate Random Image</span>
          </button>
        </div>
        
        <div className="flex items-center justify-end mt-2 px-1">
          <span className="text-xs text-[#8e8ea0]">Random Image Generator</span>
        </div>
      </div>
    </div>
  );
}
