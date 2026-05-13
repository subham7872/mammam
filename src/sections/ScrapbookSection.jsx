'use client';

import { useState, useEffect } from 'react';
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
import { Polaroid } from '../components/Polaroid';
import { SCRAPBOOK_CAPTIONS } from '../constants/content';

export const ScrapbookSection = () => {
  const [decorations, setDecorations] = useState([]);

  useEffect(() => {
    setDecorations(
      Array.from({ length: 20 }, (_, i) => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        rotate: Math.random() * 360,
        fontSize: Math.random() * 20 + 10,
        emoji: i % 2 === 0 ? '✨' : '💖',
      })),
    );
  }, []);

  useGSAP(() => {
    gsap.from('.polaroid-item', {
      scrollTrigger: {
        trigger: '.scrapbook-container',
        start: 'top 75%',
      },
      y: 36,
      scale: 0.96,
      stagger: 0.12,
      duration: 0.9,
      ease: 'power3.out',
    });
  });

  return (
    <section className="relative min-h-0 py-12 sm:py-16 md:py-20 px-4 sm:px-6 snap-start bg-white/35 backdrop-blur-md overflow-hidden border-b border-rose/20">
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/notebook.png')]" />

      <div className="max-w-5xl mx-auto scrapbook-container relative z-10">
        <div className="text-center mb-10 sm:mb-14 md:mb-16">
          <span className="editorial-label">A Collected Anthology</span>
          <h2 className="font-editorial italic text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-navy mt-3 tracking-tight">
            Our World
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-12">
          {SCRAPBOOK_CAPTIONS.map((caption, i) => (
            <div key={i} className="polaroid-item">
              <Polaroid index={i} caption={caption} />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        {decorations.map((d, i) => (
          <div
            key={i}
            className="absolute text-rose-300 opacity-20"
            style={{
              top: `${d.top}%`,
              left: `${d.left}%`,
              transform: `rotate(${d.rotate}deg)`,
              fontSize: `${d.fontSize}px`,
            }}
          >
            {d.emoji}
          </div>
        ))}
      </div>

    </section>
  );
};
