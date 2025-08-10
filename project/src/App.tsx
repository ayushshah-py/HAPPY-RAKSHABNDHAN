import React, { useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import PersonalMessage from './components/PersonalMessage';
import Timeline from './components/Timeline';
import ShareCelebrate from './components/ShareCelebrate';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Update page title
    document.title = "Happy Raksha Bandhan - A Celebration of Sisterly Love";
    
    // Add smooth scrolling behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Skip to main content for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-raksha-pink-600 text-white px-4 py-2 rounded z-50"
      >
        Skip to main content
      </a>
      
      <main id="main-content">
        <Hero />
        <About />
        <Gallery />
        <PersonalMessage />
        <Timeline />
        <ShareCelebrate />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;