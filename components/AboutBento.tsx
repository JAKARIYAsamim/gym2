import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, MotionValue } from 'framer-motion';
import { Activity, Dna, Scan, Brain, HeartPulse } from 'lucide-react';

interface Feature {
  id: string;
  title: string;
  description: string;
  stat: string;
}

interface FeatureCardProps {
  feature: Feature;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ feature, mouseX, mouseY }) => {
  return (
    <div className="group relative border border-white/10 bg-neutral-900/50 overflow-hidden">
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(226, 246, 9, 0.15),
              transparent 80%
            )
          `,
        }}
      />
      
      <div className="relative h-full p-8 flex flex-col justify-between z-10">
        <div className="flex justify-between items-start mb-8">
           <div className="p-3 bg-white/5 border border-white/10 rounded-lg text-brand group-hover:scale-110 transition-transform duration-300 group-hover:bg-brand group-hover:text-black">
              <Scan className="w-8 h-8" />
           </div>
           <span className="font-mono text-4xl font-bold text-white/5 group-hover:text-white/20 transition-colors">
              {feature.id}
           </span>
        </div>
        <div>
          <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-2 group-hover:text-brand transition-colors">
            {feature.title}
          </h3>
          <p className="text-white/50 text-sm leading-relaxed mb-6 group-hover:text-white/70 transition-colors">
            {feature.description}
          </p>
          <div className="flex items-center gap-2 pt-6 border-t border-white/5">
             <Activity size={14} className="text-brand animate-pulse" />
             <span className="font-mono text-xs uppercase tracking-widest text-brand">
                {feature.stat}
             </span>
          </div>
        </div>
      </div>
      <div className="absolute top-0 left-0 w-4 h-4 border-l border-t border-brand/0 group-hover:border-brand/100 transition-colors duration-300 ease-out" />
      <div className="absolute top-0 right-0 w-4 h-4 border-r border-t border-brand/0 group-hover:border-brand/100 transition-colors duration-300 ease-out" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-l border-b border-brand/0 group-hover:border-brand/100 transition-colors duration-300 ease-out" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-r border-b border-brand/0 group-hover:border-brand/100 transition-colors duration-300 ease-out" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand/5 to-transparent translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-linear pointer-events-none" />
    </div>
  );
};

export const AboutBento = ({ data }: { data: any }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }: React.MouseEvent) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  return (
    <section id="about" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-brand/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 mb-20">
          <div className="md:w-1/2">
             <motion.span 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="font-mono text-brand text-sm uppercase tracking-[0.2em] mb-4 block"
             >
                {data.subtitle}
             </motion.span>
             <h2 className="font-display text-5xl md:text-7xl font-bold uppercase leading-[0.9]">
               {data.title}
             </h2>
          </div>
          <div className="md:w-1/2 flex items-end">
             <p className="text-white/60 text-lg leading-relaxed max-w-md">
               {data.description}
             </p>
          </div>
        </div>

        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {data.features.map((feature: Feature) => (
            <FeatureCard 
               key={feature.id} 
               feature={feature} 
               mouseX={mouseX} 
               mouseY={mouseY} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};
