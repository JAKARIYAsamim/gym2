
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const words = [
  "INITIALIZING_CORE...",
  "LOADING_ASSETS...",
  "CALIBRATING_PHYSICS...",
  "ESTABLISHING_UPLINK...",
  "SYSTEM_READY"
];

export const CinematicReveal = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    // Progress Timer
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        // Random increment for realistic "loading" feel
        const increment = Math.floor(Math.random() * 5) + 1;
        return Math.min(prev + increment, 100);
      });
    }, 40);

    // Word Cycle Timer
    const wordTimer = setInterval(() => {
      setCurrentWord(prev => (prev + 1) % words.length);
    }, 450);

    return () => {
      clearInterval(timer);
      clearInterval(wordTimer);
    };
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // Small delay at 100% before triggering completion
      const timeout = setTimeout(() => {
        onComplete();
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] bg-black flex flex-col items-center justify-center overflow-hidden cursor-none"
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      {/* Central Content */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* Animated KINETIC Logo */}
        <div className="mb-12 overflow-hidden">
           <motion.h1 
             initial={{ y: 100 }}
             animate={{ y: 0 }}
             transition={{ duration: 0.5 }}
             className="font-display font-black text-4xl md:text-6xl tracking-tighter italic uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50"
           >
             KINETIC
           </motion.h1>
        </div>

        {/* Progress Bar Container */}
        <div className="w-[300px] md:w-[500px] h-[2px] bg-white/10 relative overflow-hidden mb-4">
           <motion.div 
             className="absolute top-0 left-0 bottom-0 bg-brand shadow-[0_0_20px_#E2F609]"
             style={{ width: `${progress}%` }}
           />
        </div>

        {/* HUD Stats */}
        <div className="w-[300px] md:w-[500px] flex justify-between text-xs font-mono uppercase tracking-widest text-brand">
           <span>{words[progress === 100 ? 4 : currentWord]}</span>
           <span>{progress}%</span>
        </div>

      </div>

      {/* Decorative Corners */}
      <div className="absolute top-8 left-8 w-8 h-8 border-t border-l border-white/20" />
      <div className="absolute top-8 right-8 w-8 h-8 border-t border-r border-white/20" />
      <div className="absolute bottom-8 left-8 w-8 h-8 border-b border-l border-white/20" />
      <div className="absolute bottom-8 right-8 w-8 h-8 border-b border-r border-white/20" />

      {/* Bottom Code */}
      <div className="absolute bottom-12 text-white/10 font-mono text-[10px] uppercase tracking-[0.5em]">
         Sequence_ID: 884-XJ-99
      </div>
    </motion.div>
  );
};
