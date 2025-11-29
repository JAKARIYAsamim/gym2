import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { useSite } from '../context/SiteContext';

interface PurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'order' | 'membership';
  item: any;
}

export const PurchaseModal: React.FC<PurchaseModalProps> = ({ isOpen, onClose, type, item }) => {
  const { addSubmission } = useSite();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
    quantity: 1
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
    // Simulate API call
    setTimeout(() => {
      addSubmission({
        type: type,
        data: {
          item: item.name || item.title,
          price: item.price || item.priceMonth,
          ...formData
        }
      });
      setStep(3);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative bg-neutral-900 border border-white/10 w-full max-w-md p-8 overflow-hidden rounded-sm"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-white/50 hover:text-white">
          <X size={24} />
        </button>

        {step === 1 && (
          <form onSubmit={handleSubmit}>
            <h2 className="font-display text-3xl font-bold uppercase mb-2">
              {type === 'membership' ? 'Initiate Protocol' : 'Secure Supply'}
            </h2>
            <p className="text-white/50 font-mono text-xs mb-6 uppercase">
              Selected: {item.name || item.title}
            </p>

            <div className="space-y-4">
               <div>
                  <label className="block text-[10px] font-mono uppercase text-brand mb-1">Identity</label>
                  <input required type="text" placeholder="FULL NAME" className="w-full bg-black/50 border border-white/10 p-3 text-white focus:border-brand outline-none" 
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
               </div>
               <div>
                  <label className="block text-[10px] font-mono uppercase text-brand mb-1">Contact Email</label>
                  <input required type="email" placeholder="EMAIL ADDRESS" className="w-full bg-black/50 border border-white/10 p-3 text-white focus:border-brand outline-none" 
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
               </div>
               
               {type === 'order' && (
                 <>
                   <div className="flex gap-4">
                     <div className="flex-1">
                        <label className="block text-[10px] font-mono uppercase text-brand mb-1">Coordinates</label>
                        <input required type="text" placeholder="SHIPPING ADDRESS" className="w-full bg-black/50 border border-white/10 p-3 text-white focus:border-brand outline-none" 
                          onChange={e => setFormData({...formData, address: e.target.value})}
                        />
                     </div>
                     <div className="w-24">
                        <label className="block text-[10px] font-mono uppercase text-brand mb-1">Qty</label>
                        <input required type="number" min="1" max="99" value={formData.quantity} className="w-full bg-black/50 border border-white/10 p-3 text-white focus:border-brand outline-none text-center" 
                          onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})}
                        />
                     </div>
                   </div>
                 </>
               )}

               <div>
                  <label className="block text-[10px] font-mono uppercase text-brand mb-1">Phone Number</label>
                  <input required type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-black/50 border border-white/10 p-3 text-white focus:border-brand outline-none" 
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
               </div>
            </div>

            <button type="submit" className="w-full mt-8 bg-brand text-black font-bold uppercase py-4 hover:bg-white transition-colors">
               Confirm Transaction
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="flex flex-col items-center justify-center py-12">
             <div className="w-12 h-12 border-4 border-brand border-t-transparent rounded-full animate-spin mb-4" />
             <p className="font-mono text-xs uppercase animate-pulse">Processing Block...</p>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
             <div className="w-16 h-16 bg-brand rounded-full flex items-center justify-center mb-6">
                <Check size={32} className="text-black" />
             </div>
             <h3 className="font-display text-2xl font-bold uppercase mb-2">Success</h3>
             <p className="text-white/50 mb-8">Transaction verified. Welcome to the elite.</p>
             <button onClick={onClose} className="border border-white/20 px-8 py-3 hover:bg-white hover:text-black transition-colors uppercase font-bold text-xs">
                Close Terminal
             </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};