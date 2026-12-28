"use client";

import { useEffect, useRef, useState } from "react";

const DIRECTION_TRANSFORMS = {
  up: "translate3d(0, 40px, 0) scale(0.97)",
  down: "translate3d(0, -40px, 0) scale(0.97)",
  left: "translate3d(44px, 0, 0) scale(0.97)",
  right: "translate3d(-44px, 0, 0) scale(0.97)",
  none: "translate3d(0, 0, 0) scale(0.95)",
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 750,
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
          observer.unobserve(node);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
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
        transform: isVisible
          ? "translate3d(0, 0, 0) scale(1)"
          : DIRECTION_TRANSFORMS[direction] || DIRECTION_TRANSFORMS.up,
        transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: isVisible ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}
