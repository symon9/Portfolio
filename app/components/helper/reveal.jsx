"use client";

import { useEffect, useRef, useState } from "react";

const DIRECTION_TRANSFORMS = {
  up: "translate3d(0, 48px, 0) scale(0.96)",
  down: "translate3d(0, -48px, 0) scale(0.96)",
  left: "translate3d(56px, 0, 0) scale(0.96)",
  right: "translate3d(-56px, 0, 0) scale(0.96)",
  none: "translate3d(0, 0, 0) scale(0.93)",
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 820,
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else if (entry.boundingClientRect.top > window.innerHeight * 0.9) {
          // Reset cleanly when scrolled back above so re-entering replays the animation
          setIsVisible(false);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -55px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        filter: isVisible ? "blur(0px)" : "blur(4px)",
        transform: isVisible
          ? "translate3d(0, 0, 0) scale(1)"
          : DIRECTION_TRANSFORMS[direction] || DIRECTION_TRANSFORMS.up,
        transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, filter ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: isVisible ? "auto" : "opacity, transform, filter",
      }}
    >
      {children}
    </div>
  );
}
