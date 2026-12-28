"use client";

import { useEffect, useRef } from "react";

export default function AmbientBackground() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId = null;
    let isVisible = true;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;
    let isDark = document.documentElement.classList.contains("dark");
    const mouse = { x: -9999, y: -9999, active: false };

    const getParticleCount = () => {
      if (width < 640) return 26;
      if (width < 1024) return 40;
      return 56;
    };

    let particles = [];

    const initParticles = () => {
      const count = getParticleCount();
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        radius: Math.random() * 1.45 + 1.0,
        accent: idx % 3 === 0,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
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
      const dotOpacity = isDark ? 0.46 : 0.3;
      const lineBaseOpacity = isDark ? 0.18 : 0.13;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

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

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.accent ? accentRgb : primaryRgb}, ${dotOpacity})`;
        ctx.fill();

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

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouseDistance) {
            const alpha = (1 - dist / mouseDistance) * (isDark ? 0.3 : 0.22);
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
      if (isVisible && !document.hidden) {
        draw();
      }
      if (!prefersReducedMotion && isVisible) {
        animationFrameId = window.requestAnimationFrame(loop);
      } else {
        animationFrameId = null;
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        draw();
      } else if (animationFrameId === null) {
        animationFrameId = window.requestAnimationFrame(loop);
      }
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      if (relX >= 0 && relX <= rect.width && relY >= 0 && relY <= rect.height) {
        mouse.x = relX;
        mouse.y = relY;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (prefersReducedMotion) draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else if (animationFrameId !== null) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      const nextW = container.clientWidth || window.innerWidth;
      const nextH = container.clientHeight || window.innerHeight;
      if (Math.abs(nextW - width) > 20 || Math.abs(nextH - height) > 60) {
        resize();
      }
    });
    resizeObserver.observe(container);

    resize();
    startLoop();

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
      themeObserver.disconnect();
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_80%,transparent_100%)]"
    >
      {/* Slow-Drifting Soft Aurora Orbs */}
      <div className="animate-orb-slow absolute -top-[20%] -left-[10%] w-[380px] sm:w-[620px] h-[380px] sm:h-[620px] rounded-full bg-indigo-500/[0.08] dark:bg-indigo-600/[0.12] blur-[110px]" />
      <div className="animate-orb-reverse absolute top-[25%] -right-[10%] w-[340px] sm:w-[560px] h-[340px] sm:h-[560px] rounded-full bg-cyan-500/[0.07] dark:bg-cyan-500/[0.09] blur-[110px]" />

      {/* Interactive Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
