import { useState } from "react";

export default function ImageHistory({ images }) {
  const [selectedImage, setSelectedImage] = useState(null);

  const handleDownload = (imageData, filename) => {
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${imageData}`;
    link.download = filename;
    link.click();
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="space-y-4">
      {/* Image Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((img) => (
          <div
            key={img._id}
            className="relative group cursor-pointer"
            onClick={() => setSelectedImage(img)}
          >
            <div className="bg-[#444654] rounded-lg overflow-hidden border border-[#565869] hover:border-[#10a37f] transition-all duration-300">
              <div className="aspect-square overflow-hidden">
                <img
                  src={`data:image/png;base64,${img.image}`}
                  alt={img.prompt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white text-xs font-medium truncate mb-1">
                    {img.prompt}
                  </p>
                  <p className="text-[#ececf1] text-xs opacity-80">
                    {formatDate(img.createdAt)}
                  </p>
                </div>
              </div>
              
              {/* Quick Actions */}
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDownload(img.image, `random-${img.prompt}-${Date.now()}.png`);
                  }}
                  className="p-2 bg-[#10a37f] text-white rounded-lg hover:bg-[#0e8f6d] transition-colors"
                  title="Download image"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for selected image */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="bg-[#343541] rounded-lg border border-[#444654] max-w-4xl max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-[#ececf1]">
                    {selectedImage.prompt}
                  </h3>
                  <p className="text-[#8e8ea0] text-sm">
                    {formatDate(selectedImage.createdAt)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleDownload(selectedImage.image, `random-${selectedImage.prompt}-${Date.now()}.png`)}
                    className="px-4 py-2 bg-[#10a37f] text-white rounded-lg hover:bg-[#0e8f6d] transition-colors flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download
                  </button>
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="p-2 bg-[#444654] text-[#ececf1] rounded-lg hover:bg-[#565869] transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="rounded-lg overflow-hidden bg-[#444654] p-4">
                <img
                  src={`data:image/png;base64,${selectedImage.image}`}
                  alt={selectedImage.prompt}
                  className="w-full h-auto max-h-[60vh] object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
