"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: 0 | 75 | 150 | 225 | 300;
  variant?: "up" | "fade" | "left" | "right";
}

const DELAY_CLASSES: Record<NonNullable<ScrollRevealProps["delay"]>, string> = {
  0: "delay-0",
  75: "delay-75",
  150: "delay-150",
  225: "delay-200",
  300: "delay-300",
};

const HIDDEN_CLASSES: Record<
  NonNullable<ScrollRevealProps["variant"]>,
  string
> = {
  up: "opacity-0 translate-y-6",
  fade: "opacity-0",
  left: "opacity-0 -translate-x-5",
  right: "opacity-0 translate-x-5",
};

/**
 * Refined, dignified scroll-reveal animation designed for an academic institution.
 * Uses native IntersectionObserver + GPU-composited opacity/transform transitions only.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const rafId = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        DELAY_CLASSES[delay]
      } ${
        isVisible ? "opacity-100 translate-x-0 translate-y-0" : HIDDEN_CLASSES[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}
