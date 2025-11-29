import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Star: React.FC<{ x: number; y: number; size: number; delay: number }> = ({ x, y, size, delay }) => (
  <motion.div
    initial={{ opacity: 0.2, scale: 0.8 }}
    animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
    transition={{ duration: 3, repeat: Infinity, delay: delay, ease: "easeInOut" }}
    className="absolute bg-white rounded-full"
    style={{
      left: `${x}%`,
      top: `${y}%`,
      width: size,
      height: size,
      boxShadow: `0 0 ${size * 2}px rgba(255, 255, 255, 0.8)`
    }}
  />
);

const ShootingStar: React.FC<{ id: number; onComplete: (id: number) => void }> = ({ id, onComplete }) => {
  const x = Math.random() * 100;
  const y = Math.random() * 50;
  const angle = 45; // fixed angle for consistency or randomize
  const duration = 1 + Math.random() * 1.5;
  const delay = Math.random() * 2;

  return (
    <motion.div
      initial={{ x: `${x}vw`, y: `${y}vh`, opacity: 0, scale: 1 }}
      animate={{ 
        x: [`${x}vw`, `${x - 20}vw`], 
        y: [`${y}vh`, `${y + 20}vh`],
        opacity: [0, 1, 0],
        scale: [1, 0.5]
      }}
      transition={{ duration: duration, delay: delay, ease: "easeOut" }}
      onAnimationComplete={() => onComplete(id)}
      className="absolute h-[2px] w-[100px] bg-gradient-to-l from-transparent via-brand to-transparent z-0 pointer-events-none"
      style={{
        transform: `rotate(${angle}deg)`,
        boxShadow: "0 0 20px rgba(226, 246, 9, 0.5)"
      }}
    />
  );
};

export const AnimatedBackground = () => {
  const [stars, setStars] = useState<Array<{x: number, y: number, size: number, delay: number}>>([]);
  const [shootingStars, setShootingStars] = useState<Array<{id: number}>>([]);
  const [nextId, setNextId] = useState(0);

  // Initialize static stars
  useEffect(() => {
    const newStars = [];
    for (let i = 0; i < 50; i++) {
      newStars.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 5
      });
    }
    setStars(newStars);
  }, []);

  // Manage shooting stars
  useEffect(() => {
    const interval = setInterval(() => {
        if (Math.random() > 0.6) { // 40% chance to spawn per tick
            setNextId(prev => {
                const newId = prev + 1;
                setShootingStars(current => [...current, { id: newId }]);
                return newId;
            });
        }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const removeShootingStar = (id: number) => {
    setShootingStars(current => current.filter(s => s.id !== id));
  };

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-background pointer-events-none">
       {/* Moving Gradients (Orbs) */}
       <motion.div 
         animate={{ 
            x: [0, 100, 0], 
            y: [0, -50, 0],
            scale: [1, 1.2, 1]
         }}
         transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
         className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand/10 rounded-full blur-[120px] mix-blend-screen opacity-50" 
       />
       <motion.div 
         animate={{ 
            x: [0, -100, 0], 
            y: [0, 50, 0],
            scale: [1, 1.5, 1]
         }}
         transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 2 }}
         className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[120px] mix-blend-screen opacity-50" 
       />

       {/* Twinkling Stars */}
       {stars.map((star, i) => (
         <Star key={i} {...star} />
       ))}

       {/* Shooting Stars */}
       {shootingStars.map(star => (
         <ShootingStar key={star.id} id={star.id} onComplete={removeShootingStar} />
       ))}

       {/* Noise Overlay */}
       <div className="absolute inset-0 bg-noise opacity-30"></div>

       {/* Grid */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
       <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
    </div>
  );
};