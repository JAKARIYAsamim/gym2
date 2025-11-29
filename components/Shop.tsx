import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Zap, Crosshair, ChevronRight } from 'lucide-react';
import { Product } from '../types';
import { PurchaseModal } from './PurchaseModal';

interface ProductCardProps {
  product: Product;
  index: number;
  onBuy: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index, onBuy }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative h-[500px] w-full bg-neutral-900 border border-white/10 overflow-hidden flex flex-col"
    >
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.02)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]" />
      <div className="absolute top-0 right-0 p-4 opacity-50 font-mono text-[10px] text-brand tracking-widest z-20">
        {product.serial}
      </div>

      <div className="relative h-[60%] w-full flex items-center justify-center overflow-hidden bg-black/40 backdrop-blur-sm border-b border-white/5">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        <motion.img 
          src={product.image} 
          alt={product.name}
          animate={{ y: isHovered ? -10 : 0, scale: isHovered ? 1.05 : 1, filter: isHovered ? "grayscale(0%) contrast(1.1)" : "grayscale(100%) contrast(1)" }}
          transition={{ duration: 0.5 }}
          className="w-48 h-48 object-cover rounded-sm z-10 relative drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        />
        <AnimatePresence>
          {isHovered && (
            <motion.div initial={{ top: "0%", opacity: 0 }} animate={{ top: "100%", opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} className="absolute left-0 right-0 h-[2px] bg-brand z-20 shadow-[0_0_20px_rgba(226,246,9,0.8)]">
               <div className="absolute right-0 -top-2 text-[8px] bg-brand text-black px-1 font-bold">SCANNING</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="relative flex-1 p-6 flex flex-col justify-between bg-surface z-10 group-hover:bg-neutral-900 transition-colors duration-300">
         <div>
            <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-brand bg-brand/10 px-2 py-1 rounded-sm border border-brand/20">{product.tag}</span>
                <Zap size={14} className={`text-brand transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-20'}`} />
            </div>
            <h3 className="font-display text-3xl font-bold uppercase italic text-white mb-1 group-hover:text-brand transition-colors">{product.name}</h3>
            <div className="h-[1px] w-full bg-white/10 my-4 group-hover:bg-brand/50 transition-colors duration-500" />
            <div className="grid grid-cols-2 gap-4">
                {product.specs.map((spec, i) => (
                    <div key={i}><p className="text-[10px] uppercase text-white/40 mb-1">{spec.label}</p><p className="font-mono text-sm text-white/80">{spec.value}</p></div>
                ))}
            </div>
         </div>
         <div className="flex items-end justify-between mt-4">
             <span className="font-display text-2xl text-white">{product.price}</span>
             <button onClick={() => onBuy(product)} className="relative overflow-hidden group/btn px-6 py-2 bg-white/5 border border-white/20 hover:border-brand hover:bg-brand transition-all duration-300">
                <span className="relative z-10 font-bold text-xs uppercase tracking-widest text-white group-hover/btn:text-black flex items-center gap-2">Deploy <ChevronRight size={14} /></span>
             </button>
         </div>
      </div>
      <div className="absolute inset-0 border border-brand opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 z-30 mix-blend-screen" />
    </motion.div>
  );
};

export const Shop = ({ data }: { data: any }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section id="shop" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
           <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-4">
                 <Crosshair className="text-brand animate-spin-slow" size={20} />
                 <span className="text-brand font-mono text-xs uppercase tracking-[0.3em]">Tactical Supply</span>
              </div>
              <h2 className="font-display text-5xl md:text-7xl font-bold uppercase leading-[0.9]">
                 {data.title}
              </h2>
           </div>
           
           <div className="flex items-center gap-4">
               <div className="text-right hidden md:block">
                   <p className="text-xs text-white/40 font-mono uppercase">System Status</p>
                   <p className="text-brand font-bold text-sm flex items-center justify-end gap-2"><span className="w-2 h-2 rounded-full bg-brand animate-pulse" /> ONLINE</p>
               </div>
               <button className="border border-white/20 p-4 rounded-full hover:bg-white hover:text-black transition-colors"><ShoppingBag size={20} /></button>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {data.products.map((product: Product, i: number) => (
              <ProductCard key={product.id} product={product} index={i} onBuy={setSelectedProduct} />
           ))}
        </div>
        
        <div className="mt-20 border-t border-white/10 pt-8 flex justify-between items-center text-white/30 font-mono text-xs uppercase">
            <span>// Sec_Level_05</span>
            <div className="flex gap-1">{[...Array(20)].map((_, i) => (<div key={i} className={`w-1 h-3 ${i % 3 === 0 ? 'bg-brand/50' : 'bg-white/10'}`} />))}</div>
            <span>Auth_Required</span>
        </div>
      </div>

      <PurchaseModal 
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        type="order"
        item={selectedProduct}
      />
    </section>
  );
};
