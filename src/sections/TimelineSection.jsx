'use client';

import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
import { REASONS } from '../constants/content';
import * as Icons from 'lucide-react';

export const TimelineSection = () => {
  useGSAP(() => {
    gsap.utils.toArray('.timeline-item').forEach((item, i) => {
      gsap.from(item, {
        scrollTrigger: {
          trigger: item,
          start: 'top 80%',
        },
        opacity: 0,
        x: i % 2 === 0 ? -100 : 100,
        duration: 1,
        ease: 'power2.out',
      });
    });

    gsap.from('.timeline-line', {
      scrollTrigger: {
        trigger: '.timeline-container',
        start: 'top center',
        end: 'bottom center',
        scrub: true,
      },
      scaleY: 0,
      transformOrigin: 'top center',
    });
  });

  return (
    <section className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 snap-start bg-white/35 backdrop-blur-md overflow-hidden border-b border-rose/20">
      <div className="max-w-5xl mx-auto timeline-container relative">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <span className="editorial-label">A Testament of Affection</span>
          <h2 className="font-editorial italic text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-navy mt-3 tracking-tight">
            Why I Love You...
          </h2>
        </div>

        <div className="absolute left-1/2 top-48 bottom-0 w-[1px] bg-navy/10 -translate-x-1/2 hidden md:block" />
        <div className="timeline-line absolute left-1/2 top-48 bottom-0 w-[1px] bg-crimson shadow-[0_0_15px_rgba(139,0,0,0.2)] -translate-x-1/2 hidden md:block" />

        <div className="space-y-16 md:space-y-32">
          {REASONS.map((reason, index) => {
            const IconComponent = Icons[reason.icon] || Icons.Heart;
            return (
              <div
                key={index}
                className={`timeline-item flex flex-col md:flex-row items-center justify-center w-full ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="md:w-1/2 flex justify-center">
                  <div className="bg-white p-8 md:p-12 editorial-shadow border border-blush w-full max-w-md relative">
                    <div className="absolute top-0 left-0 w-1 h-full bg-crimson/10" />
                    <div className="flex items-center gap-6 mb-6">
                      <div className="p-3 bg-blush/20 rounded-full text-crimson">
                        <IconComponent size={24} />
                      </div>
                      <h3 className="font-editorial text-3xl text-navy italic">{reason.title}</h3>
                    </div>
                    <p className="text-navy/70 font-playfair text-lg leading-relaxed first-letter:text-4xl first-letter:font-editorial first-letter:float-left first-letter:mr-2 first-letter:text-crimson">
                      {reason.text}
                    </p>
                  </div>
                </div>

                <div className="w-4 h-4 rounded-full border-2 border-navy/10 bg-ivory relative z-20 flex items-center justify-center my-8 md:my-0 scale-150">
                  <div className="w-1.5 h-1.5 rounded-full bg-crimson animate-pulse" />
                </div>

                <div className="md:w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
