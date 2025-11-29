import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Maximize2, Disc } from 'lucide-react';
import { GalleryItemData } from '../types';

interface GalleryItemProps {
  img: GalleryItemData;
  index: number;
}

const GalleryItem: React.FC<GalleryItemProps> = ({ img, index }) => {
  return (
    <div className="group relative h-[400px] md:h-[600px] w-[300px] md:w-[450px] flex-shrink-0 bg-neutral-900 border border-white/10 overflow-hidden cursor-none">
       <div className="absolute inset-0 overflow-hidden">
          <motion.img whileHover={{ scale: 1.1 }} transition={{ duration: 0.7, ease: "easeOut" }} src={img.src} alt={img.title} className="w-full h-full object-cover opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700" />
       </div>
       <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

       <div className="absolute inset-0 p-6 flex flex-col justify-between z-20">
          <div className="flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-4 group-hover:translate-y-0">
             <span className="font-mono text-[10px] bg-brand text-black px-1 font-bold uppercase">REC</span>
             <Maximize2 size={16} className="text-brand" />
          </div>

          <div>
             <div className="flex items-center gap-2 mb-2 opacity-50 group-hover:opacity-100 transition-opacity">
                <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                <span className="font-mono text-xs uppercase text-brand tracking-widest">{img.meta}</span>
             </div>
             <h3 className="font-display text-4xl font-bold uppercase italic text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{img.title}</h3>
          </div>
       </div>
       <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] opacity-20 pointer-events-none" />
       <div className="absolute inset-0 border-2 border-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-95 group-hover:scale-100" />
    </div>
  );
};

export const Gallery = ({ data }: { data: any }) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-60%"]);

  return (
    <section ref={targetRef} id="gallery" className="relative h-[300vh] bg-black">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden bg-background">
         <div className="absolute inset-0 pointer-events-none z-10">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] border border-white/5 rounded-3xl">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black px-4 font-mono text-xs text-white/30 uppercase tracking-widest">Visual_Intelligence_Feed</div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-black px-4 font-mono text-xs text-white/30 uppercase tracking-widest flex items-center gap-2"><Disc size={12} className="animate-spin-slow" /> Live_Stream</div>
             </div>
             <div className="absolute top-8 left-8 w-32 h-32 border-l border-t border-white/20 rounded-tl-3xl" />
             <div className="absolute bottom-8 right-8 w-32 h-32 border-r border-b border-white/20 rounded-br-3xl" />
         </div>

         <div className="relative z-0 pl-[10vw]">
             <div className="mb-8 pl-4">
                 <h2 className="font-display text-6xl md:text-8xl font-bold uppercase leading-none">{data.title}</h2>
             </div>
             <motion.div style={{ x }} className="flex gap-8 md:gap-16">
                 {data.images.map((img: GalleryItemData, i: number) => (
                    <GalleryItem key={i} img={img} index={i} />
                 ))}
             </motion.div>
         </div>
      </div>
    </section>
  );
};
