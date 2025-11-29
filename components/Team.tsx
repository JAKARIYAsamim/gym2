
import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Linkedin, Facebook, Shield, Crosshair, Globe } from 'lucide-react';
import { Trainer, SocialProfile } from '../types';

const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
        case 'instagram': return Instagram;
        case 'twitter': return Twitter;
        case 'linkedin': return Linkedin;
        case 'facebook': return Facebook;
        default: return Globe;
    }
};

const TrainerCard: React.FC<{ member: Trainer; index: number }> = ({ member, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative h-[500px] bg-neutral-900 border border-white/10 overflow-hidden"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-brand/10 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <img 
          src={member.image} 
          alt={member.name}
          className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] opacity-20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
      </div>

      <div className="absolute top-0 left-0 p-4 z-20">
         <div className="flex items-center gap-2">
            <Shield size={14} className="text-brand" />
            <span className="font-mono text-[10px] text-white/50 uppercase tracking-widest">{member.code}</span>
         </div>
      </div>
      
      <div className="absolute top-0 right-0 p-4 z-20 translate-x-10 group-hover:translate-x-0 transition-transform duration-300">
         <div className="flex flex-col gap-2">
            {member.socials && member.socials.map((social: SocialProfile, i: number) => {
                const Icon = getSocialIcon(social.platform);
                return (
                    <a 
                      key={i} 
                      href={social.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 bg-black/50 backdrop-blur-md border border-white/10 text-white hover:text-brand hover:border-brand transition-colors"
                      title={social.platform}
                    >
                        <Icon size={16} />
                    </a>
                );
            })}
         </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 z-20 flex flex-col justify-end h-full">
         <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
            <div className="inline-block px-2 py-1 bg-brand text-black font-bold font-mono text-[10px] uppercase tracking-wider mb-2">
               {member.role}
            </div>
            <h3 className="font-display text-4xl font-bold uppercase italic text-white mb-4">
               {member.name}
            </h3>
            <div className="grid grid-cols-2 gap-4 border-t border-white/20 pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
               <div>
                  <span className="block text-[10px] font-mono text-white/40 uppercase mb-1">Specialties</span>
                  <div className="flex flex-wrap gap-1">
                     {member.specialties.map((spec, i) => (
                        <span key={i} className="text-xs text-brand font-bold uppercase">{spec}{i < member.specialties.length - 1 ? ',' : ''}</span>
                     ))}
                  </div>
               </div>
               <div className="flex justify-between items-end">
                  <div>
                      <span className="block text-[10px] font-mono text-white/40 uppercase mb-1">Field Exp</span>
                      <span className="text-sm font-mono text-white">{member.stats.exp}</span>
                  </div>
                  <div>
                      <span className="block text-[10px] font-mono text-white/40 uppercase mb-1">Rating</span>
                      <span className="text-sm font-mono text-brand">{member.stats.rating}</span>
                  </div>
               </div>
            </div>
         </div>
      </div>
      <div className="absolute inset-0 border-2 border-brand opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300" />
    </motion.div>
  );
};

export const Team = ({ data }: { data: any }) => {
  return (
    <section id="team" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute top-20 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
           <div className="max-w-2xl">
              <span className="font-mono text-brand text-xs uppercase tracking-[0.3em] mb-4 block">
                 // Personnel Database
              </span>
              <h2 className="font-display text-5xl md:text-7xl font-bold uppercase leading-[0.9]">
                 {data.title}
              </h2>
           </div>
           <div className="hidden md:flex items-center gap-4 text-white/40 font-mono text-xs uppercase tracking-widest">
              <Crosshair size={14} className="text-brand animate-pulse" />
              Live Roster Status: Active
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {data.members.map((member: Trainer, i: number) => (
              <TrainerCard key={member.id} member={member} index={i} />
           ))}
        </div>
        <div className="mt-16 flex items-center gap-4 opacity-30">
           <div className="flex-1 h-[1px] bg-white" />
           <div className="flex gap-1">
              {[...Array(3)].map((_, i) => (
                 <div key={i} className="w-2 h-2 bg-brand rounded-full" />
              ))}
           </div>
           <div className="flex-1 h-[1px] bg-white" />
        </div>
      </div>
    </section>
  );
};
