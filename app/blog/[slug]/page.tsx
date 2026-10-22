import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatDate, getPost, posts } from "@/content/posts";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { YttBanner } from "@/components/YttBanner";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await props.params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { type: "article", publishedTime: post.date, images: [{ url: post.cover.src.src }] },
  };
}

export default async function PostPage(props: PageProps<"/blog/[slug]">) {
  const post = getPost((await props.params).slug);
  if (!post) notFound();
  const other = posts.find((p) => p.slug !== post.slug);

  return (
    <>
      <PageHero title={post.title} lead={`${formatDate(post.date)} · ${post.readTime}`} longTitle />
      <article className="section container-x">
        <figure className="mx-auto mb-10 max-w-3xl">
          <div className="relative aspect-[16/10] overflow-hidden rounded-card">
            <Image src={post.cover.src} alt={post.cover.alt} fill sizes="(min-width:768px) 48rem, 100vw" placeholder="blur" preload className="object-cover" />
          </div>
          {post.coverCaption && <figcaption className="mt-3 text-center text-sm text-slate">{post.coverCaption}</figcaption>}
        </figure>
        <Reveal className="prose-bev mx-auto max-w-2xl text-[1.1rem]">
          {post.body.map((b, i) => {
            switch (b.type) {
              case "p":
                return <p key={i}>{b.text}</p>;
              case "h2":
                return <h2 key={i}>{b.text}</h2>;
              case "ul":
                return (
                  <ul key={i}>
                    {b.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                );
              case "img":
                return (
                  <figure key={i} className="!my-10">
                    <Image src={b.image.src} alt={b.image.alt} sizes="(min-width:768px) 42rem, 100vw" placeholder="blur" className="w-full rounded-card" />
                    {b.caption && <figcaption className="mt-3 text-center text-sm text-slate">{b.caption}</figcaption>}
                  </figure>
                );
            }
          })}
        </Reveal>
        <div className="mx-auto mt-14 flex max-w-2xl flex-wrap items-center justify-between gap-4 border-t border-mist/40 pt-6">
          <Link href="/blog" className="caps inline-flex items-center gap-2 text-navy hover:underline">
            <ArrowLeft className="size-4" aria-hidden /> All posts
          </Link>
          {other && (
            <Link href={`/blog/${other.slug}`} className="text-right text-navy hover:underline">
              Next: {other.title}
            </Link>
          )}
        </div>
      </article>

      <YttBanner />
    </>
  );
}
