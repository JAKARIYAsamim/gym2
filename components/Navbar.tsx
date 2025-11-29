
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';
import { useSite } from '../context/SiteContext';

// --- SCRAMBLE TEXT COMPONENT ---
const CHARS = "-_~=+*^!@#<>";
const CYCLES_PER_LETTER = 2;
const SHUFFLE_TIME = 50;

const ScrambleText = ({ label, className, active }: { label: string; className?: string; active?: boolean }) => {
  const [text, setText] = useState(label);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scramble = () => {
    let pos = 0;
    
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      const scrambled = label.split('')
        .map((char, index) => {
          if (pos / CYCLES_PER_LETTER > index) {
            return char;
          }
          const randomChar = CHARS[Math.floor(Math.random() * CHARS.length)];
          return randomChar;
        })
        .join('');

      setText(scrambled);
      pos++;

      if (pos >= label.length * CYCLES_PER_LETTER) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setText(label);
      }
    }, SHUFFLE_TIME);
  };

  return (
    <span 
      onMouseEnter={scramble}
      className={`${className} inline-block`}
    >
      {text}
    </span>
  );
};

export const Navbar = () => {
  const { config } = useSite();
  const { navigation } = config;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex justify-center ${
          isScrolled ? 'pt-4' : 'pt-6'
        }`}
      >
        <div 
           className={`relative transition-all duration-500 ease-out flex items-center justify-between
           ${isScrolled 
              ? 'w-[95%] xl:w-[85%] max-w-7xl bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-3 shadow-[0_0_40px_rgba(0,0,0,0.5)]' 
              : 'w-full container mx-auto px-6 py-4 bg-transparent border-transparent'
           }`}
        >
            {/* --- LOGO --- */}
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex items-center gap-2 relative z-50 flex-shrink-0"
            >
              <div className="relative w-8 h-8 flex items-center justify-center bg-white/5 rounded-lg border border-white/10 group-hover:border-brand transition-colors overflow-hidden">
                 <div className="absolute inset-0 bg-brand/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                 <span className="font-display font-bold text-lg text-white group-hover:text-brand relative z-10">{navigation.logoText.charAt(0)}</span>
              </div>
              <div className="flex flex-col">
                  <span className="text-xl font-display font-bold tracking-tighter leading-none italic text-white">
                    {navigation.logoText}<span className="text-brand">{navigation.logoHighlight}</span>
                  </span>
                  <span className="text-[8px] font-mono text-white/40 tracking-[0.3em] leading-none uppercase group-hover:text-brand transition-colors">
                    {navigation.logoSubtext}
                  </span>
              </div>
            </a>

            {/* --- DESKTOP MENU --- */}
            <div className="hidden xl:flex items-center gap-1">
              {navigation.links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="relative px-3 py-2 group overflow-hidden"
                >
                  <ScrambleText 
                    className="relative z-10 text-[10px] 2xl:text-xs font-bold text-white/70 group-hover:text-white transition-colors uppercase tracking-widest font-mono"
                    label={link.name}
                  />
                  
                  {/* Active Indicator dots */}
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-brand rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {/* Subtle Background Glow */}
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-md -z-0" />
                </a>
              ))}
            </div>

            {/* --- CTA BUTTON (Tactical Shape) --- */}
            <div className="hidden xl:block flex-shrink-0">
               <button 
                  onClick={(e) => scrollToSection(e, '#contact')}
                  className="relative group px-6 py-3 bg-brand text-black font-bold uppercase text-xs tracking-wider transition-all hover:bg-white overflow-hidden"
                  style={{ clipPath: "polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)" }}
               >
                  <span className="relative z-10 flex items-center gap-2 group-hover:gap-3 transition-all">
                    Join Protocol <Zap size={14} className="fill-black" />
                  </span>
                  {/* Scan Line Animation */}
                  <div className="absolute top-0 left-[-100%] w-[50%] h-full bg-white/40 -skew-x-12 group-hover:left-[200%] transition-all duration-700 ease-in-out" />
               </button>
            </div>

            {/* --- MOBILE TOGGLE --- */}
            <button 
              className="xl:hidden text-white z-50 p-2 bg-white/5 rounded-md border border-white/10"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
      </motion.nav>

      {/* --- MOBILE MENU OVERLAY --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center overflow-y-auto"
          >
            {/* Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
            
            <div className="flex flex-col items-center space-y-4 md:space-y-6 relative z-10 py-10">
              {navigation.links.map((link, i) => (
                <motion.a
                  key={link.name}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ delay: i * 0.05 }}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-3xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 hover:to-brand uppercase italic tracking-tighter"
                >
                  {link.name}
                </motion.a>
              ))}

              <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5 }}
                onClick={(e) => scrollToSection(e, '#contact')}
                className="mt-8 px-10 py-4 bg-brand text-black font-display font-bold text-xl uppercase tracking-wider rounded-sm"
              >
                Join Protocol
              </motion.button>
            </div>
            
            <div className="relative z-10 text-white/20 font-mono text-xs uppercase tracking-widest pb-8">
               System: Online
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
