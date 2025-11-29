import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Clock, Zap, Activity } from 'lucide-react';
import { ClassProgram } from '../types';

export const Trainers = ({ data }: { data: any }) => {
  const programs: ClassProgram[] = data.programs;
  const [activeId, setActiveId] = useState(programs[0].id);
  const activeProgram = programs.find(p => p.id === activeId) || programs[0];

  return (
    <section id="trainers" className="py-32 bg-surface relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand/5 -skew-x-12 pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20">
            <span className="font-mono text-brand text-xs uppercase tracking-[0.3em] mb-4 block">
                // System Operations
            </span>
            <h2 className="font-display text-5xl md:text-7xl font-bold uppercase leading-none">
                {data.title}
            </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:h-[600px]">
          <div className="lg:w-1/2 flex flex-col justify-center gap-2">
             {programs.map((program) => (
               <div 
                 key={program.id}
                 onMouseEnter={() => setActiveId(program.id)}
                 className="group relative cursor-pointer"
               >
                 <div className={`absolute inset-0 bg-white/5 -skew-x-12 transition-transform duration-300 origin-left ${activeId === program.id ? 'scale-x-100' : 'scale-x-0'}`} />
                 <div className={`relative p-6 flex items-center justify-between border-b border-white/10 transition-all duration-300 ${activeId === program.id ? 'pl-10 border-brand' : 'hover:pl-8'}`}>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <span className={`font-mono text-xs transition-colors ${activeId === program.id ? 'text-brand' : 'text-white/30'}`}>{program.id}</span>
                            <h3 className={`font-display text-3xl md:text-4xl font-bold uppercase italic transition-colors ${activeId === program.id ? 'text-white' : 'text-white/40'}`}>{program.title}</h3>
                        </div>
                        <p className={`text-xs font-mono uppercase tracking-widest transition-colors ${activeId === program.id ? 'text-white/60' : 'text-white/20'}`}>{program.subtitle}</p>
                    </div>
                    <ArrowUpRight className={`transition-all duration-300 ${activeId === program.id ? 'text-brand opacity-100 rotate-0' : 'text-white opacity-0 rotate-45'}`} />
                 </div>
               </div>
             ))}
          </div>

          <div className="lg:w-1/2 relative h-[500px] lg:h-full rounded-sm overflow-hidden border border-white/10 bg-neutral-900 group">
             <AnimatePresence mode="wait">
                <motion.div
                   key={activeProgram.id}
                   initial={{ opacity: 0, scale: 1.1 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0 }}
                   transition={{ duration: 0.5 }}
                   className="absolute inset-0"
                >
                   <img src={activeProgram.image} alt={activeProgram.title} className="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-700" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                   <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] opacity-20 pointer-events-none" />

                   <div className="absolute bottom-0 left-0 right-0 p-8">
                      <div className="flex items-end justify-between mb-8">
                          <div>
                              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="flex items-center gap-2 mb-2">
                                  <span className="bg-brand text-black text-xs font-bold px-2 py-1 uppercase rounded-sm">Operator: {activeProgram.trainer}</span>
                              </motion.div>
                              <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="text-white/80 max-w-sm text-lg leading-relaxed">{activeProgram.description}</motion.p>
                          </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                          <div>
                              <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase mb-2"><Zap size={14} /> Intensity</div>
                              <div className="flex gap-1 h-1">{[...Array(10)].map((_, i) => (<div key={i} className={`flex-1 rounded-sm ${i < activeProgram.intensity ? 'bg-brand' : 'bg-white/10'}`} />))}</div>
                          </div>
                          <div>
                              <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase mb-2"><Clock size={14} /> Duration</div>
                              <div className="text-xl font-display font-bold text-white">{activeProgram.duration}</div>
                          </div>
                          <div>
                              <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase mb-2"><Activity size={14} /> Focus</div>
                              <div className="text-sm font-bold text-white uppercase truncate">{activeProgram.focus}</div>
                          </div>
                      </div>
                   </div>
                </motion.div>
             </AnimatePresence>
             <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-white/20" />
             <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-white/20" />
          </div>
        </div>
      </div>
    </section>
  );
};
