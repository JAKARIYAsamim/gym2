import React from 'react';
import { motion } from 'framer-motion';

export const Marquee = ({ data }: { data: any }) => {
  return (
    <div className="relative w-full py-8 md:py-12 bg-brand overflow-hidden -skew-y-2 transform origin-left z-10 border-y-4 border-black mt-10 md:mt-24">
      <div className="absolute inset-0 bg-black/5 mix-blend-overlay" />
      <div className="flex whitespace-nowrap overflow-hidden select-none">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex items-center"
        >
          {[...Array(2)].map((_, mainIndex) => (
             <React.Fragment key={mainIndex}>
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-center pr-12 md:pr-24">
                   <span className="text-4xl md:text-6xl font-display font-black uppercase text-black italic tracking-tighter leading-[1.1] flex items-center gap-8 md:gap-12">
                      {data.text} <span className="text-2xl md:text-4xl">⚡</span> {data.subText} <span className="text-2xl md:text-4xl">⚡</span>
                   </span>
                </div>
              ))}
             </React.Fragment>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
