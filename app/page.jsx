'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { HeroSection } from '@/sections/HeroSection';
import { GallerySection } from '@/sections/GallerySection';
import { SlideshowSection } from '@/sections/SlideshowSection';
import { TimelineSection } from '@/sections/TimelineSection';
import { ScrapbookSection } from '@/sections/ScrapbookSection';
import { ProposalSection } from '@/sections/ProposalSection';
import { LoveLetterSection } from '@/sections/LoveLetterSection';
import { CounterSection } from '@/sections/CounterSection';
import { LoadingScreen } from '@/components/LoadingScreen';
import { useLenis } from '@/hooks/useLenis';

export default function Page() {
  const [loading, setLoading] = useState(true);
  useLenis();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative editorial-frame love-app-shell min-h-screen selection:bg-rose selection:text-white border-rose/20">
      <AnimatePresence>
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      <main className="relative z-10 selection:bg-rose selection:text-white">
        <HeroSection />
        <CounterSection />
        <GallerySection />
        <SlideshowSection />
        <TimelineSection />
        <ScrapbookSection />
        <LoveLetterSection />
        <ProposalSection />
      </main>
    </div>
  );
}
