'use client';

import { motion } from 'framer-motion';
import { useTilt } from '../hooks/useTilt';
import { LocalImage } from './LocalImage';
import { imageGridPathBase } from '../constants/content';

const rotations = [
  'rotate-[-6deg]',
  'rotate-[3deg]',
  'rotate-[-2deg]',
  'rotate-[4deg]',
  'rotate-[-5deg]',
  'rotate-[2deg]',
];

export const Polaroid = ({ index, caption }) => {
  const tiltRef = useTilt({ scale: 1.03 });
  const pathBase = imageGridPathBase((index % 20) + 1);

  return (
    <motion.div
      ref={tiltRef}
      className={`relative max-w-[min(200px,calc(100vw-2.5rem))] p-2 pb-7 sm:pb-8 bg-white polaroid-shadow border border-navy/10 rounded-sm ${rotations[index % rotations.length]} hover:rotate-0 transition-all duration-300 z-10 hover:z-20`}
    >
      <div className="aspect-square w-[128px] sm:w-[148px] md:w-[160px] mx-auto overflow-hidden bg-rose-50 ring-1 ring-rose-100/80">
        <LocalImage
          pathBase={pathBase}
          alt={caption}
          className="block h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <p className="mt-2 px-1 text-center font-editorial italic text-sm sm:text-base text-navy leading-snug">
        {caption}
      </p>
    </motion.div>
  );
};
