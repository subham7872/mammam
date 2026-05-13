'use client';

import { useState, useEffect } from 'react';
import { SPECIAL_DATE } from '../constants/content';
import { FlipCard } from '../components/FlipCard';

export const CounterSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = now - new Date(SPECIAL_DATE).getTime();

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[min(88dvh,44rem)] w-full flex flex-col items-center justify-center snap-start bg-white/35 backdrop-blur-md overflow-hidden border-b border-rose/20 px-4 py-12 sm:py-14">
      <div className="absolute inset-0 opacity-5 mix-blend-multiply pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/notebook.png')]" />

      <div className="z-10 text-center px-4">
        <span className="editorial-label block mb-6">Our Shared Eternity</span>
        <h2 className="font-editorial italic text-4xl md:text-7xl text-navy mb-12 tracking-tight">
          Every second with you counts
        </h2>

        <div className="relative flex flex-wrap gap-3 sm:gap-6 md:gap-8 justify-center items-center max-w-full">
          <FlipCard value={timeLeft.days} label="Days" />
          <FlipCard value={timeLeft.hours} label="Hours" />
          <FlipCard value={timeLeft.minutes} label="Minutes" />
          <FlipCard value={timeLeft.seconds} label="Seconds" />
        </div>

        <p className="mt-16 text-crimson font-playfair text-xl italic opacity-70">
          ...where every moment is a treasured page in our book.
        </p>
      </div>

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; }
        }
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};
