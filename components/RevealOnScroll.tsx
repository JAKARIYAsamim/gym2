
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface Props {
  children?: React.ReactNode;
  className?: string;
  delay?: number;
}

export const RevealOnScroll = ({ children, className, delay = 0 }: Props) => {
  const ref = useRef(null);
  // Trigger when 10% of the element is visible
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 75, filter: 'blur(10px)' }}
      animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 75, filter: 'blur(10px)' }}
      transition={{ 
        duration: 1.2, 
        ease: [0.25, 1, 0.5, 1], // Smooth cinematic ease-out
        delay: delay 
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
