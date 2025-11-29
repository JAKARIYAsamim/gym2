
import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, MotionValue } from 'framer-motion';
import { ArrowDownRight, Activity, Zap, Target, MapPin } from 'lucide-react';
import { AnimatedBackground } from './AnimatedBackground';

// Reusable floating wrapper for parallax effects
const FloatingElement = ({ x, y, children, className }: { x: MotionValue<number>, y: MotionValue<number>, children?: React.ReactNode, className?: string }) => (
  <motion.div style={{ x, y }} className={`absolute pointer-events-none z-10 ${className}`}>
    {children}
  </motion.div>
);

const BiometricCard = () => (
  <div className="w-48 p-4 bg-black/60 backdrop-blur-md border border-brand/20 rounded-lg shadow-2xl overflow-hidden relative group">
    <div className="absolute inset-0 bg-brand/5 opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="flex justify-between items-center mb-2 relative z-10">
      <span className="text-[10px] font-mono text-brand uppercase tracking-widest">Live Analysis</span>
      <Activity size={14} className="text-brand animate-pulse" />
    </div>
    <div className="flex items-end gap-1 mb-2 relative z-10">
      <span className="text-3xl font-display font-bold text-white leading-none">168</span>
      <span className="text-xs text-white/50 mb-1">BPM / Z4</span>
    </div>
    <div className="flex items-end gap-[2px] h-8 w-full opacity-50 relative z-10">
       {[...Array(12)].map((_, i) => (
         <motion.div key={i} animate={{ height: ["20%", "80%", "40%"] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1, ease: "easeInOut" }} className="w-full bg-brand rounded-t-sm" />
       ))}
    </div>
  </div>
);
const MetalShard = ({ type = "metal" }: { type?: "metal" | "carbon" }) => {
    const img = type === "metal" ? "https://images.unsplash.com/photo-1533630238166-7359c3f44388?q=80&w=300&auto=format&fit=crop" : "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=300&auto=format&fit=crop";
    return (<div className="relative w-full h-full group"><div className="w-full h-full bg-cover bg-center grayscale contrast-125 opacity-60 mix-blend-hard-light mask-polygon transition-opacity duration-500 group-hover:opacity-100" style={{ backgroundImage: `url(${img})`, clipPath: "polygon(20% 0%, 100% 0, 100% 80%, 80% 100%, 0 100%, 0% 20%)" }}/><div className="absolute inset-0 border border-white/20" style={{ clipPath: "polygon(20% 0%, 100% 0, 100% 80%, 80% 100%, 0 100%, 0% 20%)" }}></div></div>);
};
const TacticalRing = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border border-dashed border-brand/20 rounded-full" />
    <motion.div animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute inset-2 border-t border-brand/50 rounded-full" />
    <Target className="text-brand/40 w-1/2 h-1/2" strokeWidth={1} />
  </div>
);

