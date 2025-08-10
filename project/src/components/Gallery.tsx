import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { siteContent } from '../data/content';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const { isVisible, elementRef } = useScrollAnimation(0.2);

  const handlePrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? siteContent.gallery.length - 1 : selectedImage - 1);
    }
  };

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === siteContent.gallery.length - 1 ? 0 : selectedImage + 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') setSelectedImage(null);
    if (e.key === 'ArrowLeft') handlePrevious();
    if (e.key === 'ArrowRight') handleNext();
  };

  return (
    <section 
      ref={elementRef as React.RefObject<HTMLElement>}
      className="py-20 px-6 bg-gradient-to-br from-white via-raksha-pink-50 to-raksha-ivory-50"
    >
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="flex items-center justify-center mb-4">
            <Camera className="w-8 h-8 text-raksha-gold-500 mr-3" />
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800">
              Memories Gallery
            </h2>
          </div>
          <p className="font-sans text-xl text-gray-600 mt-4">
            Capturing the beautiful moments we've shared together
          </p>
          
          {/* Decorative line */}
          <div className="flex items-center justify-center mt-6">
            <div className="w-20 h-1 bg-raksha-gold-400 rounded"></div>
            <div className="w-5 h-5 bg-raksha-pink-400 rounded-full mx-4"></div>
            <div className="w-20 h-1 bg-raksha-gold-400 rounded"></div>
          </div>
        </div>
        
        {/* Masonry Grid */}
        <div className={`columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {siteContent.gallery.map((image, index) => (
            <div 
              key={image.id}
              className="break-inside-avoid cursor-pointer group"
              onClick={() => setSelectedImage(index)}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-center p-4">
                    <p className="font-sans text-sm">{image.caption}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          onKeyDown={handleKeyDown}
          tabIndex={-1}
        >
          <div className="relative max-w-4xl max-h-full" onClick={e => e.stopPropagation()}>
            <img
              src={siteContent.gallery[selectedImage].url}
              alt={siteContent.gallery[selectedImage].alt}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            
            {/* Close button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white hover:text-raksha-gold-400 transition-colors"
              aria-label="Close gallery"
            >
              <X size={32} />
            </button>
            
            {/* Navigation */}
            <button
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-raksha-gold-400 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft size={40} />
            </button>
            
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-raksha-gold-400 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight size={40} />
            </button>
            
            {/* Caption */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-center">
              <p className="font-sans text-lg">{siteContent.gallery[selectedImage].caption}</p>
              <p className="font-sans text-sm opacity-70 mt-1">
                {selectedImage + 1} of {siteContent.gallery.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;