import { useState } from "react";

export default function ImageResult({ image }) {
  const [isHovered, setIsHovered] = useState(false);

  if (!image) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${image}`;
    link.download = `random-image-${Date.now()}.png`;
    link.click();
  };

  return (
    <div 
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden rounded-lg">
        <img 
          src={`data:image/png;base64,${image}`} 
          alt="Generated random image"
          className="w-full h-auto max-h-96 object-cover rounded-lg"
        />
        
        {/* Overlay with download button */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg">
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-[#10a37f] text-white rounded-lg hover:bg-[#0e8f6d] transition-colors font-medium flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download
            </button>
          </div>
        )}
      </div>
      
      <div className="mt-2 flex items-center justify-between">
        <span className="text-sm text-[#8e8ea0]">Random Image</span>
        <span className="text-xs text-[#8e8ea0]">Hover to download</span>
      </div>
    </div>
  );
}
