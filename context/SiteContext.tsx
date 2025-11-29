
import React, { createContext, useContext, useState, useEffect } from 'react';
import { SiteConfig, Section, FormSubmission, NavigationConfig } from '../types';

const DEFAULT_NAVIGATION: NavigationConfig = {
  logoText: 'KINE',
  logoHighlight: 'TIC',
  logoSubtext: 'Future_Fitness',
  links: [
    { name: 'About', href: '#about' },
    { name: 'Equipment', href: '#equipment' },
    { name: 'Classes', href: '#trainers' },
    { name: 'Team', href: '#team' },
    { name: 'Membership', href: '#membership' },
    { name: 'Shop', href: '#shop' },
    { name: 'Location', href: '#location' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ]
};

// Default Data
const DEFAULT_SECTIONS: Section[] = [
  {
    id: 'hero',
    type: 'Hero',
    visible: true,
    content: {
      title1: 'Fitness',
      title2: 'Go',
      title3: 'Strong',
      description: 'Experience the next evolution of human performance. Advanced biometrics, AI-driven training plans, and a community of elites.',
      badge: 'System Alert: New Outpost // Porto',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop'
    }
  },
  {
    id: 'marquee',
    type: 'Marquee',
    visible: true,
    content: {
      text: 'Train Like A Beast',
      subText: 'NO PAIN NO GAIN'
    }
  },
  {
    id: 'about',
    type: 'About',
    visible: true,
    content: {
      title: 'Engineered Evolution',
      subtitle: '// The Blueprint',
      description: 'We moved beyond "fitness" years ago. Kinetic is a laboratory designed to optimize human performance through data, technology, and sheer intensity.',
      features: [
        { id: "01", title: "Bio-Scanning", description: "In-depth body composition analysis using military-grade sensors.", stat: "99.8% Accuracy" },
        { id: "02", title: "Neural Drive", description: "AI-calibrated resistance profiles that adapt to your fatigue levels.", stat: "Adaptive Load" },
        { id: "03", title: "Cellular Repair", description: "Hyperbaric oxygen chambers and cryotherapy.", stat: "-40% Recovery Time" },
        { id: "04", title: "Heart Sync", description: "Zone-training integration showing live cardiac output.", stat: "Live Telemetry" }
      ]
    }
  },
  {
    id: 'equipment',
    type: 'Equipment',
    visible: true,
    content: {
      title: 'The Armory',
      description: 'Top-tier equipment for top-tier athletes. No compromises.',
      items: [
        { id: 1, name: "Heavy Lifting", category: "Strength", description: "Eleiko calibrated plates and Hammer Strength racks.", image: "https://picsum.photos/seed/strength/800/1000", stats: ["5000kg Plates", "8 Power Racks"] },
        { id: 2, name: "Cardio Lab", category: "Endurance", description: "Connected Technogym visuals with bio-feedback.", image: "https://picsum.photos/seed/cardio/800/1000", stats: ["VO2 Max Tracking", "Virtual Routes"] },
        { id: 3, name: "Functional", category: "Agility", description: "Turf zone equipped with sleds, kettlebells.", image: "https://picsum.photos/seed/crossfit/800/1000", stats: ["20m Turf", "Rogue Rig"] },
        { id: 4, name: "Recovery", category: "Wellness", description: "Full spectrum infrared saunas and ice baths.", image: "https://picsum.photos/seed/sauna/800/1000", stats: ["Cold Plunge", "Infrared Sauna"] }
      ]
    }
  },
  {
    id: 'video',
    type: 'Video',
    visible: true,
    content: {
      videoUrl: 'https://www.youtube.com/embed/Xh8tJt8tC8Q?autoplay=1&mute=0&controls=1',
      bgImage: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2000&auto=format&fit=crop',
      title: 'Manifesto'
    }
  },
  {
    id: 'trainers',
    type: 'Trainers',
    visible: true,
    content: {
      title: 'Training Protocols',
      programs: [
        { id: "01", title: "Void Runner", subtitle: "Endurance Protocol", trainer: "Sarah Connor", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop", intensity: 9, duration: "45 MIN", focus: "Cardio / Stamina", description: "High-intensity interval running synchronized with immersive audio-visual landscapes." },
        { id: "02", title: "Iron Church", subtitle: "Hypertrophy System", trainer: "Marcus R.", image: "https://images.unsplash.com/photo-1517963879466-e1b54ebd512d?q=80&w=1000&auto=format&fit=crop", intensity: 8, duration: "60 MIN", focus: "Strength / Power", description: "Old school heavy lifting meets modern biomechanics. Low reps, heavy loads." },
        { id: "03", title: "Zenith Flow", subtitle: "Mobility & Control", trainer: "Elena V.", image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1000&auto=format&fit=crop", intensity: 5, duration: "50 MIN", focus: "Flexibility / Core", description: "Restorative movement patterns to unlock joint range of motion." },
        { id: "04", title: "Apex Combat", subtitle: "Striking & Conditioning", trainer: "Alex Sterling", image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=1000&auto=format&fit=crop", intensity: 10, duration: "45 MIN", focus: "Agility / Power", description: "Technical striking drills combined with explosive conditioning." }
      ]
    }
  },
  {
    id: 'team',
    type: 'Team',
    visible: true,
    content: {
      title: 'Elite Operatives',
      members: [
        { 
          id: "01", 
          name: "Sarah Connor", 
          role: "Lead Performance Director", 
          code: "OP_ALPHA_01", 
          image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800&auto=format&fit=crop", 
          specialties: ["Biomechanics", "Hypertrophy"], 
          stats: { exp: "12 YRS", rating: "99.9" },
          socials: [{ platform: 'instagram', url: '#' }, { platform: 'twitter', url: '#' }]
        },
        { 
          id: "02", 
          name: "Marcus Rivera", 
          role: "Strength & Conditioning", 
          code: "OP_BRAVO_04", 
          image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800&auto=format&fit=crop", 
          specialties: ["Powerlifting", "Mobility"], 
          stats: { exp: "08 YRS", rating: "98.5" },
          socials: [{ platform: 'instagram', url: '#' }, { platform: 'linkedin', url: '#' }]
        },
        { 
          id: "03", 
          name: "Elena Vance", 
          role: "Metabolic Specialist", 
          code: "OP_CHARLIE_09", 
          image: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?q=80&w=800&auto=format&fit=crop", 
          specialties: ["HIIT", "Nutrition"], 
          stats: { exp: "06 YRS", rating: "97.2" },
          socials: [{ platform: 'instagram', url: '#' }]
        },
        { 
          id: "04", 
          name: "Jax Sterling", 
          role: "Combat Instructor", 
          code: "OP_DELTA_12", 
          image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop", 
          specialties: ["Boxing", "Agility"], 
          stats: { exp: "10 YRS", rating: "99.1" },
          socials: [{ platform: 'instagram', url: '#' }, { platform: 'facebook', url: '#' }]
        }
      ]
    }
  },
  {
    id: 'shop',
    type: 'Shop',
    visible: true,
    content: {
      title: 'Performance Protocols',
      products: [
        { id: 1, name: "Kinetic Isolate", price: "$59.00", image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=800&auto=format&fit=crop", tag: "HYPERTROPHY", serial: "WHEY-ISO-001", specs: [{ label: "Purity", value: "98%" }, { label: "Absorption", value: "Fast" }] },
        { id: 2, name: "Ignite Pre-V2", price: "$45.00", image: "https://images.unsplash.com/photo-1623819875189-53e7d6928e08?q=80&w=800&auto=format&fit=crop", tag: "STIMULANT", serial: "IGN-PRE-X99", specs: [{ label: "Caffeine", value: "350mg" }, { label: "Beta-Ala", value: "3.2g" }] },
        { id: 3, name: "Neuro Focus", price: "$39.00", image: "https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=800&auto=format&fit=crop", tag: "NOOTROPIC", serial: "NEURO-XT-05", specs: [{ label: "Clarity", value: "High" }, { label: "Crash", value: "None" }] }
      ]
    }
  },
  {
    id: 'pricing',
    type: 'Pricing',
    visible: true,
    content: {
      title: 'Install Protocol',
      tiers: [
        { id: "tier1", name: "Initiate", code: "MOD_CORE_01", priceMonth: 49, priceYear: 490, description: "Essential systems access.", highlight: false, features: ["Gym Floor Access", "Standard Locker", "App Basic Access", "Open Gym 24/7"] },
        { id: "tier2", name: "Cybernetic", code: "MOD_ELITE_X", priceMonth: 89, priceYear: 890, description: "Advanced performance suite.", highlight: true, features: ["Unlimited Classes", "Bio-Metric Scanning", "Infrared Sauna", "Nutrient Timing", "Towel Service"] },
        { id: "tier3", name: "Titan", code: "MOD_OMEGA_Z", priceMonth: 149, priceYear: 1490, description: "Maximum output optimization.", highlight: false, features: ["Private Locker", "2x Personal Training", "Laundry Service", "Priority Booking", "Shop Discount 15%"] }
      ]
    }
  },
  {
    id: 'gallery',
    type: 'Gallery',
    visible: true,
    content: {
      title: 'Mission Log',
      images: [
        { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop", title: "Sector 01", meta: "Cardio_Wing" },
        { src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop", title: "Sector 02", meta: "Free_Weights" },
        { src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1200&auto=format&fit=crop", title: "Sector 03", meta: "Cross_Train" },
        { src: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=1200&auto=format&fit=crop", title: "Sector 04", meta: "Combat_Zone" },
        { src: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=1200&auto=format&fit=crop", title: "Sector 05", meta: "Power_Rack" },
        { src: "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=1200&auto=format&fit=crop", title: "Sector 06", meta: "Recovery" }
      ]
    }
  },
  {
    id: 'location',
    type: 'Location',
    visible: true,
    content: {
      title: 'Base of Operations',
      address: 'Porto, Portugal',
      coords: '41.1579° N, 8.6291° W',
      schedule: [
        { day: "Monday", hours: "05:00 - 23:00", status: "Open" },
        { day: "Tuesday", hours: "05:00 - 23:00", status: "Open" },
        { day: "Wednesday", hours: "05:00 - 23:00", status: "Open" },
        { day: "Thursday", hours: "05:00 - 23:00", status: "Open" },
        { day: "Friday", hours: "05:00 - 22:00", status: "Open" },
        { day: "Saturday", hours: "08:00 - 20:00", status: "Limited" },
        { day: "Sunday", hours: "08:00 - 20:00", status: "Limited" }
      ]
    }
  },
  {
    id: 'reviews',
    type: 'Reviews',
    visible: true,
    content: {
      title: 'Field Reports',
      items: [
        { id: "USER_01", name: "James Carter", role: "Pro Athlete", content: "Kinetic isn't just a gym, it's a sanctuary for growth.", rating: "99.8%", avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200&auto=format&fit=crop" },
        { id: "USER_02", name: "Maria Rodriguez", role: "Crossfit Coach", content: "The attention to detail here is insane.", rating: "100%", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop" },
        { id: "USER_03", name: "David Chen", role: "Member", content: "It's raw yet premium. The community keeps you accountable.", rating: "98.5%", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop" },
        { id: "USER_04", name: "Sarah Kline", role: "Triathlete", content: "The bio-metrics lab changed how I train.", rating: "99.2%", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop" },
        { id: "USER_05", name: "Marcus T.", role: "Bodybuilder", content: "Heavy iron, great lighting, and no nonsense.", rating: "97.9%", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop" }
      ]
    }
  },
  {
    id: 'contact',
    type: 'Contact',
    visible: true,
    content: {
      title: 'Start Your Legacy',
      email: 'info@kinetic.gym',
      phone: '+1 (555) 000-0000',
      address: 'Sector 7, Building C\n123 Muscle Ave, NY 10012',
      socials: [
        { platform: 'instagram', label: 'Instagram', url: '#' },
        { platform: 'twitter', label: 'Twitter / X', url: '#' },
        { platform: 'facebook', label: 'Facebook', url: '#' }
      ]
    }
  }
];

export type ViewState = 'site' | 'login' | 'dashboard';

interface SiteContextType {
  config: SiteConfig;
  submissions: FormSubmission[];
  view: ViewState;
  isAuthenticated: boolean;
  setView: (view: ViewState) => void;
  updateThemeColor: (color: string) => void;
  updateNavigation: (nav: NavigationConfig) => void;
  updateSection: (id: string, content: any) => void;
  reorderSections: (newOrder: Section[]) => void;
  toggleSectionVisibility: (id: string) => void;
  addSubmission: (submission: Omit<FormSubmission, 'id' | 'date'>) => void;
  deleteSubmission: (id: string) => void;
  login: (password: string) => boolean;
  logout: () => void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<SiteConfig>(() => {
    const saved = localStorage.getItem('kinetic_site_config');
    if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.navigation) parsed.navigation = DEFAULT_NAVIGATION;
        
        // Migration: Ensure Team has socials
        const teamSection = parsed.sections.find((s: Section) => s.id === 'team');
        if (teamSection && teamSection.content.members) {
           teamSection.content.members = teamSection.content.members.map((m: any) => ({
              ...m,
              socials: m.socials || [{ platform: 'instagram', url: '#' }]
           }));
        }

        // Migration: Ensure Contact has socials
        const contactSection = parsed.sections.find((s: Section) => s.id === 'contact');
        if (contactSection && !contactSection.content.socials) {
            contactSection.content.socials = [
              { platform: 'instagram', label: 'Instagram', url: '#' },
              { platform: 'twitter', label: 'Twitter / X', url: '#' },
              { platform: 'facebook', label: 'Facebook', url: '#' }
            ];
        }

        return parsed;
    }
    return { themeColor: '226 246 9', navigation: DEFAULT_NAVIGATION, sections: DEFAULT_SECTIONS };
  });

  const [submissions, setSubmissions] = useState<FormSubmission[]>(() => {
    const saved = localStorage.getItem('kinetic_submissions');
    return saved ? JSON.parse(saved) : [];
  });

  // Initialize View from LocalStorage to persist page refresh
  const [view, setViewState] = useState<ViewState>(() => {
    return (localStorage.getItem('kinetic_view') as ViewState) || 'site';
  });

  // Initialize Auth from LocalStorage
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('kinetic_auth') === 'true';
  });

  // Wrapper for setView to also sync with localStorage
  const setView = (newView: ViewState) => {
    setViewState(newView);
    localStorage.setItem('kinetic_view', newView);
  };

  useEffect(() => {
    localStorage.setItem('kinetic_site_config', JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    localStorage.setItem('kinetic_submissions', JSON.stringify(submissions));
  }, [submissions]);

  // Sync Auth state to storage
  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem('kinetic_auth', 'true');
    } else {
      localStorage.removeItem('kinetic_auth');
    }
  }, [isAuthenticated]);

  const updateThemeColor = (color: string) => {
    setConfig(prev => ({ ...prev, themeColor: color }));
  };

  const updateNavigation = (nav: NavigationConfig) => {
    setConfig(prev => ({ ...prev, navigation: nav }));
  };

  const updateSection = (id: string, content: any) => {
    setConfig(prev => ({
      ...prev,
      sections: prev.sections.map(s => s.id === id ? { ...s, content: { ...s.content, ...content } } : s)
    }));
  };

  const reorderSections = (newOrder: Section[]) => {
    setConfig(prev => ({ ...prev, sections: newOrder }));
  };

  const toggleSectionVisibility = (id: string) => {
    setConfig(prev => ({
      ...prev,
      sections: prev.sections.map(s => s.id === id ? { ...s, visible: !s.visible } : s)
    }));
  };

  const addSubmission = (sub: Omit<FormSubmission, 'id' | 'date'>) => {
    const newSubmission: FormSubmission = {
      ...sub,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString()
    };
    setSubmissions(prev => [newSubmission, ...prev]);
  };

  const deleteSubmission = (id: string) => {
    setSubmissions(prev => prev.filter(s => s.id !== id));
  };

  const login = (password: string) => {
    if (password === 'admin123') {
      setIsAuthenticated(true);
      setView('dashboard');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setView('site');
  };

  // Guard for Dashboard Access
  useEffect(() => {
     if (view === 'dashboard' && !isAuthenticated) {
         setView('login');
     }
  }, [view, isAuthenticated]);

  return (
    <SiteContext.Provider value={{
      config,
      submissions,
      view,
      isAuthenticated,
      setView,
      updateThemeColor,
      updateNavigation,
      updateSection,
      reorderSections,
      toggleSectionVisibility,
      addSubmission,
      deleteSubmission,
      login,
      logout
    }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) throw new Error('useSite must be used within a SiteProvider');
  return context;
};
