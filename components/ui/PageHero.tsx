import type { ReactNode } from "react";
import type { Pic } from "@/content/site";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { BackgroundVideo } from "@/components/motion/BackgroundVideo";
import { Reveal } from "@/components/motion/Reveal";
import { LogoMark } from "@/components/ui/Logo";

type Props = {
  title: string;
  lead?: string;
  /** Without an image the hero is a compact navy title band (for pages with no strong hero photo). */
  image?: Pic;
  video?: string;
  children?: ReactNode;
  /** Content shown along the bottom edge (e.g. key facts). */
  footer?: ReactNode;
  /** Set for long titles (blog posts), which read better in sentence case. */
  longTitle?: boolean;
};

/** Inner-page hero: full-bleed image or ambient video with the title anchored bottom-left, or a navy title band. */
export function PageHero({ title, lead, image, video, children, footer, longTitle = false }: Props) {
  const heading = (
    <h1 className={`text-white ${longTitle ? "max-w-4xl text-h2 normal-case tracking-[0.01em]" : "text-h1"}`}>{title}</h1>
  );

  if (!image) {
    return (
      <section className="relative overflow-hidden bg-navy text-white">
        <LogoMark light className="pointer-events-none absolute -right-24 top-1/2 size-[24rem] -translate-y-1/2 opacity-[0.06]" />
        <div className="container-x relative pb-12 pt-32 md:pb-14 md:pt-40">
          <Reveal immediate stagger className="max-w-4xl">
            {heading}
            {lead && <p className="mt-4 max-w-xl text-lead text-white/85">{lead}</p>}
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="relative flex min-h-[82svh] flex-col justify-end overflow-hidden bg-ink text-white">
      {video ? <BackgroundVideo src={video} poster={image} /> : <ParallaxImage image={image} sizes="100vw" preload amount={6} />}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/10" aria-hidden />
      {/* Keeps the white navigation and the bottom-left title readable over bright photos. */}
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink/60 to-transparent" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-ink/15 to-transparent" aria-hidden />
      <div className="container-x relative pb-10 pt-36 md:pb-14">
        <Reveal immediate stagger className="max-w-4xl">
          {heading}
          {lead && <p className="mt-5 max-w-xl text-lead text-white/90">{lead}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
        {footer && <div className="mt-10 border-t border-white/20 pt-6 md:mt-14">{footer}</div>}
      </div>
    </section>
  );
}
