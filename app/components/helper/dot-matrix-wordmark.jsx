"use client";

import { useEffect, useRef } from "react";

export default function DotMatrixWordmark({ text = "LET'S BUILD" }) {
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

    let width = container.clientWidth || 1200;
    let height = Math.max(145, Math.min(420, Math.round(width * 0.28)));
    let dots = [];
    let stars = [];
    let isDark = document.documentElement.classList.contains("dark");
    let isVisible = false;
    let animationFrameId = null;
    let resizeTimer = null;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const buildMatrix = () => {
      if (!container.clientWidth) {
        dots = [];
        stars = [];
        return;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth;
      height = Math.max(145, Math.min(420, Math.round(width * 0.28)));

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Sample tall, bold display typography onto an offscreen canvas (Rho-style condensed poster scale)
      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      const verticalStretch = 1.32;
      let fontSize = Math.round((height * 0.92) / verticalStretch);
      const fontFamily =
        'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      offCtx.font = `900 ${fontSize}px ${fontFamily}`;
      const measured = offCtx.measureText(text).width;
      const targetWidth = width * 0.985;
      if (measured > 0) {
        fontSize = Math.min(
          Math.floor(fontSize * (targetWidth / measured)),
          Math.round((height * 0.94) / verticalStretch)
        );
      }

      offCtx.clearRect(0, 0, width, height);
      offCtx.save();
      offCtx.translate(width / 2, height / 2);
      offCtx.scale(1, verticalStretch);
      offCtx.fillStyle = "#ffffff";
      offCtx.font = `900 ${fontSize}px ${fontFamily}`;
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";
      offCtx.fillText(text, 0, fontSize * 0.03);
      offCtx.restore();

      const imageData = offCtx.getImageData(0, 0, width, height).data;

      // Responsive dot density for crisp LED/halftone appearance
      const gap = width < 480 ? 4 : width < 768 ? 5 : width < 1100 ? 6 : 7;
      const dotRadius =
        width < 480 ? 1.25 : width < 768 ? 1.5 : width < 1100 ? 1.75 : 2.0;

      const nextDots = [];
      for (let y = Math.floor(gap / 2); y < height; y += gap) {
        for (let x = Math.floor(gap / 2); x < width; x += gap) {
          const alphaIndex = (y * width + x) * 4 + 3;
          if (imageData[alphaIndex] > 110) {
            nextDots.push({
              ox: x,
              oy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              r: dotRadius,
              phase: Math.random() * Math.PI * 2,
            });
          }
        }
      }
      dots = nextDots;

      // Lively drifting cosmic dust stars behind the wordmark
      const starCount = width < 640 ? 48 : 115;
      stars = Array.from({ length: starCount }, () => {
        const depth = Math.random(); // 0 = far, 1 = near (parallax speed & size)
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.7 + depth * 1.35,
          vx: (Math.random() - 0.5) * (0.35 + depth * 0.65),
          vy: -(0.22 + depth * 0.68),
          alpha: 0.25 + depth * 0.5,
          phase: Math.random() * Math.PI * 2,
          depth,
        };
      });
    };

    let tick = 0;

    const renderFrame = () => {
      tick += 0.025;
      ctx.clearRect(0, 0, width, height);

      // 1. Lively floating starfield dust with parallax sway & twinkle
      const starRgb = isDark ? "255, 255, 255" : "71, 85, 105";
      const starAccentRgb = isDark ? "129, 140, 248" : "99, 102, 241";
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.x += s.vx + Math.sin(tick * 0.9 + s.phase) * 0.22 * (0.4 + s.depth);
          s.y += s.vy;
          if (s.y < -6) {
            s.y = height + 6;
            s.x = Math.random() * width;
          }
          if (s.x < -6) s.x = width + 6;
          if (s.x > width + 6) s.x = -6;
        }
        const twinkle = 0.7 + Math.sin(tick * 1.6 + s.phase) * 0.3;
        const finalAlpha = Math.min(0.85, s.alpha * twinkle);
        ctx.fillStyle = `rgba(${i % 5 === 0 ? starAccentRgb : starRgb}, ${finalAlpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Interactive Dot-Matrix Wordmark with Gentle, Controlled Ripple Physics
      const influenceRadius = width < 640 ? 48 : 74;
      const influenceRadiusSq = influenceRadius * influenceRadius;
      const maxOffset = width < 640 ? 8 : 13;
      const baseRgb = isDark ? "241, 245, 249" : "15, 23, 42";
      const accentRgb = isDark ? "129, 140, 248" : "79, 70, 229";
      const cyanRgb = isDark ? "34, 211, 238" : "6, 182, 212";

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let displacement = 0;

        if (!prefersReducedMotion) {
          if (pointer.active) {
            const dx = d.x - pointer.x;
            const dy = d.y - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < influenceRadiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / influenceRadius) * 1.45;
              const angle = Math.atan2(dy, dx);
              d.vx += Math.cos(angle) * force;
              d.vy += Math.sin(angle) * force;
            }
          }

          // Snappy spring back with tight damping so letters stay crisp and readable
          d.vx += (d.ox - d.x) * 0.14;
          d.vy += (d.oy - d.y) * 0.14;
          d.vx *= 0.72;
          d.vy *= 0.72;
          d.x += d.vx;
          d.y += d.vy;

          // Soft clamp maximum scatter radius
          const ox = d.x - d.ox;
          const oy = d.y - d.oy;
          displacement = Math.hypot(ox, oy);
          if (displacement > maxOffset) {
            const scale = maxOffset / displacement;
            d.x = d.ox + ox * scale;
            d.y = d.oy + oy * scale;
            displacement = maxOffset;
          }
        }

        // Subtle organic LED shimmer + accent tint on displaced dots
        const shimmer = 0.84 + Math.sin(tick + d.phase) * 0.12;
        ctx.beginPath();
        const radius =
          displacement > 1.5
            ? Math.min(d.r * 1.18, d.r + displacement * 0.02)
            : d.r;
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);

        if (displacement > 2.2) {
          const useCyan = (i & 1) === 0;
          ctx.fillStyle = `rgba(${useCyan ? cyanRgb : accentRgb}, 0.95)`;
        } else {
          ctx.fillStyle = `rgba(${baseRgb}, ${shimmer.toFixed(2)})`;
        }
        ctx.fill();
      }
    };

    const loop = () => {
      if (isVisible && !document.hidden) {
        renderFrame();
      }
      if (!prefersReducedMotion && isVisible) {
        animationFrameId = window.requestAnimationFrame(loop);
      } else {
        animationFrameId = null;
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        renderFrame();
      } else if (animationFrameId === null) {
        animationFrameId = window.requestAnimationFrame(loop);
      }
    };

    const updatePointer = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerMove = (e) => {
      updatePointer(e.clientX, e.clientY);
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        buildMatrix();
        renderFrame();
      }, 150);
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      renderFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          if (dots.length === 0) buildMatrix();
          startLoop();
        } else if (animationFrameId !== null) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(container);

    buildMatrix();
    renderFrame();

    canvas.addEventListener("pointermove", handlePointerMove, { passive: true });
    canvas.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });
    canvas.addEventListener("touchmove", handleTouchMove, { passive: true });
    canvas.addEventListener("touchend", handlePointerLeave, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
      if (resizeTimer) clearTimeout(resizeTimer);
      themeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("touchmove", handleTouchMove);
      canvas.removeEventListener("touchend", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, [text]);

  return (
    <div
      ref={containerRef}
      aria-label={text}
      className="relative w-full select-none overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="block w-full cursor-crosshair touch-pan-y"
      />
    </div>
  );
}
