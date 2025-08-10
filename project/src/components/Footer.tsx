import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-raksha-pink-600 to-raksha-gold-600 text-white py-12 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6">
          <h3 className="font-serif text-2xl font-bold mb-2">
            With Endless Love & Gratitude
          </h3>
          <p className="font-sans text-lg opacity-90">
            Thank you for being the most wonderful sisters in the world
          </p>
        </div>
        
        {/* Decorative elements */}
        <div className="flex items-center justify-center mb-6">
          <div className="w-16 h-1 bg-white opacity-60 rounded"></div>
          <Heart className="w-6 h-6 mx-4" fill="currentColor" />
          <div className="w-16 h-1 bg-white opacity-60 rounded"></div>
        </div>
        
        <div className="text-sm opacity-75">
          <p>Created with ❤️ for Raksha Bandhan {currentYear}</p>
          <p className="mt-2">May our bond continue to shine brighter with each passing year</p>
        </div>
        
        {/* Floating hearts animation */}
        <div className="relative overflow-hidden mt-8 h-12">
          {[1, 2, 3, 4, 5].map((item) => (
            <Heart
              key={item}
              className="absolute bottom-0 text-white opacity-30 animate-float"
              size={16}
              fill="currentColor"
              style={{
                left: `${item * 20}%`,
                animationDelay: `${item * 0.8}s`,
                animationDuration: '4s'
              }}
            />
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;