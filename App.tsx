import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import ImageGenerator from './components/ImageGenerator';
import CourseSection from './components/CourseSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingChat from './components/FloatingChat';

const App: React.FC = () => {
  
  useEffect(() => {
    // Smooth scrolling for anchor links is handled by CSS scroll-behavior: smooth (if applied globally)
    // or by custom logic in Navbar.
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-nexus-dark text-white font-sans selection:bg-nexus-accent selection:text-black">
      <Navbar />
      
      <main>
        <Hero />
        <Services />
        <ImageGenerator />
        <CourseSection />
        <Contact />
      </main>

      <Footer />
      <FloatingChat />
    </div>
  );
};

export default App;