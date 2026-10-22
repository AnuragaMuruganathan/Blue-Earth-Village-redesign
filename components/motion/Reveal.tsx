"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  children: ReactNode;
  className?: string;
  /** Animate direct children one after another instead of the wrapper as a whole. */
  stagger?: boolean;
  delay?: number;
  y?: number;
  /** Play on mount instead of on scroll (for content above the fold). */
  immediate?: boolean;
};

export function Reveal({ children, className, stagger = false, delay = 0, y = 32, immediate = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || immediate) return;
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(stagger ? el.children : el, {
          autoAlpha: 0,
          y,
          duration: 1.1,
          ease: "expo.out",
          delay,
          stagger: stagger ? 0.09 : 0,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    },
    { scope: ref },
  );

  // Above the fold, a CSS animation (globals.css) does the entrance so the content never waits on hydration.
  if (immediate) return <div className={`reveal-now ${className ?? ""}`}>{children}</div>;

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
