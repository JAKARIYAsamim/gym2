import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, ShieldCheck, Activity, BarChart } from 'lucide-react';
import { Review } from '../types';

const ReviewCard: React.FC<{ review: Review }> = ({ review }) => (
  <div className="relative w-[400px] flex-shrink-0 bg-neutral-900/60 backdrop-blur-md border border-white/10 p-8 mr-6 group overflow-hidden cursor-none hover:bg-neutral-900/80 transition-colors duration-300">
    <div className="absolute inset-0 border border-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] opacity-10 pointer-events-none" />
    <div className="flex justify-between items-start mb-6 relative z-10">
       <div className="flex items-center gap-4">
          <div className="relative">
             <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20 group-hover:border-brand transition-colors">
                <img src={review.avatar} alt={review.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
             </div>
             <div className="absolute -bottom-1 -right-1 bg-black p-0.5 rounded-full"><ShieldCheck size={12} className="text-brand" /></div>
          </div>
          <div>
             <h4 className="font-display font-bold uppercase tracking-wider text-white">{review.name}</h4>
             <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-white/40 uppercase">{review.role}</span>
                <span className="w-1 h-1 bg-white/20 rounded-full" />
                <span className="text-[10px] font-mono text-brand/80 uppercase">{review.id}</span>
             </div>
          </div>
       </div>
       <Quote className="text-white/10 group-hover:text-brand/20 transition-colors" size={32} />
    </div>
    <p className="text-white/70 text-sm leading-relaxed mb-6 font-sans relative z-10 group-hover:text-white transition-colors">"{review.content}"</p>
    <div className="flex items-center justify-between border-t border-white/10 pt-4 relative z-10">
       <div className="flex items-center gap-2">
          <Activity size={14} className="text-brand" />
          <span className="text-[10px] font-mono uppercase text-white/50 tracking-widest">Efficiency Rating</span>
       </div>
       <div className="flex items-center gap-2">
          <BarChart size={14} className="text-brand" />
          <span className="font-display font-bold text-white text-lg">{review.rating}</span>
       </div>
    </div>
    <div className="absolute top-0 right-0 p-2 opacity-50"><div className="w-2 h-2 border-t border-r border-white/30" /></div>
    <div className="absolute bottom-0 left-0 p-2 opacity-50"><div className="w-2 h-2 border-b border-l border-white/30" /></div>
  </div>
);

export const Reviews = ({ data }: { data: any }) => {
  const items: Review[] = data.items;
  return (
    <section id="reviews" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-900/50 via-background to-background pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container mx-auto px-6 mb-16 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-white/5 rounded-full border border-white/10">
           <div className="w-2 h-2 bg-brand rounded-full animate-pulse" />
           <span className="font-mono text-[10px] text-brand uppercase tracking-widest">Incoming Transmission</span>
        </div>
        <h2 className="font-display text-5xl md:text-7xl font-bold uppercase leading-none">{data.title}</h2>
      </div>

      <div className="relative w-full overflow-hidden">
         <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-20 pointer-events-none" />
         <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-20 pointer-events-none" />

         <div className="flex">
            <motion.div initial={{ x: 0 }} animate={{ x: "-50%" }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="flex whitespace-nowrap">
               {[...items, ...items, ...items].map((review, i) => (
                  <ReviewCard key={i} review={review} />
               ))}
            </motion.div>
         </div>
      </div>
      
      <div className="container mx-auto px-6 mt-16 flex justify-between items-center text-white/20 font-mono text-[10px] uppercase">
          <span>// Encrypted_Log_File</span>
          <span>Status: Verified</span>
      </div>
    </section>
  );
};
