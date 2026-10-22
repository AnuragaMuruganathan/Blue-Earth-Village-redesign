import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate, posts } from "@/content/posts";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { YttBanner } from "@/components/YttBanner";

export const metadata: Metadata = {
  title: "Blog",
  description: "Stories from Blue Earth Village — freediving, resilience, festivals and life between sea and volcano.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero title="Blog" lead="Stories from between sea and volcano." />
      <section className="section container-x">
        <Reveal stagger className="grid gap-3 md:grid-cols-2">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col overflow-hidden rounded-card bg-ice-soft">
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image
                  src={p.cover.src}
                  alt={p.cover.alt}
                  fill
                  sizes="(min-width:768px) 50vw, 100vw"
                  placeholder="blur"
                  className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 items-end justify-between gap-6 p-6 md:p-8">
                <div>
                  <p className="caps text-xs text-slate">
                    {formatDate(p.date)} · {p.readTime}
                  </p>
                  <h2 className="mt-3 text-h3 normal-case tracking-[0.01em]">{p.title}</h2>
                  <p className="mt-2">{p.excerpt}</p>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-navy/25 text-navy transition-colors group-hover:bg-navy group-hover:text-white">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      <YttBanner />
    </>
  );
}
