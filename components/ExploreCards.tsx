import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Pic } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";

type Card = { href: string; title: string; text: string; image: Pic };

/** Tall image cards that link to other pages. */
export function ExploreCards({ cards }: { cards: Card[] }) {
  return (
    <Reveal stagger className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map((c) => (
        <Link
          key={c.href}
          href={c.href}
          className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-card bg-ink p-4 text-white sm:p-6"
        >
          <Image
            src={c.image.src}
            alt={c.image.alt}
            fill
            sizes="(min-width:1024px) 25vw, 50vw"
            placeholder="blur"
            className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105"
            style={c.image.focus ? { objectPosition: c.image.focus } : undefined}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" aria-hidden />
          <div className="relative flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-h3 text-white">{c.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm leading-snug text-white/80">{c.text}</p>
            </div>
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/40 transition-colors duration-300 group-hover:bg-white group-hover:text-navy sm:size-11">
              <ArrowUpRight className="size-4 sm:size-5" aria-hidden />
            </span>
          </div>
        </Link>
      ))}
    </Reveal>
  );
}
