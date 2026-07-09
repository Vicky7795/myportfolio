import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function SplashLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);

  const terminalLines = [
    "git clone https://github.com/Vicky7795/myportfolio.git",
    "npm install --save-dev framer-motion lucide-react",
    "vite v8.1.3 building client environment...",
    "Compiling modules, setting up themes...",
    "Server started at http://localhost:5173"
  ];

  // Simulated percentage progress
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500); // Small delay after 100%
          return 100;
        }
        // Random increments for a realistic feel
        const diff = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + diff, 100);
      });
    }, 180);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Handle sequential terminal lines
  useEffect(() => {
    const lineTimer = setInterval(() => {
      setCurrentLine((prev) => {
        if (prev < terminalLines.length - 1) {
          return prev + 1;
        }
        clearInterval(lineTimer);
        return prev;
      });
    }, 350);

    return () => clearInterval(lineTimer);
  }, []);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ 
        y: '-100vh',
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
      }}
      className="fixed inset-0 bg-gray-50 text-gray-800 z-[100] flex flex-col justify-between p-8 md:p-16 font-mono select-none"
    >
      {/* Top Section: Simulated IDE bar / File path */}
      <div className="flex justify-between items-center text-xs text-gray-400 border-b border-gray-200 pb-4">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
          </div>
          <span className="ml-2 font-medium tracking-wide">bash - vivek@developer:~</span>
        </div>
        <div className="hidden sm:block">Status: Booting...</div>
      </div>

      {/* Middle Section: Console typing stdout */}
      <div className="flex-grow flex flex-col justify-center max-w-2xl mx-auto w-full space-y-4">
        <div className="space-y-2.5 min-h-[160px] text-left">
          {terminalLines.slice(0, currentLine + 1).map((line, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-start gap-2.5 text-sm sm:text-base"
            >
              <span className="text-brand-primary font-bold">~</span>
              <span className={idx === terminalLines.length - 1 ? "text-brand-primary font-semibold" : "text-gray-600"}>
                {line}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Big Progress HUD */}
        <div className="pt-8 flex flex-col items-center sm:items-start gap-4">
          <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden border border-gray-300">
            <motion.div 
              className="bg-brand-primary h-full rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
          <div className="flex items-baseline gap-2 w-full justify-between">
            <div className="flex items-center gap-2">
              <motion.span 
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-2.5 h-2.5 rounded-full bg-brand-primary"
              />
              <span className="text-xs text-gray-500 uppercase tracking-widest">
                {progress === 100 ? "Ready to launch" : "Building bundle..."}
              </span>
            </div>
            <span className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              {progress}%
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Section: Footer status info */}
      <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 border-t border-gray-200 pt-4">
        <div>Platform: Windows x64</div>
        <div className="mt-1 sm:mt-0 font-medium">Antigravity AI Augmented Bootloader v2.1</div>
      </div>
    </motion.div>
  );
}
