import { useEffect, useState } from "react";
import { generateImage, getImages } from "../api/api";
import PromptForm from "../components/PromptForm";
import ImageResult from "../components/ImageResult";
import ImageHistory from "../components/ImageHistory";

export default function Home() {
  const [images, setImages] = useState([]);
  const [current, setCurrent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  const handleGenerate = async (prompt) => {
    try {
      setLoading(true);
      const res = await generateImage(prompt);

      console.log("FRONTEND RESPONSE:", res.data);

      setCurrent(res.data.image);
      setImages([res.data, ...images]);
    } catch (err) {
      console.error("FRONTEND ERROR:", err);
      alert("Generation failed");
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = async () => {
    try {
      // Clear all images from database
      await fetch('http://localhost:5050/api/images', {
        method: 'DELETE'
      });
      setImages([]);
      alert('History cleared successfully!');
    } catch (err) {
      console.error("Error clearing history:", err);
      alert('Failed to clear history');
    }
  };

  useEffect(() => {
    getImages().then((res) => {
      setImages(res.data);
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#343541]">
      {/* Header */}
      <div className="border-b border-[#444654] bg-[#343541]">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-semibold text-[#ececf1]">
            Random Image Generator
          </h1>
          <p className="text-[#8e8ea0] mt-1">Generate beautiful random images with one click</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Input Section */}
        <div className="mb-8">
          <PromptForm onGenerate={handleGenerate} />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-8">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-[#10a37f] rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-[#10a37f] rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-2 h-2 bg-[#10a37f] rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              <span className="ml-3 text-[#ececf1]">Generating beautiful random image...</span>
            </div>
          </div>
        )}

        {/* Current Result */}
        {current && !loading && (
          <div className="mb-12">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-[#10a37f] rounded-full flex items-center justify-center text-white text-sm font-semibold">
                R
              </div>
              <div className="flex-1">
                <div className="bg-[#444654] rounded-lg p-4">
                  <ImageResult image={current} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* History Section */}
        {images.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-[#ececf1] flex items-center cursor-pointer hover:text-[#10a37f] transition-colors"
                  onClick={() => setShowHistoryModal(true)}>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Generation History ({images.length})
              </h2>
              <button
                onClick={handleClearHistory}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
              >
                Clear History
              </button>
            </div>
            
            {/* Preview Grid (show first 6 images) */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
              {images.slice(0, 6).map((img) => (
                <div key={img._id} className="relative group cursor-pointer" onClick={() => setShowHistoryModal(true)}>
                  <div className="bg-[#444654] rounded-lg overflow-hidden border border-[#565869] hover:border-[#10a37f] transition-all duration-300">
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={`data:image/png;base64,${img.image}`}
                        alt={img.prompt}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-white text-sm">View All ({images.length})</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {images.length > 6 && (
              <button
                onClick={() => setShowHistoryModal(true)}
                className="w-full py-2 bg-[#444654] text-[#ececf1] rounded-lg hover:bg-[#565869] transition-colors text-sm"
              >
                View All {images.length} Images →
              </button>
            )}
          </div>
        )}

        {/* History Modal */}
        {showHistoryModal && (
          <div 
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setShowHistoryModal(false)}
          >
            <div 
              className="bg-[#343541] rounded-lg border border-[#444654] max-w-6xl max-h-[90vh] overflow-auto w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-semibold text-[#ececf1]">
                    Generation History ({images.length} images)
                  </h3>
                  <button
                    onClick={() => setShowHistoryModal(false)}
                    className="p-2 bg-[#444654] text-[#ececf1] rounded-lg hover:bg-[#565869] transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <div className="history-grid">
                  <ImageHistory images={images} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
