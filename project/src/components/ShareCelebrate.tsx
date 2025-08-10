import React, { useState } from 'react';
import { Share2, Download, Heart, MessageCircle, Facebook, Twitter, Instagram, Send } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const ShareCelebrate: React.FC = () => {
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { isVisible, elementRef } = useScrollAnimation(0.2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && name.trim()) {
      setIsSubmitted(true);
      // In a real app, this would send data to a backend
      setTimeout(() => {
        setMessage('');
        setName('');
        setIsSubmitted(false);
      }, 3000);
    }
  };

  const shareUrl = window.location.href;
  const shareText = "Celebrating the beautiful bond of Raksha Bandhan with love and gratitude ❤️";

  const socialShares = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      color: 'hover:text-blue-600'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      color: 'hover:text-blue-400'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: '#',
      color: 'hover:text-pink-600'
    }
  ];

  return (
    <section 
      ref={elementRef as React.RefObject<HTMLElement>}
      className="py-20 px-6 bg-gradient-to-br from-raksha-pink-50 via-white to-raksha-gold-50"
    >
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="flex items-center justify-center mb-4">
            <Share2 className="w-8 h-8 text-raksha-gold-500 mr-3" />
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800">
              Share & Celebrate
            </h2>
          </div>
          <p className="font-sans text-xl text-gray-600 mt-4">
            Spread the joy and let others celebrate with us
          </p>
          
          {/* Decorative line */}
          <div className="flex items-center justify-center mt-6">
            <div className="w-20 h-1 bg-raksha-gold-400 rounded"></div>
            <Heart className="w-5 h-5 text-raksha-pink-500 mx-4" fill="currentColor" />
            <div className="w-20 h-1 bg-raksha-gold-400 rounded"></div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Social Sharing */}
          <div className={`transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-raksha-pink-100">
              <h3 className="font-serif text-2xl font-bold text-gray-800 mb-6 text-center">
                Share Our Joy
              </h3>
              
              {/* Social buttons */}
              <div className="flex justify-center space-x-6 mb-8">
                {socialShares.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 bg-gray-100 rounded-full transition-all duration-300 transform hover:scale-110 ${social.color}`}
                    aria-label={`Share on ${social.name}`}
                  >
                    <social.icon size={24} />
                  </a>
                ))}
              </div>
              
              {/* Download E-card */}
              <div className="text-center">
                <button 
                  className="bg-gradient-to-r from-raksha-pink-500 to-raksha-gold-500 text-white px-8 py-3 rounded-full font-semibold hover:from-raksha-pink-600 hover:to-raksha-gold-600 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center mx-auto"
                  onClick={() => {
                    // In a real app, this would generate and download an e-card
                    alert('E-card download feature coming soon!');
                  }}
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download E-Card
                </button>
              </div>
            </div>
          </div>
          
          {/* Family Messages */}
          <div className={`transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-raksha-pink-100">
              <h3 className="font-serif text-2xl font-bold text-gray-800 mb-6 text-center">
                Leave a Message
              </h3>
              
              {isSubmitted ? (
                <div className="text-center py-8">
                  <Heart className="w-16 h-16 text-raksha-pink-500 mx-auto mb-4" fill="currentColor" />
                  <p className="font-sans text-lg text-raksha-pink-600 font-semibold">
                    Thank you for your beautiful message!
                  </p>
                  <p className="font-sans text-gray-600 mt-2">
                    Your love and wishes mean the world to us ❤️
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-raksha-pink-200 focus:border-raksha-pink-400 focus:ring-2 focus:ring-raksha-pink-200 outline-none transition-all duration-300"
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-raksha-pink-200 focus:border-raksha-pink-400 focus:ring-2 focus:ring-raksha-pink-200 outline-none transition-all duration-300 resize-none"
                      placeholder="Share your Raksha Bandhan wishes..."
                      required
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-raksha-gold-500 to-raksha-pink-500 text-white py-3 rounded-lg font-semibold hover:from-raksha-gold-600 hover:to-raksha-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
        
        {/* Message Gallery */}
        <div className={`mt-16 transition-all duration-1000 delay-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h3 className="font-serif text-2xl font-bold text-gray-800 mb-8 text-center">
            Messages from Family & Friends
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Grandma", message: "May your bond grow stronger with each passing year. Happy Raksha Bandhan!" },
              { name: "Mom", message: "Watching you three celebrate together fills my heart with joy. Love you all!" },
              { name: "Cousin Priya", message: "The most beautiful sister trio I know! Sending lots of love on this special day." }
            ].map((msg, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-raksha-pink-100 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center mb-3">
                  <MessageCircle className="w-5 h-5 text-raksha-pink-500 mr-2" />
                  <span className="font-semibold text-raksha-gold-600">{msg.name}</span>
                </div>
                <p className="font-sans text-gray-700 leading-relaxed">"{msg.message}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShareCelebrate;