import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { AboutBento } from './components/AboutBento';
import { Equipment } from './components/Equipment';
import { Trainers } from './components/Trainers';
import { Team } from './components/Team';
import { Shop } from './components/Shop';
import { Pricing } from './components/Pricing';
import { Reviews } from './components/Reviews';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { VideoSection } from './components/VideoSection';
import { CustomCursor } from './components/CustomCursor';
import { CinematicReveal } from './components/CinematicReveal';
import { RevealOnScroll } from './components/RevealOnScroll';
import { Location } from './components/Location';
import { Dashboard } from './components/Dashboard';
import { AdminLogin } from './components/AdminLogin';
import { SiteProvider, useSite } from './context/SiteContext';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';

const MainContent = () => {
  const { config } = useSite();
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    // Inject dynamic CSS variable for brand color
    document.documentElement.style.setProperty('--color-brand', config.themeColor);
  }, [config.themeColor]);

  useEffect(() => {
    if (isLoading) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [isLoading]);

  // Map section types to components
  const renderSection = (section: any) => {
    if (!section.visible) return null;

    const components: {[key: string]: React.ReactNode} = {
      'Hero': <Hero key={section.id} data={section.content} />,
      'Marquee': <RevealOnScroll key={section.id}><Marquee data={section.content} /></RevealOnScroll>,
      'About': <RevealOnScroll key={section.id}><AboutBento data={section.content} /></RevealOnScroll>,
      'Equipment': <RevealOnScroll key={section.id}><Equipment data={section.content} /></RevealOnScroll>,
      'Video': <RevealOnScroll key={section.id}><VideoSection data={section.content} /></RevealOnScroll>,
      'Trainers': <RevealOnScroll key={section.id}><Trainers data={section.content} /></RevealOnScroll>,
      'Team': <RevealOnScroll key={section.id}><Team data={section.content} /></RevealOnScroll>,
      'Shop': <RevealOnScroll key={section.id}><Shop data={section.content} /></RevealOnScroll>,
      'Pricing': <RevealOnScroll key={section.id}><Pricing data={section.content} /></RevealOnScroll>,
      'Gallery': <Gallery key={section.id} data={section.content} />, // Gallery handles its own sticky logic, no reveal wrapper
      'Location': <RevealOnScroll key={section.id}><Location data={section.content} /></RevealOnScroll>,
      'Reviews': <RevealOnScroll key={section.id}><Reviews data={section.content} /></RevealOnScroll>,
      'Contact': <RevealOnScroll key={section.id}><Contact data={section.content} /></RevealOnScroll>,
    };

    return components[section.type] || null;
  };

  return (
    <div className="bg-background min-h-screen text-white selection:bg-brand selection:text-black font-sans">
      <CustomCursor />
      <AnimatePresence mode="wait">
        {isLoading && <CinematicReveal onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-brand origin-left z-[100]" style={{ scaleX }} />
      <Navbar />
      <main>
        {config.sections.map(section => renderSection(section))}
      </main>
    </div>
  );
};

const AppRouter = () => {
  const { view } = useSite();

  return (
    <>
      {view === 'site' && <MainContent />}
      {view === 'login' && <AdminLogin />}
      {view === 'dashboard' && <Dashboard />}
    </>
  );
}

function App() {
  return (
    <SiteProvider>
      <AppRouter />
    </SiteProvider>
  );
}

export default App;