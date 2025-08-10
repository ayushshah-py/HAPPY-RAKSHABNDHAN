import React from 'react';
import { Mail, Heart } from 'lucide-react';
import { siteContent } from '../data/content';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const PersonalMessage: React.FC = () => {
  const { isVisible, elementRef } = useScrollAnimation(0.2);

  return (
    <section 
      ref={elementRef as React.RefObject<HTMLElement>}
      className="py-20 px-6 bg-gradient-to-br from-raksha-pink-50 via-white to-raksha-ivory-50"
    >
      <div className="max-w-4xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="flex items-center justify-center mb-4">
            <Mail className="w-8 h-8 text-raksha-pink-500 mr-3" />
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800">
              {siteContent.personalMessage.title}
            </h2>
          </div>
          <p className="font-sans text-xl text-gray-600 mt-4">
            Words from the depths of my heart, written especially for you
          </p>
          
          {/* Decorative line */}
          <div className="flex items-center justify-center mt-6">
            <div className="w-20 h-1 bg-raksha-pink-400 rounded"></div>
            <Heart className="w-5 h-5 text-raksha-gold-500 mx-4" fill="currentColor" />
            <div className="w-20 h-1 bg-raksha-pink-400 rounded"></div>
          </div>
        </div>
        
        {/* Letter Container */}
        <div className={`relative transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl border border-raksha-pink-100 relative overflow-hidden">
            {/* Decorative paper texture overlay */}
            <div className="absolute inset-0 opacity-5" style={{
              backgroundImage: `repeating-linear-gradient(
                45deg,
                transparent,
                transparent 8px,
                rgba(0,0,0,0.1) 8px,
                rgba(0,0,0,0.1) 16px
              )`
            }}></div>
            
            {/* Letter content */}
            <div className="relative z-10">
              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed font-sans">
                {siteContent.personalMessage.message.split('\n\n').map((paragraph, index) => {
                  if (paragraph.trim().endsWith(',') || paragraph.trim().endsWith(':')) {
                    return (
                      <div key={index} className="text-center mb-6">
                        <p className="font-serif text-2xl md:text-3xl font-semibold text-raksha-pink-600">
                          {paragraph.trim()}
                        </p>
                      </div>
                    );
                  }
                  
                  if (paragraph.trim().startsWith('Your devoted sibling')) {
                    return (
                      <div key={index} className="text-right mt-12">
                        <p className="font-serif text-xl font-semibold text-raksha-gold-600">
                          {paragraph.trim()}
                        </p>
                      </div>
                    );
                  }
                  
                  return (
                    <p key={index} className="mb-6 text-lg leading-relaxed">
                      {paragraph.trim()}
                    </p>
                  );
                })}
              </div>
              
              {/* Decorative elements */}
              <div className="mt-8 pt-8 border-t border-raksha-pink-200 flex items-center justify-center">
                <div className="flex space-x-3">
                  {[1, 2, 3].map((item) => (
                    <Heart 
                      key={item}
                      className="w-6 h-6 text-raksha-pink-400 animate-pulse"
                      fill="currentColor"
                      style={{ animationDelay: `${item * 0.5}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative corner elements */}
          <div className="absolute -top-4 -left-4 w-8 h-8 border-4 border-raksha-gold-400 rounded-full"></div>
          <div className="absolute -top-4 -right-4 w-8 h-8 border-4 border-raksha-pink-400 rounded-full"></div>
          <div className="absolute -bottom-4 -left-4 w-8 h-8 border-4 border-raksha-pink-400 rounded-full"></div>
          <div className="absolute -bottom-4 -right-4 w-8 h-8 border-4 border-raksha-gold-400 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default PersonalMessage;