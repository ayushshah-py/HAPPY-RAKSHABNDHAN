import React from 'react';
import { Clock, Gift } from 'lucide-react';
import { siteContent } from '../data/content';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Timeline: React.FC = () => {
  const { isVisible, elementRef } = useScrollAnimation(0.2);

  return (
    <section 
      ref={elementRef as React.RefObject<HTMLElement>}
      className="py-20 px-6 bg-gradient-to-br from-white via-raksha-ivory-50 to-raksha-pink-50"
    >
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="flex items-center justify-center mb-4">
            <Clock className="w-8 h-8 text-raksha-gold-500 mr-3" />
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800">
              Cherished Moments
            </h2>
          </div>
          <p className="font-sans text-xl text-gray-600 mt-4">
            A timeline of our beautiful Raksha Bandhan celebrations
          </p>
          
          {/* Decorative line */}
          <div className="flex items-center justify-center mt-6">
            <div className="w-20 h-1 bg-raksha-gold-400 rounded"></div>
            <Gift className="w-5 h-5 text-raksha-pink-500 mx-4" />
            <div className="w-20 h-1 bg-raksha-gold-400 rounded"></div>
          </div>
        </div>
        
        {/* Timeline */}
        <div className="relative">
          {/* Central line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-raksha-pink-300 to-raksha-gold-300"></div>
          
          {siteContent.timeline.map((item, index) => (
            <div 
              key={index}
              className={`relative flex items-center mb-16 transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Timeline dot */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white border-4 border-raksha-gold-400 rounded-full z-10"></div>
              
              {/* Content - alternating sides */}
              <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8 ml-auto'}`}>
                <div className={`bg-white p-6 rounded-2xl shadow-lg border border-raksha-pink-100 hover:shadow-2xl transition-all duration-500 ${
                  index % 2 === 0 ? 'text-right' : 'text-left'
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-raksha-gold-600 bg-raksha-gold-100 px-3 py-1 rounded-full">
                      {item.date}
                    </span>
                    <span className="font-serif text-2xl font-bold text-raksha-pink-600">
                      {item.year}
                    </span>
                  </div>
                  
                  <h3 className="font-serif text-xl font-bold text-gray-800 mb-3">
                    {item.title}
                  </h3>
                  
                  <p className="font-sans text-gray-600 leading-relaxed mb-4">
                    {item.description}
                  </p>
                  
                  <div className="overflow-hidden rounded-lg">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-48 object-cover hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;