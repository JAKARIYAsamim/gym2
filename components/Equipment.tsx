import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { EquipmentItem } from '../types';

export const Equipment = ({ data }: { data: any }) => {
  const [activeId, setActiveId] = useState(1);

  return (
    <section id="equipment" className="py-32 bg-black relative">
       <div className="container mx-auto px-6 mb-12">
          <h2 className="font-display text-5xl md:text-7xl font-bold uppercase leading-none mb-6">
            {data.title}
          </h2>
          <p className="text-white/50 max-w-xl text-lg">
             {data.description}
          </p>
       </div>

       <div className="flex flex-col lg:flex-row h-[100vh] lg:h-[80vh] w-full bg-neutral-900 border-y border-white/10">
          {data.items.map((item: EquipmentItem) => (
            <motion.div
              key={item.id}
              layout
              onClick={() => setActiveId(item.id)}
              onMouseEnter={() => setActiveId(item.id)}
              className={`relative h-[25%] lg:h-full border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden cursor-none group transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                activeId === item.id ? 'lg:flex-[3]' : 'lg:flex-1'
              }`}
            >
               <div className="absolute inset-0 z-0">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className={`w-full h-full object-cover transition-all duration-1000 ease-out ${
                        activeId === item.id ? 'grayscale-0 scale-110' : 'grayscale opacity-40 scale-100 hover:opacity-60'
                    }`}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/90 transition-opacity duration-500 ${activeId === item.id ? 'opacity-80' : 'opacity-90'}`} />
               </div>

               <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-between z-10">
                  <div className="flex justify-between items-start">
                     <span className="font-mono text-xs text-brand uppercase tracking-widest border border-brand/30 px-2 py-1 rounded bg-black/60 backdrop-blur-md">
                        0{item.id} / {item.category}
                     </span>
                     <motion.div 
                        animate={{ rotate: activeId === item.id ? 45 : 0 }}
                        className={`p-2 rounded-full border transition-colors duration-300 ${activeId === item.id ? 'bg-brand text-black border-brand' : 'border-white/20 text-white group-hover:border-white'}`}
                     >
                        <Plus size={24} />
                     </motion.div>
                  </div>

                  <div className="relative overflow-hidden">
                      <motion.h3 
                        layout="position"
                        className={`font-display font-bold uppercase italic transition-colors duration-500 ${
                          activeId === item.id 
                            ? 'text-4xl md:text-6xl mb-4 text-white' 
                            : 'text-2xl lg:text-3xl text-white/50 lg:absolute lg:bottom-0 lg:left-0 lg:origin-bottom-left lg:-rotate-90 lg:translate-x-8 lg:whitespace-nowrap lg:w-[400px]'
                        }`}
                      >
                         {item.name}
                      </motion.h3>

                      <AnimatePresence>
                        {activeId === item.id && (
                           <motion.div
                             initial={{ opacity: 0, y: 20 }}
                             animate={{ opacity: 1, y: 0 }}
                             exit={{ opacity: 0, y: 10 }}
                             transition={{ duration: 0.4, delay: 0.1 }}
                           >
                              <p className="text-white/70 text-lg mb-8 max-w-md leading-relaxed">{item.description}</p>
                              <div className="flex flex-wrap gap-3">
                                 {item.stats.map((stat, i) => (
                                    <span key={i} className="text-xs font-mono font-bold uppercase tracking-wider text-black bg-brand px-3 py-1 rounded-sm">
                                       {stat}
                                    </span>
                                 ))}
                              </div>
                           </motion.div>
                        )}
                      </AnimatePresence>
                  </div>
               </div>
            </motion.div>
          ))}
       </div>
    </section>
  );
};
