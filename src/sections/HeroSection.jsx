'use client';

import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { LocalImage } from '../components/LocalImage';
import { IMAGE_COUPLE_STEM } from '../constants/content';

export const HeroSection = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000,
    );
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);

    const petals = [];
    const petalGeometry = new THREE.SphereGeometry(0.2, 32, 32);
    const petalMaterial = new THREE.MeshBasicMaterial({
      color: 0xff69b4,
      transparent: true,
      opacity: 0.6,
    });

    for (let i = 0; i < 100; i++) {
      const petal = new THREE.Mesh(petalGeometry, petalMaterial);
      petal.position.set(
        Math.random() * 20 - 10,
        Math.random() * 20 - 10,
        Math.random() * 20 - 10,
      );
      petal.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI,
      );
      const scale = Math.random() * 0.5 + 0.1;
      petal.scale.set(scale, scale * 0.5, scale);
      scene.add(petal);
      petals.push(petal);
    }

    camera.position.z = 5;

    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      petals.forEach((p) => {
        p.position.y -= 0.02;
        p.rotation.x += 0.01;
        p.rotation.z += 0.005;
        if (p.position.y < -10) p.position.y = 10;
      });
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    gsap.fromTo(
      '.typewriter',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 2, delay: 0.5, ease: 'power4.out' },
    );
  }, []);

  return (
    <section className="relative min-h-[min(92dvh,52rem)] w-full flex flex-col md:flex-row items-center justify-center overflow-hidden snap-start border-b border-rose/20 bg-white/35 backdrop-blur-md px-4 sm:px-6 md:px-10 py-10 md:py-12">
      <div className="absolute inset-0 z-0">
        <LocalImage
          pathBase={`/images/${IMAGE_COUPLE_STEM}`}
          alt="Background"
          className="w-full h-full object-cover opacity-20 filter sepia-[0.2]"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-ivory via-ivory/80 to-transparent" />
      </div>

      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-30 z-1" />

      <div className="absolute -top-20 -left-20 text-blush opacity-10 pointer-events-none z-0">
        <svg width="800" height="800" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </div>

      <div className="z-10 text-left px-4 sm:px-8 md:px-20 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
        <div className="flex-1 space-y-3 sm:space-y-4 w-full">
          <span className="editorial-label">An Exclusive Dedication</span>
          <h1 className="typewriter font-editorial italic text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-navy leading-[0.95] mb-3 sm:mb-4">
            For You,
            <br />
            Mammam
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-navy/60 font-playfair max-w-lg leading-relaxed">
            From the first moment in Kolkata to every sunset we&apos;ve shared, every second with you
            has been a lifetime of happiness.
          </p>
        </div>

        <div className="hidden md:block w-px h-96 bg-navy/10 self-center" />

        <div className="flex-1 flex flex-col items-start gap-8">
          <div className="p-6 sm:p-8 bg-white/90 border border-blush editorial-shadow relative z-10 w-full backdrop-blur-sm">
            <span className="editorial-label block mb-3 sm:mb-4">Issue No. 01 — Forever</span>
            <p className="font-editorial text-lg sm:text-xl md:text-2xl italic text-navy">
              &quot;I promise to be your strength when you are weak, your laughter when you are sad,
              and your home no matter where we are in the world...&quot;
            </p>
            <span className="block mt-4 sm:mt-6 font-playfair text-gold text-xl sm:text-2xl">— Subham Paul</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-4 sm:bottom-10 sm:left-10 editorial-label animate-bounce opacity-50 text-[0.65rem] sm:text-xs">
        Scroll to Explore
      </div>
    </section>
  );
};
