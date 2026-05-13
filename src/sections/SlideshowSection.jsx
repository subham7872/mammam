'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SLIDESHOW_QUOTES, slideshowBackgroundPathBase } from '../constants/content';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LocalImage } from '../components/LocalImage';

export const SlideshowSection = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDESHOW_QUOTES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % SLIDESHOW_QUOTES.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + SLIDESHOW_QUOTES.length) % SLIDESHOW_QUOTES.length);

  return (
    <section className="relative min-h-[min(85dvh,46rem)] w-full overflow-hidden snap-start bg-white/35 backdrop-blur-md p-3 sm:p-6 md:p-8 border-b border-rose/20">
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <LocalImage
              pathBase={slideshowBackgroundPathBase(index)}
              className="h-full w-full object-cover"
              alt=""
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ivory/90 via-ivory/25 to-ivory/60" />
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-rose-100/30" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 flex min-h-[min(85dvh,46rem)] flex-col justify-between p-4 sm:p-8 md:p-10">
        <div className="drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
          <span className="editorial-label">A Collection of Moments</span>
          <h2 className="font-editorial italic text-4xl md:text-6xl text-navy mt-4">
            Volume {index + 1}
          </h2>
        </div>

        <div className="max-w-3xl drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="font-editorial text-xl sm:text-3xl md:text-5xl text-navy italic leading-tight"
            >
              &quot;{SLIDESHOW_QUOTES[index]}&quot;
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-6 z-20 pointer-events-none">
        <button
          type="button"
          onClick={prev}
          className="p-4 bg-white/50 hover:bg-white text-navy rounded-full backdrop-blur-sm transition-all pointer-events-auto border border-navy/10"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          type="button"
          onClick={next}
          className="p-4 bg-white/50 hover:bg-white text-navy rounded-full backdrop-blur-sm transition-all pointer-events-auto border border-navy/10"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="absolute bottom-10 left-10 flex gap-4 z-20">
        {SLIDESHOW_QUOTES.map((_, i) => (
          <div
            key={i}
            className={`h-1 transition-all duration-500 ${i === index ? 'bg-crimson w-12' : 'bg-navy/20 w-4'}`}
          />
        ))}
      </div>

      <style>{`
        @keyframes float-slow {
          0% { transform: translate(0, 0) rotate(0); }
          50% { transform: translate(100px, 100px) rotate(180deg); }
          100% { transform: translate(0, 0) rotate(360deg); }
        }
        .preserve-3d { transform-style: preserve-3d; }
      `}</style>
    </section>
  );
};
