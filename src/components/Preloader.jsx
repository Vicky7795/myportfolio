import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [step, setStep] = useState(0);

  // Time sequence controlling terminal line releases and final reveal
  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 500);  // Step 1: Line 2
    const timer2 = setTimeout(() => setStep(2), 1000); // Step 2: Line 3
    const timer3 = setTimeout(() => setStep(3), 1500); // Step 3: Reveal VIVEK banner
    const timer4 = setTimeout(() => {
      if (onComplete) onComplete();
    }, 2400); // Step 4: Fire unmount trigger (Total ~3s counting the 0.6s exit animation)

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  // Framer Motion variants for text fade ins
  const fadeVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } }
  };

  const bannerVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 10 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { 
        duration: 0.5, 
        ease: "easeOut"
      } 
    }
  };

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-100vh' }}
      transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 bg-[#0b0f0d] text-[#e0e6e3] z-[100] flex flex-col justify-center items-center p-6 md:p-12 font-mono select-none"
    >
      <div className="max-w-xl w-full flex flex-col space-y-6">
        
        {/* Monospace terminal console lines */}
        <div className="space-y-3 text-xs sm:text-sm text-left border-l-2 border-emerald-500/25 pl-4 py-1">
          {step >= 0 && (
            <motion.div 
              initial="hidden" 
              animate="visible" 
              variants={fadeVariants}
              className="flex items-center justify-between gap-4"
            >
              <span className="text-emerald-500 font-semibold">$ initializing vivek.dev ...</span>
              <span className="text-emerald-400 bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-900/50 text-[10px] uppercase font-bold tracking-wider">OK</span>
            </motion.div>
          )}

          {step >= 1 && (
            <motion.div 
              initial="hidden" 
              animate="visible" 
              variants={fadeVariants}
              className="flex items-center justify-between gap-4"
            >
              <span className="text-emerald-500 font-semibold">$ loading tech stack ...</span>
              <span className="text-emerald-400 bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-900/50 text-[10px] uppercase font-bold tracking-wider">OK</span>
            </motion.div>
          )}

          {step >= 2 && (
            <motion.div 
              initial="hidden" 
              animate="visible" 
              variants={fadeVariants}
              className="flex items-center justify-between gap-4"
            >
              <span className="text-emerald-500 font-semibold">$ loading projects ...</span>
              <span className="text-emerald-400 bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-900/50 text-[10px] uppercase font-bold tracking-wider">OK</span>
            </motion.div>
          )}
        </div>

        {/* Brand Name Banner Reveal */}
        <div className="h-28 flex flex-col items-center justify-center pt-4">
          <AnimatePresence>
            {step >= 3 && (
              <motion.div
                initial="hidden"
                animate="visible"
                variants={bannerVariants}
                className="text-center space-y-2"
              >
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-widest text-white">
                  VIVEK.
                </h1>
                <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest font-sans font-medium">
                  Creative Full Stack Developer
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </motion.div>
  );
}
