
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Play, X, Zap } from 'lucide-react';

export const VideoSection = ({ data }: { data: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1.0]);
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="video" ref={containerRef} className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-black border-y border-white/10">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div style={{ scale, y }} className="relative w-full h-[120%] -top-[10%]">
             <div className="absolute inset-0 bg-black/60 z-10" />
             <div className="absolute inset-0 bg-brand/10 mix-blend-overlay z-10" />
             <img 
               src={data.bgImage} 
               className="w-full h-full object-cover grayscale mix-blend-luminosity opacity-80"
               alt="Video Background"
             />
        </motion.div>
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] z-10 pointer-events-none" />

      <div className="relative z-20 flex flex-col items-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="relative group cursor-pointer"
           onClick={() => setIsOpen(true)}
        >
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -inset-16 border border-white/10 rounded-full border-dashed" />
             <motion.div animate={{ rotate: -360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute -inset-10 border border-brand/30 rounded-full border-t-transparent border-l-transparent" />
            
            <div className="relative w-28 h-28 bg-white/5 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-all duration-500 group-hover:scale-110 shadow-[0_0_50px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_50px_rgba(226,246,9,0.4)]">
                <Play className="fill-white text-white group-hover:text-black group-hover:fill-black ml-2 transition-colors duration-300" size={32} />
            </div>

            <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
                 <div className="flex items-center justify-center gap-2 mb-2">
                     <Zap size={12} className="text-brand fill-brand animate-pulse" />
                     <span className="font-mono text-xs text-brand uppercase tracking-[0.3em]">System Override</span>
                 </div>
                 <h3 className="font-display text-5xl font-bold uppercase text-white tracking-widest relative">
                    {data.title}
                 </h3>
            </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-20"
            >
                <button onClick={() => setIsOpen(false)} className="absolute top-8 right-8 text-white hover:text-brand transition-colors z-50 group">
                    <div className="flex items-center gap-2">
                        <span className="font-mono text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Close_Feed</span>
                        <X size={48} />
                    </div>
                </button>
                <motion.div 
                   initial={{ scale: 0.9, opacity: 0 }}
                   animate={{ scale: 1, opacity: 1 }}
                   exit={{ scale: 0.9, opacity: 0 }}
                   transition={{ delay: 0.1 }}
                   className="w-full h-full max-w-7xl bg-black border border-white/10 rounded-sm overflow-hidden relative shadow-[0_0_100px_rgba(226,246,9,0.1)]"
                >
                    <iframe 
                      width="100%" 
                      height="100%" 
                      src={data.videoUrl}
                      title="Kinetic Manifesto" 
                      frameBorder="0" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen
                      className="w-full h-full object-cover"
                    ></iframe>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
