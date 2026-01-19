"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ScrollFadeInProps {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
  duration?: number;
  className?: string;
  stagger?: number;
}

export default function ScrollFadeIn({
  children,
  direction = "up",
  delay = 0,
  duration = 0.8,
  className = "",
  stagger = 0,
}: ScrollFadeInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;

    const x = direction === "left" ? -50 : direction === "right" ? 50 : 0;
    const y = direction === "up" ? 50 : direction === "down" ? -50 : 0;

    gsap.fromTo(
      el.children,
      { x, y, opacity: 0 },
      {
        x: 0,
        y: 0,
        opacity: 1,
        duration,
        ease: "power3.out",
        stagger,
        delay,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse",
          // markers: true, // debug
        },
      }
    );
  }, { scope: ref });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
