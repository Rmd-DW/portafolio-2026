'use client';

import { useEffect, useRef } from 'react';

/* Video en bucle: solo se reproduce a la vista y respeta "reducir movimiento". */
export default function Demo({ src, label, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.3 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} src={src} aria-label={label} muted loop playsInline controls preload="metadata" className={`block w-full ${className}`} />
  );
}
