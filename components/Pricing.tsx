import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Zap, Crown, Shield, Terminal, Hexagon } from 'lucide-react';
import { PricingTier } from '../types';
import { PurchaseModal } from './PurchaseModal';

export const Pricing = ({ data }: { data: any }) => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [selectedTier, setSelectedTier] = useState<PricingTier | null>(null);

  const getIcon = (id: string) => {
      switch(id) {
          case 'tier1': return <Shield className="w-5 h-5" />;
          case 'tier2': return <Zap className="w-5 h-5" />;
          case 'tier3': return <Crown className="w-5 h-5" />;
          default: return <Zap className="w-5 h-5" />;
      }
  };

  return (
    <section id="membership" className="py-32 bg-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-black pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand/20 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand/20 to-transparent" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-24">
          <div className="flex items-center gap-2 mb-6 opacity-60">
             <Hexagon size={12} className="text-brand animate-spin-slow" />
             <span className="font-mono text-xs uppercase tracking-[0.3em]">System Upgrades</span>
          </div>
          <h2 className="font-display text-5xl md:text-8xl font-bold uppercase leading-[0.85] mb-12">
            {data.title}
          </h2>
          
          <div className="relative p-1 bg-white/5 border border-white/10 rounded-full flex items-center cursor-pointer" onClick={() => setIsAnnual(!isAnnual)}>
             <motion.div className="absolute top-1 bottom-1 w-[140px] bg-brand rounded-full shadow-[0_0_20px_rgba(226,246,9,0.3)] z-0" animate={{ x: isAnnual ? 132 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 30 }} />
             <button className={`relative z-10 w-[140px] py-3 text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${!isAnnual ? 'text-black' : 'text-white/50'}`}>Monthly</button>
             <button className={`relative z-10 w-[140px] py-3 text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${isAnnual ? 'text-black' : 'text-white/50'}`}>Yearly</button>
          </div>
          <div className="mt-4 font-mono text-[10px] text-brand/80 uppercase tracking-widest">
             {isAnnual ? "[ SAVE 20% // 2 MONTHS FREE ]" : "[ STANDARD BILLING CYCLE ]"}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start max-w-6xl mx-auto">
          {data.tiers.map((tier: PricingTier, index: number) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative group ${tier.highlight ? 'lg:-mt-8' : ''}`}
            >
              {tier.highlight && (<div className="absolute -inset-1 bg-brand/20 blur-xl rounded-none opacity-50 group-hover:opacity-100 transition-opacity duration-500" />)}
              <div className={`relative h-full bg-neutral-900 border transition-colors duration-300 overflow-hidden flex flex-col ${tier.highlight ? 'border-brand shadow-[0_0_30px_rgba(226,246,9,0.1)]' : 'border-white/10 hover:border-white/30'}`}>
                
                <div className="bg-white/5 p-6 border-b border-white/5 relative overflow-hidden">
                   <div className="flex justify-between items-start relative z-10">
                      <div>
                         <div className={`font-mono text-[10px] uppercase tracking-widest mb-2 ${tier.highlight ? 'text-brand' : 'text-white/40'}`}>{tier.code}</div>
                         <h3 className={`font-display text-3xl font-bold uppercase italic ${tier.highlight ? 'text-brand' : 'text-white'}`}>{tier.name}</h3>
                      </div>
                      <div className={`p-2 border ${tier.highlight ? 'border-brand bg-brand text-black' : 'border-white/10 text-white/50'}`}>{getIcon(tier.id)}</div>
                   </div>
                   <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, #000 10px, #000 20px)' }} />
                </div>

                <div className="p-8 flex-1 flex flex-col relative">
                   <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden">
                      <motion.div className="w-full h-[2px] bg-brand shadow-[0_0_10px_#E2F609]" animate={{ top: ['0%', '100%'] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }} style={{ position: 'absolute' }} />
                   </div>

                   <div className="mb-8">
                      <p className="text-white/40 text-xs font-mono mb-2 h-4">{tier.description}</p>
                      <AnimatePresence mode="wait">
                        <motion.div key={isAnnual ? 'y' : 'm'} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="flex items-end gap-1">
                           <span className="text-4xl md:text-6xl font-display font-bold text-white tracking-tighter">${isAnnual ? tier.priceYear : tier.priceMonth}</span>
                           <span className="text-xs font-mono text-white/40 mb-2 uppercase">/ {isAnnual ? 'Year' : 'Month'}</span>
                        </motion.div>
                      </AnimatePresence>
                   </div>

                   <div className="w-full border-t border-dashed border-white/10 mb-8" />

                   <ul className="space-y-4 mb-10 flex-1">
                      {tier.features.map((feature, i) => (
                         <li key={i} className="flex items-center gap-3 text-sm font-mono text-white/70">
                            <div className={`w-1 h-1 rounded-full ${tier.highlight ? 'bg-brand' : 'bg-white/50'}`} />
                            <span className="group-hover:text-white transition-colors">{feature}</span>
                         </li>
                      ))}
                   </ul>

                   <button onClick={() => setSelectedTier(tier)} className={`w-full py-4 uppercase font-bold tracking-wider text-xs border transition-all duration-300 group/btn relative overflow-hidden ${tier.highlight ? 'bg-brand text-black border-brand hover:bg-white' : 'bg-transparent text-white border-white/20 hover:bg-white hover:text-black hover:border-white'}`}>
                      <span className="relative z-10 flex items-center justify-center gap-2"><Terminal size={14} /> Install Upgrade</span>
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
            <p className="font-mono text-[10px] text-white/30 uppercase tracking-[0.2em]">Secure_Transaction_Protocol // Encr_Lvl_256</p>
        </div>
      </div>
      <PurchaseModal 
        isOpen={!!selectedTier}
        onClose={() => setSelectedTier(null)}
        type="membership"
        item={selectedTier}
      />
    </section>
  );
};
