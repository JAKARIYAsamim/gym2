
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Mail, Phone, Instagram, Twitter, Facebook, Linkedin, Globe, Send, Lock, Youtube } from 'lucide-react';
import { useSite } from '../context/SiteContext';

// Helper to map string names to Icons
const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
        case 'instagram': return Instagram;
        case 'twitter': return Twitter;
        case 'x': return Twitter;
        case 'facebook': return Facebook;
        case 'linkedin': return Linkedin;
        case 'youtube': return Youtube;
        default: return Globe;
    }
};

interface SocialLinkItem {
  platform: string;
  label: string;
  url: string;
}

const SocialLink = ({ item }: { item: SocialLinkItem }) => {
  const Icon = getSocialIcon(item.platform);
  
  return (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="group relative flex items-center justify-between p-6 md:p-8 border-t border-white/10 hover:bg-white/5 transition-colors cursor-none overflow-hidden">
      <div className="absolute inset-0 bg-brand transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] z-0" />
      <div className="flex items-center gap-4 relative z-10">
        <div className="p-2 bg-white/5 rounded-full group-hover:bg-black group-hover:text-white transition-colors duration-300">
            <Icon size={20} />
        </div>
        <span className="font-display text-2xl md:text-4xl uppercase italic font-bold text-white group-hover:text-black transition-colors">{item.label}</span>
      </div>
      <ArrowUpRight className="relative z-10 text-white/20 group-hover:text-black group-hover:rotate-45 transition-all duration-300 w-8 h-8" />
    </a>
  );
};

export const Contact = ({ data }: { data: any }) => {
  const { addSubmission, setView } = useSite();
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      addSubmission({ type: 'contact', data: formState });
      setStatus('success');
      setFormState({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <footer id="contact" className="bg-black pt-32 pb-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 mb-32">
           <div className="lg:w-2/3">
              <h2 className="font-display text-6xl md:text-9xl font-bold uppercase leading-[0.85] mb-12">{data.title}</h2>
              
              <form onSubmit={handleSubmit} className="max-w-2xl space-y-8">
                 <div className="group relative">
                    <label className="text-[10px] font-mono text-brand uppercase tracking-widest mb-2 block opacity-50 group-focus-within:opacity-100 transition-opacity">// Agent_Name</label>
                    <input required type="text" name="name" value={formState.name} onChange={handleChange} placeholder="ENTER FULL NAME" className="w-full bg-transparent border-b border-white/20 py-4 text-xl md:text-2xl font-mono uppercase text-white placeholder-white/20 focus:outline-none focus:border-brand transition-all" />
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="group relative">
                        <label className="text-[10px] font-mono text-brand uppercase tracking-widest mb-2 block opacity-50 group-focus-within:opacity-100 transition-opacity">// Comm_Channel</label>
                        <input required type="email" name="email" value={formState.email} onChange={handleChange} placeholder="ENTER EMAIL ADDRESS" className="w-full bg-transparent border-b border-white/20 py-4 text-xl md:text-2xl font-mono uppercase text-white placeholder-white/20 focus:outline-none focus:border-brand transition-all" />
                    </div>
                    <div className="group relative">
                        <label className="text-[10px] font-mono text-brand uppercase tracking-widest mb-2 block opacity-50 group-focus-within:opacity-100 transition-opacity">// Secure_Line</label>
                        <input type="tel" name="phone" value={formState.phone} onChange={handleChange} placeholder="ENTER PHONE NUMBER" className="w-full bg-transparent border-b border-white/20 py-4 text-xl md:text-2xl font-mono uppercase text-white placeholder-white/20 focus:outline-none focus:border-brand transition-all" />
                    </div>
                 </div>
                 <div className="group relative">
                    <label className="text-[10px] font-mono text-brand uppercase tracking-widest mb-2 block opacity-50 group-focus-within:opacity-100 transition-opacity">// Mission_Brief</label>
                    <textarea required name="message" value={formState.message} onChange={handleChange} placeholder="ENTER MESSAGE PROTOCOL..." rows={3} className="w-full bg-transparent border-b border-white/20 py-4 text-xl md:text-2xl font-mono uppercase text-white placeholder-white/20 focus:outline-none focus:border-brand transition-all resize-none" />
                 </div>

                 <button type="submit" disabled={status !== 'idle'} className="group relative px-8 py-4 bg-white/5 border border-white/20 hover:bg-brand hover:border-brand hover:text-black transition-all duration-300 w-full md:w-auto mt-8 overflow-hidden">
                    <span className="relative z-10 flex items-center justify-center gap-2 font-display font-bold text-xl uppercase tracking-wider">
                       {status === 'idle' ? 'Transmit Data' : status === 'sending' ? 'Transmitting...' : 'Transmission Sent'} <Send size={20} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-brand transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0" />
                 </button>
              </form>
           </div>

           <div className="lg:w-1/3 flex flex-col justify-end">
              <motion.div whileHover={{ scale: 1.02 }} className="p-8 border border-white/10 bg-neutral-900/50 backdrop-blur-sm relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-4 opacity-20"><MapPin size={48} /></div>
                 <div className="absolute top-8 right-8 w-3 h-3 bg-brand rounded-full z-20"><div className="absolute inset-0 bg-brand rounded-full animate-ping opacity-75" /></div>
                 <h4 className="font-mono text-xs text-brand uppercase tracking-widest mb-6 border-b border-brand/20 pb-2 inline-block">Base of Operations</h4>
                 <p className="text-3xl font-display uppercase font-bold text-white mb-2">Iron District</p>
                 <p className="text-white/60 mb-8 font-mono text-sm whitespace-pre-line">{data.address}</p>
                 <div className="space-y-4">
                    <a href={`mailto:${data.email}`} className="flex items-center gap-3 text-white/60 hover:text-white transition-colors group/link"><div className="p-2 bg-white/5 rounded-full group-hover/link:bg-brand group-hover/link:text-black transition-colors"><Mail size={16} /></div><span className="font-mono text-sm">{data.email}</span></a>
                    <a href={`tel:${data.phone}`} className="flex items-center gap-3 text-white/60 hover:text-white transition-colors group/link"><div className="p-2 bg-white/5 rounded-full group-hover/link:bg-brand group-hover/link:text-black transition-colors"><Phone size={16} /></div><span className="font-mono text-sm">{data.phone}</span></a>
                 </div>
                 <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-brand/50 rounded-br-lg" />
              </motion.div>
           </div>
        </div>

        <div className="border-t border-white/10">
           {data.socials && data.socials.map((social: SocialLinkItem, i: number) => (
             <SocialLink key={i} item={social} />
           ))}
           <div className="border-t border-white/10" />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end mt-32 pt-8 text-white/30 relative">
           <div className="absolute bottom-0 left-0 right-0 flex justify-center pointer-events-none opacity-10">
               <h1 className="font-display font-black text-[18vw] leading-none whitespace-nowrap bg-gradient-to-b from-white to-transparent bg-clip-text text-transparent">KINETIC</h1>
           </div>
           <div className="relative z-10 w-full flex justify-between items-end pb-4">
               <span className="text-xs font-mono uppercase tracking-widest">© 2024 Kinetic Gym</span>
               <div className="flex gap-8 text-xs font-mono uppercase tracking-widest items-center">
                  <a href="#" className="hover:text-brand transition-colors">Privacy</a>
                  <a href="#" className="hover:text-brand transition-colors">Terms</a>
                  <button onClick={() => setView('login')} className="flex items-center gap-1 hover:text-brand transition-colors">
                     <Lock size={10} /> Admin
                  </button>
               </div>
           </div>
        </div>
      </div>
    </footer>
  );
};
