import Image from "next/image";
import logo from "@/assets/images/brand/logo.png";

/** The pufferfish-mandala mark. `light` renders it white for dark backgrounds. */
export function LogoMark({ className = "", light = false, spin = false }: { className?: string; light?: boolean; spin?: boolean }) {
  return (
    <Image
      src={logo}
      alt=""
      aria-hidden="true"
      className={`${light ? "brightness-0 invert" : ""} ${spin ? "animate-spin-slow" : ""} ${className}`}
      sizes="96px"
    />
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span translate="no" className={`font-bold uppercase tracking-[0.16em] ${className}`}>
      Blue Earth Village
    </span>
  );
}