export const Hero = ({ data }: { data: any }) => {
  const { scrollY } = useScroll();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 150 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const moveX1 = useTransform(springX, [0, window.innerWidth], [-20, 20]);
  const moveY1 = useTransform(springY, [0, window.innerHeight], [-20, 20]);
  const moveX2 = useTransform(springX, [0, window.innerWidth], [40, -40]);
  const moveY2 = useTransform(springY, [0, window.innerHeight], [40, -40]);
  const moveX3 = useTransform(springX, [0, window.innerWidth], [-60, 60]);
  const moveY3 = useTransform(springY, [0, window.innerHeight], [-40, 40]);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pb-20 md:pb-24 pt-32 md:pt-48 bg-background">
      <AnimatedBackground />
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }} className="relative w-full h-full max-w-7xl mx-auto flex items-end justify-center">
             <div className="relative w-full h-[85vh] md:h-[95vh] mt-20 opacity-30 mix-blend-luminosity">
                <img src={data.image} alt="Holographic Athlete" className="w-full h-full object-contain object-bottom" style={{ maskImage: 'linear-gradient(to top, black 20%, transparent 95%)', WebkitMaskImage: 'linear-gradient(to top, black 20%, transparent 95%)' }} />
             </div>
             <motion.div animate={{ top: ['10%', '90%', '10%'], opacity: [0, 1, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="absolute top-0 left-0 right-0 h-[2px] bg-brand shadow-[0_0_40px_rgba(226,246,9,0.8)] z-20 opacity-50" />
             <div className="absolute inset-0 bg-[linear-gradient(rgba(226,246,9,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(226,246,9,0.05)_1px,transparent_1px)] bg-[size:100px_100px] opacity-20 mix-blend-overlay"></div>
          </motion.div>
      </div>
      <motion.div className="pointer-events-none absolute inset-0 z-0 opacity-40 mix-blend-overlay" style={{ background: `radial-gradient(800px circle at ${springX.get()}px ${springY.get()}px, rgba(226, 246, 9, 0.08), transparent 40%)` }} />
      
      <FloatingElement x={moveX3} y={moveY3} className="top-[15%] left-[5%] md:left-[10%] hidden md:block"><BiometricCard /></FloatingElement>
      <FloatingElement x={moveX2} y={moveY2} className="bottom-[15%] right-[5%] md:right-[15%] w-48 h-48 md:w-64 md:h-64 hidden md:block"><MetalShard type="metal" /></FloatingElement>
      <FloatingElement x={moveX1} y={moveY1} className="top-[12%] right-[5%] md:right-[12%] w-32 h-32 md:w-48 md:h-48 opacity-60 hidden md:block"><TacticalRing /></FloatingElement>
      <FloatingElement x={moveX3} y={moveY1} className="bottom-[20%] left-[8%] w-32 h-32 opacity-80 hidden md:block"><MetalShard type="carbon" /></FloatingElement>
      
      <div className="container mx-auto px-6 relative z-20">
        <div className="flex flex-col items-center justify-center text-center">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="mb-8 group cursor-pointer">
            <div className="flex items-center gap-3 border border-brand/30 bg-black/40 backdrop-blur-md px-5 py-2 rounded-full shadow-[0_0_20px_rgba(0,0,0,0.5)] hover:border-brand/60 transition-colors">
               <div className="relative flex items-center justify-center w-2 h-2">
                  <div className="w-2 h-2 bg-brand rounded-full animate-none relative z-10" />
                  <div className="absolute inset-0 bg-brand rounded-full animate-ping opacity-75" />
               </div>
               <span className="font-mono text-xs text-brand uppercase tracking-[0.2em] group-hover:text-white transition-colors">{data.badge}</span>
               <MapPin size={12} className="text-brand group-hover:text-white transition-colors" />
            </div>
          </motion.div>

          <div className="flex flex-col items-center justify-center relative z-20 my-4 perspective-text">
            <div className="overflow-hidden py-2 relative"><motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}><h1 className="font-display text-3xl md:text-[4.5vw] font-bold leading-[0.9] tracking-tighter uppercase italic text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/60 drop-shadow-2xl px-4">{data.title1}</h1></motion.div></div>
            <div className="relative z-10"><motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.4 }}><motion.span animate={{ textShadow: ["0 0 10px rgba(226,246,9,0.2)", "0 0 30px rgba(226,246,9,0.6)", "0 0 10px rgba(226,246,9,0.2)"], scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="font-display text-3xl md:text-[4.5vw] font-bold leading-[0.9] tracking-tighter uppercase italic text-stroke-brand px-4 block text-[rgb(var(--color-brand))] text-opacity-80" style={{ color: 'transparent' }}>{data.title2}</motion.span></motion.div></div>
            <div className="overflow-hidden py-2"><motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}><h1 className="font-display text-3xl md:text-[4.5vw] font-bold leading-[0.9] tracking-tighter uppercase italic text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/60 drop-shadow-2xl px-4">{data.title3}</h1></motion.div></div>
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.2 }} className="mt-8 md:mt-10 max-w-lg mx-auto">
            <p className="text-white/70 text-lg md:text-xl font-light leading-relaxed font-sans mix-blend-screen">{data.description}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="mt-12 flex flex-col md:flex-row gap-6 w-full md:w-auto px-4 md:px-0">
            <button 
              onClick={() => scrollTo('membership')}
              className="group relative px-8 py-4 bg-brand text-black font-display font-bold text-xl uppercase tracking-wider overflow-hidden rounded-sm w-full md:w-auto hover:shadow-[0_0_30px_rgba(226,246,9,0.4)] transition-shadow"
            >
               <span className="relative z-10 group-hover:text-black transition-colors flex items-center justify-center gap-2">Start Free Trial <Zap size={18} className="fill-black" /></span>
               <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out"></div>
            </button>
            <button 
              onClick={() => scrollTo('video')}
              className="px-8 py-4 border border-white/20 text-white font-display font-bold text-xl uppercase tracking-wider hover:bg-white/5 hover:border-white transition-all rounded-sm flex items-center justify-center gap-2 w-full md:w-auto backdrop-blur-sm group"
            >
              Watch Video <ArrowDownRight size={20} className="group-hover:rotate-[-45deg] transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none"></div>
    </section>
  );
};
