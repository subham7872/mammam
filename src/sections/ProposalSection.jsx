'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ProposalModal } from '../components/ProposalModal';

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export const ProposalSection = () => {
  const [showModal, setShowModal] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [petals, setPetals] = useState([]);
  const noBtnRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    const w = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const h = typeof window !== 'undefined' ? window.innerHeight : 800;
    setPetals(
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        initialX: Math.random() * w,
        duration: Math.random() * 5 + 5,
        delay: i * 0.5,
        xDrift: Math.random() * 100 - 50,
      })),
    );
  }, []);

  const handlePointer = useCallback((clientX, clientY) => {
    const btn = noBtnRef.current;
    if (!btn) return;

    const btnRect = btn.getBoundingClientRect();
    const cx = btnRect.left + btnRect.width / 2;
    const cy = btnRect.top + btnRect.height / 2;
    const dist = Math.hypot(clientX - cx, clientY - cy);

    if (dist < 110) {
      const angle = Math.atan2(clientY - cy, clientX - cx);
      const push = 55;
      setNoPos((prev) => ({
        x: clamp(prev.x - Math.cos(angle) * push + (Math.random() - 0.5) * 24, -160, 160),
        y: clamp(prev.y - Math.sin(angle) * push + (Math.random() - 0.5) * 24, -120, 120),
      }));
    }
  }, []);

  const onMove = (e) => {
    handlePointer(e.clientX, e.clientY);
  };

  const onTouchMove = (e) => {
    if (!e.touches?.length) return;
    handlePointer(e.touches[0].clientX, e.touches[0].clientY);
  };

  const onYesClick = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF69B4', '#FFB6C1', '#8B0000', '#FFD700'],
    });

    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FF69B4', '#FFD700'],
      });
    }, 250);

    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FF69B4', '#FFD700'],
      });
    }, 400);

    setShowModal(true);
  };

  const vh = mounted ? window.innerHeight : 800;

  return (
    <section className="relative min-h-[min(90dvh,42rem)] w-full flex flex-col items-center justify-center snap-start bg-transparent overflow-hidden py-10 px-3 sm:px-4">
      <div className="absolute inset-0 opacity-[0.12] mix-blend-multiply pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/notebook.png')]" />

      <div
        onMouseMove={onMove}
        onTouchMove={onTouchMove}
        className="z-10 text-center w-full max-w-4xl mx-auto touch-manipulation"
      >
        <div className="bg-white/95 backdrop-blur-sm p-8 sm:p-12 md:p-16 border border-blush editorial-shadow relative z-10 overflow-visible shadow-lg shadow-rose/15 rounded-sm sm:rounded-md">
          <span className="editorial-label block mb-6 sm:mb-8">A Final Question</span>
          <h2 className="font-editorial italic text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-navy mb-8 sm:mb-12 leading-tight px-1">
            Will You Marry Me, Anushka?
          </h2>

          <div className="relative flex flex-col sm:flex-row flex-wrap items-center justify-center gap-5 sm:gap-8 min-h-[180px] sm:min-h-[170px] w-full py-3 overflow-visible">
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  '0 10px 20px rgba(139, 0, 0, 0.3)',
                  '0 10px 40px rgba(255, 105, 180, 0.6)',
                  '0 10px 20px rgba(139, 0, 0, 0.3)',
                ],
              }}
              transition={{
                boxShadow: {
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
              onClick={onYesClick}
              className="px-8 sm:px-12 py-4 sm:py-5 bg-crimson hover:bg-rose text-white rounded-full font-bold text-base sm:text-lg md:text-xl transition-colors duration-300 relative z-10 w-full max-w-[280px] sm:w-auto sm:max-w-none"
            >
              YES, FOREVER 💍
            </motion.button>

            <motion.button
              type="button"
              ref={noBtnRef}
              style={{
                transform: `translate(${noPos.x}px, ${noPos.y}px)`,
                transition: 'transform 0.18s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              }}
              className="px-8 sm:px-12 py-4 sm:py-5 bg-[#ececec] text-[#666] rounded-full font-bold text-base sm:text-lg md:text-xl border border-[#ccc] cursor-pointer relative z-20 touch-manipulation w-full max-w-[200px] sm:w-auto sm:max-w-none"
            >
              NO
            </motion.button>
          </div>
        </div>
      </div>

      <ProposalModal isOpen={showModal} />

      <div className="absolute inset-0 pointer-events-none">
        {mounted &&
          petals.map((p) => (
            <motion.div
              key={p.id}
              initial={{ y: -20, x: p.initialX }}
              animate={{
                y: vh + 20,
                x: `+=${p.xDrift}`,
                rotate: 360,
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: 'linear',
                delay: p.delay,
              }}
              className="text-rose opacity-40 text-2xl"
            >
              🌸
            </motion.div>
          ))}
      </div>
    </section>
  );
};
