"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Pic } from "@/content/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  image: Pic;
  sizes: string;
  className?: string;
  preload?: boolean;
  /** Vertical drift in percent of the image height. */
  amount?: number;
  /** Wipe the image in from the bottom when it enters the viewport. */
  reveal?: boolean;
  imgClassName?: string;
};

/** Fills its (positioned) parent with a cover image that drifts slower than the page. */
export function ParallaxImage({ image, sizes, className = "", preload, amount = 8, reveal = false, imgClassName = "" }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Phones skip the scroll-linked drift: it costs main-thread time and is barely visible on a small screen.
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        gsap.fromTo(
          inner.current,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        if (reveal) {
          gsap.from(wrap.current, {
            clipPath: "inset(18% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.out",
            scrollTrigger: { trigger: wrap.current, start: "top 85%", once: true },
          });
        }
      });
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className={`absolute inset-0 overflow-hidden ${className}`}>
      <div ref={inner} className="absolute inset-x-0 -top-[10%] h-[120%]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          preload={preload}
          placeholder="blur"
          className={`object-cover ${imgClassName}`}
          style={image.focus ? { objectPosition: image.focus } : undefined}
        />
      </div>
    </div>
  );
}
