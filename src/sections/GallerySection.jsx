'use client';

import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
import { GalleryCard } from '../components/GalleryCard';
import { GALLERY_CAPTIONS } from '../constants/content';

export const GallerySection = () => {
  useGSAP(() => {
    gsap.from('.gallery-card', {
      scrollTrigger: {
        trigger: '.gallery-grid',
        start: 'top 80%',
      },
      opacity: 0,
      y: 100,
      stagger: 0.1,
      duration: 1,
      ease: 'power3.out',
    });
  });

  return (
    <section className="relative min-h-0 py-12 sm:py-16 md:py-20 px-4 md:px-8 snap-start bg-white/35 backdrop-blur-md overflow-hidden border-b border-rose/20">
      <div className="absolute inset-0 opacity-[0.03] mix-blend-multiply pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/notebook.png')]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <span className="editorial-label block text-center mb-4">A Visual Journal</span>
        <h2 className="font-editorial italic text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-navy text-center mb-12 sm:mb-16 md:mb-20 tracking-tight">
          Captured Memories
        </h2>

        <div className="gallery-grid columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 sm:gap-5">
          {GALLERY_CAPTIONS.map((caption, index) => (
            <GalleryCard key={index} index={index} caption={caption} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes float-petal {
          0% { transform: translateY(0) rotate(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
    </section>
  );
};
