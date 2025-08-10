import React from 'react';
import { siteContent } from '../data/content';

const Hero: React.FC = () => {
  return (
    <section 
      className="relative h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${siteContent.hero.backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 border-2 border-raksha-gold-400 rounded-full animate-float opacity-60"></div>
      <div className="absolute bottom-20 right-16 w-16 h-16 border-2 border-raksha-pink-300 rotate-45 animate-float opacity-60" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/4 right-1/4 w-12 h-12 bg-raksha-gold-400 rounded-full animate-float opacity-40" style={{ animationDelay: '4s' }}></div>
      
      {/* Hero content */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl animate-fade-in-up">
        <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">
          {siteContent.hero.headline}
        </h1>
        <p className="font-sans text-xl md:text-2xl mb-8 opacity-90 leading-relaxed max-w-3xl mx-auto">
          {siteContent.hero.subheading}
        </p>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
      
      {/* Floating rakhi design */}
      <div className="absolute top-16 right-10 hidden md:block">
        <div className="w-24 h-24 border-4 border-raksha-gold-400 rounded-full flex items-center justify-center animate-float">
          <div className="w-12 h-12 bg-raksha-pink-400 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;