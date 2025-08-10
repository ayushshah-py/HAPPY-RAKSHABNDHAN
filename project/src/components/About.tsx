import React from 'react';
import { Heart } from 'lucide-react';
import { siteContent } from '../data/content';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About: React.FC = () => {
  const { isVisible, elementRef } = useScrollAnimation(0.2);

  return (
    <section 
      ref={elementRef as React.RefObject<HTMLElement>}
      className="py-20 px-6 bg-gradient-to-br from-raksha-ivory-50 via-white to-raksha-pink-50"
    >
      <div className="max-w-4xl mx-auto">
        <div className={`text-center mb-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="flex items-center justify-center mb-4">
            <Heart className="w-8 h-8 text-raksha-pink-500 mr-2" fill="currentColor" />
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800">
              {siteContent.about.title}
            </h2>
            <Heart className="w-8 h-8 text-raksha-pink-500 ml-2" fill="currentColor" />
          </div>
          
          {/* Decorative line */}
          <div className="flex items-center justify-center mt-6">
            <div className="w-16 h-1 bg-raksha-gold-400 rounded"></div>
            <div className="w-4 h-4 bg-raksha-pink-400 rounded-full mx-4"></div>
            <div className="w-16 h-1 bg-raksha-gold-400 rounded"></div>
          </div>
        </div>
        
        <div className={`bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-raksha-pink-100 transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
            {siteContent.about.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-6 font-sans text-lg">
                {paragraph.trim()}
              </p>
            ))}
          </div>
          
          {/* Decorative border pattern */}
          <div className="mt-8 pt-8 border-t border-raksha-pink-200 flex items-center justify-center">
            <div className="flex space-x-2">
              {[1, 2, 3, 4, 5].map((item) => (
                <div 
                  key={item}
                  className="w-3 h-3 rounded-full bg-raksha-gold-400"
                  style={{ animationDelay: `${item * 0.2}s` }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;