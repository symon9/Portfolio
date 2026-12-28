"use client";

import { useEffect, useRef } from "react";

export default function AmbientBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isDark = document.documentElement.classList.contains("dark");
    const mouse = { x: -9999, y: -9999, active: false };

    const getParticleCount = () => {
      if (width < 640) return 24;
      if (width < 1024) return 38;
      return 52;
    };

    let particles = [];

    const initParticles = () => {
      const count = getParticleCount();
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        radius: Math.random() * 1.4 + 1.0,
        accent: idx % 3 === 0, // 1/3 cyan accent, 2/3 indigo accent
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const linkDistance = width < 640 ? 110 : 145;
      const mouseDistance = 175;

      const primaryRgb = isDark ? "129, 140, 248" : "99, 102, 241";
      const accentRgb = isDark ? "34, 211, 238" : "6, 182, 212";
      const dotOpacity = isDark ? 0.42 : 0.28;
      const lineBaseOpacity = isDark ? 0.16 : 0.12;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          // Subtle mouse gravity
          if (mouse.active) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < mouseDistance * mouseDistance && distSq > 16) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / mouseDistance) * 0.015;
              p.x += dx * force;
              p.y += dy * force;
            }
          }

          // Smooth wrap around viewport edges
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        // Draw node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.accent ? accentRgb : primaryRgb}, ${dotOpacity})`;
        ctx.fill();

        // Draw constellation links to nearby nodes
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < linkDistance) {
            const alpha = (1 - dist / linkDistance) * lineBaseOpacity;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${primaryRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Subtle interactive tether to cursor
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouseDistance) {
            const alpha = (1 - dist / mouseDistance) * (isDark ? 0.28 : 0.2);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }
    };

    const loop = () => {
      if (!document.hidden) {
        draw();
      }
      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(loop);
      }
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    // Keep particle colors synced with dark/light theme toggles
    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (prefersReducedMotion) draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    resize();
    if (prefersReducedMotion) {
      draw();
    } else {
      animationFrameId = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Slow-Drifting Soft Aurora Orbs */}
      <div className="animate-orb-slow absolute -top-[15%] -left-[10%] w-[420px] sm:w-[680px] h-[420px] sm:h-[680px] rounded-full bg-indigo-500/[0.07] dark:bg-indigo-600/[0.11] blur-[120px]" />
      <div className="animate-orb-reverse absolute top-[35%] -right-[12%] w-[360px] sm:w-[600px] h-[360px] sm:h-[600px] rounded-full bg-cyan-500/[0.06] dark:bg-cyan-500/[0.08] blur-[120px]" />
      <div className="animate-orb-slow absolute -bottom-[18%] left-[25%] w-[380px] sm:w-[620px] h-[380px] sm:h-[620px] rounded-full bg-violet-500/[0.06] dark:bg-violet-600/[0.09] blur-[130px]" />

      {/* Interactive Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
