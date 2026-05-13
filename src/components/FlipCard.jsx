'use client';

import { motion } from 'framer-motion';

export const FlipCard = ({ value, label }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-20 h-24 md:w-28 md:h-32 bg-navy rounded-xl shadow-2xl perspective-1000 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-4xl md:text-5xl font-bold text-gold font-mono border-b border-white/10 bg-gradient-to-b from-navy to-[#1a1a4a]">
          <motion.span
            key={value}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            {value.toString().padStart(2, '0')}
          </motion.span>
        </div>
        <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-black/30 z-20" />
      </div>
      <span className="mt-2 text-xs md:text-sm font-medium text-gold/80 tracking-widest uppercase font-playfair">
        {label}
      </span>
    </div>
  );
};
