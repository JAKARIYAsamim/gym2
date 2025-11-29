import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, AlertCircle, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export const AdminLogin = () => {
  const { login, setView } = useSite();
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    // Simulate network delay
    setTimeout(() => {
      const success = login(password);
      if (!success) {
        setError(true);
        setLoading(false);
      } else {
        // Redirect handled by context/login
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background FX */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute inset-0 bg-radial-gradient from-brand/5 to-transparent opacity-50 pointer-events-none" />

      <button 
        onClick={() => setView('site')}
        className="absolute top-8 right-8 text-white/50 hover:text-white flex items-center gap-2 font-mono text-xs uppercase"
      >
        <X size={16} /> Cancel Override
      </button>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-neutral-900/50 backdrop-blur-xl border border-white/10 p-10 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand to-transparent" />
        
        <div className="flex flex-col items-center mb-8">
           <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/10">
              <Lock size={24} className="text-brand" />
           </div>
           <h2 className="font-display text-3xl font-bold uppercase text-white">System Access</h2>
           <p className="text-white/40 font-mono text-xs uppercase tracking-widest mt-2">Restricted Area // Level 5 Auth</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
           <div className="space-y-2">
              <label className="text-[10px] font-mono uppercase text-brand tracking-widest">Access Key</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="ENTER ADMIN KEY"
                className="w-full bg-black/50 border border-white/10 p-4 text-center text-white tracking-[0.5em] focus:border-brand outline-none transition-colors font-mono"
                autoFocus
              />
           </div>

           {error && (
             <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-red-500 justify-center text-xs font-bold uppercase bg-red-500/10 p-3 border border-red-500/20">
                <AlertCircle size={14} /> Access Denied
             </motion.div>
           )}

           <button 
             type="submit" 
             disabled={loading}
             className="w-full bg-brand text-black font-bold uppercase py-4 hover:bg-white transition-colors relative overflow-hidden group"
           >
              <span className="relative z-10 flex items-center justify-center gap-2">
                 {loading ? 'Authenticating...' : 'Initialize'} {!loading && <ArrowRight size={16} />}
              </span>
              <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 z-0" />
           </button>
        </form>

        <div className="mt-8 text-center">
           <p className="text-[10px] text-white/20 font-mono uppercase">Hint: admin123</p>
        </div>
      </motion.div>
    </div>
  );
};