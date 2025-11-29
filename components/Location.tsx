import React from 'react';
import { MapPin, Clock, Navigation, Globe } from 'lucide-react';
import { ScheduleItem } from '../types';

export const Location = ({ data }: { data: any }) => {
  return (
    <section id="location" className="py-32 bg-black relative overflow-hidden border-t border-white/10">
       <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />

       <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16">
             <div className="lg:w-3/5 relative min-h-[500px] bg-neutral-900 border border-white/10 group overflow-hidden cursor-none">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-40 grayscale group-hover:opacity-60 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                   <div className="relative">
                      <div className="w-4 h-4 bg-brand rounded-full animate-pulse relative z-10 shadow-[0_0_20px_#E2F609]" />
                      <div className="absolute inset-0 -m-4 border border-brand/50 rounded-full animate-ping opacity-50" />
                      <div className="absolute inset-0 -m-12 border border-white/10 rounded-full" />
                      <div className="absolute inset-0 -m-24 border border-dashed border-white/10 rounded-full animate-[spin_10s_linear_infinite]" />
                   </div>
                </div>

                <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row justify-between items-end gap-6">
                   <div>
                      <div className="font-mono text-xs text-brand uppercase tracking-widest mb-1">Target Coordinates</div>
                      <div className="font-display text-3xl text-white font-bold">{data.coords}</div>
                      <div className="flex items-center gap-2 text-white/50 text-sm mt-2"><MapPin size={16} /> {data.address}</div>
                   </div>
                   <button className="bg-white text-black px-6 py-3 font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-brand transition-colors"><Navigation size={18} /> Get Directions</button>
                </div>
                <div className="absolute top-4 left-4 w-4 h-4 border-l border-t border-white/30" />
                <div className="absolute top-4 right-4 w-4 h-4 border-r border-t border-white/30" />
                <div className="absolute bottom-4 left-4 w-4 h-4 border-l border-b border-white/30" />
                <div className="absolute bottom-4 right-4 w-4 h-4 border-r border-b border-white/30" />
             </div>

             <div className="lg:w-2/5 flex flex-col justify-center">
                <div className="mb-12">
                   <div className="flex items-center gap-2 mb-4 text-brand">
                      <Globe size={16} className="animate-spin-slow" />
                      <span className="font-mono text-xs uppercase tracking-[0.3em]">Global HQ</span>
                   </div>
                   <h2 className="font-display text-5xl md:text-6xl font-bold uppercase leading-[0.9] mb-6">
                      {data.title}
                   </h2>
                </div>

                <div className="border border-white/10 bg-neutral-900/50 p-6 relative overflow-hidden">
                   <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
                      <span className="font-mono text-xs uppercase tracking-widest text-white/50">Operational Hours</span>
                      <Clock size={16} className="text-brand" />
                   </div>
                   <div className="space-y-4">
                      {data.schedule.map((item: ScheduleItem, i: number) => (
                         <div key={i} className="flex justify-between items-center font-mono text-sm group cursor-default">
                            <span className="text-white/80 group-hover:text-brand transition-colors">{item.day}</span>
                            <div className="flex items-center gap-4">
                               <span className="text-white/40">{item.hours}</span>
                               <span className={`w-2 h-2 rounded-full ${item.status === 'Open' ? 'bg-brand shadow-[0_0_5px_#E2F609]' : 'bg-orange-500'}`} />
                            </div>
                         </div>
                      ))}
                   </div>
                   <div className="absolute top-0 left-0 w-full h-[2px] bg-brand/20 shadow-[0_0_10px_rgba(226,246,9,0.2)] animate-[scan_4s_linear_infinite]" style={{ animation: "scan 4s linear infinite" }} />
                   <style>{`@keyframes scan { 0% { top: 0%; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { top: 100%; opacity: 0; } }`}</style>
                </div>
             </div>
          </div>
       </div>
    </section>
  );
};
