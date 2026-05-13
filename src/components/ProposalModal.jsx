'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { LocalImage } from './LocalImage';
import { IMAGE_PROPOSAL_YES_STEM } from '../constants/content';

export const ProposalModal = ({ isOpen }) => {
  const [canClose, setCanClose] = useState(false);
  const [flowers, setFlowers] = useState([]);

  const celebrationPath = `/images/${IMAGE_PROPOSAL_YES_STEM}`;

  useEffect(() => {
    if (isOpen) {
      setFlowers(
        Array.from({ length: 6 }, () => ({
          top: Math.random() * 100,
          left: Math.random() * 100,
        })),
      );
      const timer = setTimeout(() => {
        setCanClose(true);
      }, 10000);
      return () => clearTimeout(timer);
    }
    setCanClose(false);
    return undefined;
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.88, y: 40 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: 'spring', damping: 22, stiffness: 180 }}
          className="relative w-full max-w-lg md:max-w-2xl overflow-hidden rounded-2xl md:rounded-3xl shadow-2xl ring-2 ring-white/25 min-h-[min(85vh,560px)] max-h-[90vh] flex flex-col"
        >
          {/* Full-bleed celebration photo (mammam9.jpeg, etc.) */}
          <div className="absolute inset-0">
            <LocalImage
              pathBase={celebrationPath}
              alt=""
              className="h-full w-full object-cover scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-rose-950/35" />
            <div className="absolute inset-0 bg-gradient-to-br from-rose-900/20 to-transparent" />
          </div>

          <div className="absolute inset-0 pointer-events-none">
            {flowers.map((pos, i) => (
              <motion.div
                key={i}
                className="absolute text-rose-200/50"
                style={{
                  top: `${pos.top}%`,
                  left: `${pos.left}%`,
                }}
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ delay: i * 0.15, duration: 1.6 }}
              >
                <Heart size={36} fill="currentColor" />
              </motion.div>
            ))}
          </div>

          <div className="relative z-10 mt-auto flex flex-col items-center text-center px-5 pb-8 pt-24 sm:pt-32 md:pt-40">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-editorial italic text-3xl sm:text-4xl md:text-5xl text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] mb-6 px-2"
            >
              Subham Paul 💕 Anushka Saha
            </motion.h2>

            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.45, type: 'spring', stiffness: 200, damping: 18 }}
              className="mx-auto mb-6 h-36 w-36 sm:h-44 sm:w-44 rounded-full border-4 border-white/90 shadow-xl overflow-hidden ring-4 ring-gold/30 shrink-0"
            >
              <LocalImage pathBase={celebrationPath} alt="Us" className="h-full w-full object-cover" />
            </motion.div>

            <motion.p
              className="max-w-md text-lg sm:text-xl md:text-2xl text-white/95 font-editorial italic leading-snug drop-shadow-md px-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.8 }}
            >
              &quot;You just made me the happiest person alive 🌸&quot;
            </motion.p>

            <div className="mt-6 flex justify-center gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -14, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: i * 0.35,
                    ease: 'easeOut',
                  }}
                  className="text-rose-200"
                >
                  <Heart fill="currentColor" size={22} />
                </motion.div>
              ))}
            </div>

            {canClose && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                type="button"
                onClick={() => window.location.reload()}
                className="mt-8 rounded-full border-2 border-white/80 bg-white/15 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
              >
                Enter our life
              </motion.button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
