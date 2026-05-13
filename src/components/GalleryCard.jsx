'use client';

import { motion } from 'framer-motion';
import { useTilt } from '../hooks/useTilt';
import { LocalImage } from './LocalImage';
import { imageGridPathBase } from '../constants/content';

export const GalleryCard = ({ index, caption }) => {
  const tiltRef = useTilt();
  const pathBase = imageGridPathBase(index + 1);

  return (
    <motion.div
      ref={tiltRef}
      whileHover={{ scale: 1.05, rotate: 0 }}
      initial={{ rotate: index % 2 === 0 ? -2 : 2 }}
      className="gallery-card bg-white p-2 sm:p-3 pb-6 sm:pb-8 shadow-xl border border-navy/5 break-inside-avoid mb-4 sm:mb-6 transition-all duration-300 max-w-[100vw] sm:max-w-none"
    >
      <div className="relative overflow-hidden aspect-square md:aspect-[3/4]">
        <LocalImage
          pathBase={pathBase}
          alt={caption}
          className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
          loading="lazy"
        />
      </div>
      <div className="mt-4 px-2">
        <p className="font-editorial text-navy text-base sm:text-lg italic text-center px-1">{caption}</p>
      </div>
    </motion.div>
  );
};
