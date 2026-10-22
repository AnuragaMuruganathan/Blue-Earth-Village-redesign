"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import type { Pic } from "@/content/site";

/** Poster image everywhere; the looping video only on larger screens without reduced motion or data saver. */
export function BackgroundVideo({ src, poster }: { src: string; poster: Pic }) {
  const video = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const ok = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches;
    if (ok && !saveData) setEnabled(true);
  }, []);

  function toggle() {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
    setPaused(v.paused);
  }

  return (
    <>
      <div className="absolute inset-0 overflow-hidden">
        <Image src={poster.src} alt={poster.alt} fill preload sizes="100vw" placeholder="blur" className="object-cover" />
        {enabled && (
          <video
            ref={video}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
            src={src}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            onCanPlay={() => setReady(true)}
          />
        )}
      </div>
      {enabled && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play background video" : "Pause background video"}
          className="absolute right-5 top-24 z-10 grid md:right-10 md:top-28 size-11 cursor-pointer place-items-center rounded-full border border-white/40 text-white transition-colors hover:bg-white hover:text-navy"
        >
          {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
        </button>
      )}
    </>
  );
}
