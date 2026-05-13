'use client';

import { useRef } from 'react';
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
import { LETTER_TEXT, IMAGE_COUPLE_STEM } from '../constants/content';
import { LocalImage } from '../components/LocalImage';
function LetterBody() {
  return LETTER_TEXT.trim()
    .split(/\n\s*\n/)
    .map((block, bi) => {
      const words = block.split(/\s+/).filter(Boolean);
      return (
        <p key={bi} className="mb-6 last:mb-0 leading-relaxed">
          {words.map((word, wi) => (
            <span key={`${bi}-${wi}`} className="letter-word">
              {word}
            </span>
          ))}
        </p>
      );
    });
}

export const LoveLetterSection = () => {
  const letterRef = useRef(null);

  useGSAP(() => {
    const root = letterRef.current;
    if (!root) return;
    const words = root.querySelectorAll('.letter-word');
    if (!words.length) return;

    gsap.from(words, {
      scrollTrigger: {
        trigger: '.letter-section',
        start: 'top 60%',
      },
      opacity: 0,
      y: 10,
      stagger: 0.04,
      duration: 0.35,
      ease: 'power1.out',
    });

    gsap.from('.wax-seal', {
      scrollTrigger: {
        trigger: '.letter-section',
        start: 'bottom 90%',
      },
      scale: 3,
      opacity: 0,
      rotation: -45,
      duration: 1,
      ease: 'back.out(1.7)',
    });
  });

  return (
    <section className="relative min-h-0 py-12 sm:py-16 md:py-20 px-4 sm:px-6 snap-start bg-ivory/75 backdrop-blur-[1px] letter-section overflow-hidden border-b border-rose/20">
      <div className="absolute inset-0 z-0">
        <LocalImage
          pathBase={`/images/${IMAGE_COUPLE_STEM}`}
          alt=""
          className="w-full h-full object-cover opacity-[0.06] grayscale"
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 py-8 sm:py-10">
        <div className="text-center mb-10 sm:mb-16">
          <span className="editorial-label">A Private Correspondence</span>
          <h2 className="font-editorial italic text-4xl sm:text-5xl md:text-7xl text-navy mt-4">
            Love Letter
          </h2>
        </div>

        <div className="bg-white/95 p-6 sm:p-10 md:p-16 editorial-shadow border border-blush relative overflow-hidden shadow-lg shadow-rose/10">
          <div className="absolute top-0 left-0 w-2 h-full bg-crimson/5" />

          <div className="relative z-10">
            <div
              ref={letterRef}
              className="letter-content font-editorial italic text-lg sm:text-xl md:text-3xl lg:text-4xl text-navy leading-[1.65] text-left sm:text-justify max-w-full"
            >
              <LetterBody />
            </div>

            <div className="mt-12 sm:mt-16 flex flex-col items-end gap-4">
              <span className="font-playfair text-navy/60 italic text-lg sm:text-xl">
                Forever yours,
              </span>
              <div className="wax-seal relative w-20 h-20 sm:w-24 sm:h-24">
                <svg viewBox="0 0 100 100" className="w-full h-full text-crimson drop-shadow-xl">
                  <path
                    fill="currentColor"
                    d="M50 10 C20 10 10 30 10 50 C10 80 40 90 50 90 C60 90 90 80 90 50 C90 30 80 10 50 10"
                  />
                  <path
                    fill="#8B0000"
                    d="M50 20 C30 20 20 40 20 50 C20 70 40 80 50 80 C60 80 80 70 80 50 C80 40 70 20 50 20"
                  />
                  <text
                    x="50"
                    y="55"
                    fontSize="22"
                    fill="var(--color-gold)"
                    textAnchor="middle"
                    fontFamily="Serif"
                    fontWeight="bold"
                  >
                    S+A
                  </text>
                </svg>
              </div>
              <span className="font-editorial italic text-2xl sm:text-3xl text-crimson">Subham Paul</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
