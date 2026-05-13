import { useEffect, useRef } from 'react';
import VanillaTilt from 'vanilla-tilt';

export const useTilt = (options = {}) => {
  const tiltRef = useRef(null);

  useEffect(() => {
    const el = tiltRef.current;
    if (el) {
      VanillaTilt.init(el, {
        max: 15,
        speed: 400,
        glare: true,
        'max-glare': 0.3,
        ...options,
      });
    }
    return () => {
      if (el && el.vanillaTilt) {
        el.vanillaTilt.destroy();
      }
    };
  }, [options]);

  return tiltRef;
};
