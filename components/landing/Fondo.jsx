'use client';

import { useEffect, useRef } from 'react';

/* ============================================================
   FUTURISTIC SPACE BACKGROUND COMPONENT
   Subtle constellation particles, interactive cyber filaments,
   and slow-drifting deep space nebula orbs.
   ============================================================ */

export default function FuturisticSpaceBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight);

    // Mouse tracking for subtle interactive warping
    const mouse = { x: null, y: null, radius: 140 };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener('mousemove', handleMouseMove);
      parent.addEventListener('mouseleave', handleMouseLeave);
    }

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
      initParticles();
    };

    window.addEventListener('resize', handleResize);

    // Particle system (subtle density)
    const PARTICLE_COUNT = Math.min(Math.max(Math.floor(width / 24), 35), 65);
    let particles = [];

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const isCyan = Math.random() > 0.3;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.32,
          vy: (Math.random() - 0.5) * 0.32,
          radius: Math.random() * 1.8 + 0.7,
          baseAlpha: Math.random() * 0.45 + 0.25,
          alpha: 0.3,
          pulseSpeed: Math.random() * 0.015 + 0.006,
          pulseOffset: Math.random() * Math.PI * 2,
          color: isCyan ? '46, 230, 255' : '148, 163, 184',
        });
      }
    };

    initParticles();

    let time = 0;

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      // 1. Líneas entre estrellas cercanas (se compara la distancia al cuadrado para evitar raíces)
      const maxDist = 110;
      const maxDist2 = maxDist * maxDist;
      ctx.lineWidth = 0.75;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d2 = dx * dx + dy * dy;

          if (d2 < maxDist2) {
            const alpha = (1 - Math.sqrt(d2) / maxDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(46, 230, 255, ${alpha})`;
            ctx.stroke();
          }
        }
      }

      // 2. Mouse interactive connection threads
      if (mouse.x !== null && mouse.y !== null) {
        for (let i = 0; i < particles.length; i++) {
          const dx = mouse.x - particles[i].x;
          const dy = mouse.y - particles[i].y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouse.radius) {
            const alpha = (1 - dist / mouse.radius) * 0.32;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(46, 230, 255, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // 3. Update & render each star/node
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        // Smooth boundary wrapping
        if (p.x < 0) p.x = width;
        else if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        else if (p.y > height) p.y = 0;

        // Breathing alpha pulse
        p.alpha = p.baseAlpha + Math.sin(time * p.pulseSpeed + p.pulseOffset) * 0.18;

        const a = Math.max(0.08, p.alpha);
        // Halo suave en las estrellas grandes. Reemplaza a shadowBlur, que es muy caro por cuadro.
        if (p.radius > 1.4) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(46, 230, 255, ${a * 0.12})`;
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${a})`;
        ctx.fill();
      }

      if (!reduce && visible && !document.hidden) animationFrameId = requestAnimationFrame(render);
    };

    // Solo anima mientras el hero está en pantalla y la pestaña está activa.
    let visible = true;
    const reanudar = () => {
      cancelAnimationFrame(animationFrameId);
      if (!reduce && visible && !document.hidden) animationFrameId = requestAnimationFrame(render);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; reanudar(); });
    io.observe(canvas);
    document.addEventListener('visibilitychange', reanudar);

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      io.disconnect();
      document.removeEventListener('visibilitychange', reanudar);
      window.removeEventListener('resize', handleResize);
      if (parent) {
        parent.removeEventListener('mousemove', handleMouseMove);
        parent.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none">
      {/* Deep Space Ambient Nebula Glows */}
      <div className="absolute -top-36 -left-28 w-[520px] h-[520px] rounded-full bg-accent/10 blur-[130px] animate-pulse-slow" />
      <div className="absolute top-1/4 -right-28 w-[480px] h-[480px] rounded-full bg-[#00F0FF]/8 blur-[130px] animate-drift-slow" />
      <div className="absolute -bottom-24 left-1/3 w-[400px] h-[400px] rounded-full bg-[#0369a1]/15 blur-[120px]" />

      {/* Subtle Space Grid Shimmer */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#2EE6FF_1px,transparent_1px)] [background-size:36px_36px]" />

      {/* Cosmic Constellation Canvas */}
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
