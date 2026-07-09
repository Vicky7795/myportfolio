import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Preloader from './components/Preloader';

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [loading, setLoading] = useState(true);

  // Monitor scroll depth for Back-to-Top visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
      // prevent layout jumping or jitter during scroll
    });
  };

  // Scroll Progress Bar Configuration
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001
  });

  return (
    <>
      {/* 
        Preloader container inside AnimatePresence.
        onExitComplete is triggered when the exit animation finishes.
      */}
      <AnimatePresence 
        mode="wait"
        onExitComplete={() => {
          console.log("Preloader exit animation completed successfully.");
        }}
      >
        {loading && (
          <Preloader key="preloader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* Render actual portfolio content only when loading is false */}
      {!loading && (
        <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800 antialiased selection:bg-brand-primary-light selection:text-brand-primary relative">
          {/* Global Scroll Progress Bar */}
          <motion.div 
            className="fixed top-0 left-0 right-0 h-1 bg-brand-primary z-[60] origin-[0%]"
            style={{ scaleX }}
          />

          {/* Navigation Header */}
          <Navbar />

          {/* Main Single Page Sections */}
          <main className="flex-grow">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Certifications />
            <Contact />
          </main>

          {/* Footer Content */}
          <Footer />

          {/* Floating Back-to-Top Button */}
          <AnimatePresence>
            {showBackToTop && (
              <motion.button
                key="back-to-top"
                onClick={handleScrollToTop}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="fixed bottom-6 right-6 z-40 p-3 bg-white border border-gray-200 text-brand-primary hover:text-brand-primary-dark rounded-full shadow-md cursor-pointer hover:bg-brand-primary-bg transition-colors focus:outline-hidden"
                title="Back to Top"
              >
                <ArrowUp size={20} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}
