"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  duration?: number;
}

export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 22,
  x = 0,
  scale = 1,
  duration = 0.85,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(element, {
        y,
        x,
        scale,
        opacity: 0,
        duration,
        delay,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true,
        },
      });
    }, element);

    return () => ctx.revert();
  }, [delay, y, x, scale, duration]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
