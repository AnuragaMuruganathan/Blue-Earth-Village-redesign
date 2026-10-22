import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { home, images, rooms, stayIncludes, waLink, contact } from "@/content/site";
import { posts } from "@/content/posts";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { ExploreCards } from "@/components/ExploreCards";
import { YttBanner } from "@/components/YttBanner";

const story = posts.find((p) => p.slug.startsWith("blue-earth-village"))!;

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex h-svh min-h-[40rem] flex-col overflow-hidden bg-ink text-white">
        <ParallaxImage image={images.yogaShala} sizes="100vw" preload amount={10} />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/25 to-ink/70" aria-hidden />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(39,56,64,0.5),transparent_65%)]" aria-hidden />
        <div className="container-x relative flex flex-1 flex-col items-center justify-center pt-20 text-center">
          <Reveal immediate stagger className="flex flex-col items-center">
            <LogoMark light spin className="size-20 md:size-24" />
            <h1 className="mt-7 text-display font-bold tracking-[0.12em] text-white">Blue Earth Village</h1>
            <p className="mt-6 max-w-2xl text-lead text-white">{home.tagline}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href={waLink("Hi Blue Earth Village! I'd like to make a booking.")} variant="light" className="min-w-44">
                Book now
              </Button>
              <Button href="/rooms" variant="outline-light" arrow className="min-w-44">
                Explore rooms
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section container-x scroll-mt-20">
        <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="text-h2">About us</h2>
          </Reveal>
          <Reveal stagger className="lg:col-span-8 lg:row-span-2">
            <p className="text-[clamp(1.6rem,3vw,2.6rem)] font-light leading-[1.2] text-navy">{home.about.lead}</p>
            <p className="mt-5 max-w-xl text-lead">{home.about.body}</p>
            <div className="mt-7">
              <Button href={`/blog/${story.slug}`} variant="outline" arrow>
                Read our story
              </Button>
            </div>
          </Reveal>
          <Reveal stagger className="grid grid-cols-3 gap-4 lg:col-span-4 lg:grid-cols-1 lg:gap-0 lg:self-end">
            {home.facts.map((f) => (
              <dl key={f.label} className="flex flex-col-reverse border-t border-mist/40 pt-3 lg:flex-row-reverse lg:items-baseline lg:justify-end lg:gap-4 lg:py-3">
                <dt className="mt-1 text-sm leading-snug">{f.label}</dt>
                <dd className="text-h2 font-medium tabular-nums text-navy lg:w-28">{f.value}</dd>
              </dl>
            ))}
          </Reveal>
        </div>

        <div className="mt-10 grid gap-3 md:mt-12 md:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-card md:col-span-8 md:aspect-[16/10]">
            <ParallaxImage image={images.terrace} sizes="(min-width:768px) 62vw, 100vw" reveal />
          </div>
          <figure className="relative aspect-[16/10] overflow-hidden rounded-card md:col-span-4 md:aspect-auto">
            <ParallaxImage image={images.agungEruption} sizes="(min-width:768px) 32vw, 100vw" reveal amount={5} />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/80 to-transparent" aria-hidden />
            <figcaption className="absolute inset-x-5 bottom-5 leading-snug text-white">Mount Agung erupting, 2017. We stayed open.</figcaption>
          </figure>
        </div>
      </section>

      {/* Rooms */}
      <section className="grid bg-ice-soft lg:grid-cols-2">
        <div className="relative min-h-[22rem] lg:min-h-[40rem]">
          <ParallaxImage image={images.dutchdecoHouse} sizes="(min-width:1024px) 50vw, 100vw" reveal />
        </div>
        <Reveal stagger className="flex flex-col justify-center px-5 py-12 md:px-12 lg:px-16 xl:px-24">
          <h2 className="text-h2">Rooms</h2>
          <p className="mt-4 max-w-md text-lead">The perfect blend of comfort and style in one-of-a-kind accommodations.</p>
          <div className="mt-7 grid grid-cols-2 gap-3">
            {rooms.map((r) => (
              <Link key={r.name} href="/rooms" className="group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-card">
                  <Image
                    src={r.image.src}
                    alt={r.image.alt}
                    fill
                    sizes="(min-width:1024px) 20vw, 45vw"
                    placeholder="blur"
                    className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
                    style={r.image.focus ? { objectPosition: r.image.focus } : undefined}
                  />
                </div>
                <p className="caps mt-3 text-ink">{r.name}</p>
              </Link>
            ))}
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink">
            {stayIncludes.map((s) => (
              <li key={s} className="flex items-center gap-1.5">
                <Check className="size-4 text-navy" aria-hidden />
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={waLink("Hi Blue Earth Village! I'd like to book a room.")}>Book now</Button>
            <Button href="/rooms" variant="outline" arrow>
              View rooms
            </Button>
          </div>
        </Reveal>
      </section>

      {/* Gallery */}
      <section className="section container-x" aria-labelledby="gallery-title">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="gallery-title" className="text-h2">
            Gallery
          </h2>
          <a
            href={contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="caps group inline-flex min-h-11 items-center gap-2 text-navy hover:underline"
          >
            <InstagramIcon className="size-5" /> Follow @blueearthvillage
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </Reveal>
        <Reveal stagger className="mt-8 grid grid-cols-2 gap-3 md:h-[min(44rem,78vh)] md:grid-cols-4 md:grid-rows-2">
          {[
            { img: images.shalaSunset, cls: "col-span-2 aspect-[4/3] md:row-span-2", sizes: "(min-width:768px) 50vw, 100vw" },
            { img: images.jungleGymPool, cls: "col-span-2 aspect-[16/9]", sizes: "(min-width:768px) 50vw, 100vw" },
            { img: images.jungleHuts, cls: "aspect-square", sizes: "(min-width:768px) 25vw, 50vw" },
            { img: images.poolUnderwater, cls: "aspect-square", sizes: "(min-width:768px) 25vw, 50vw" },
          ].map(({ img, cls, sizes }) => (
            <div key={img.alt} className={`relative overflow-hidden rounded-card md:aspect-auto ${cls}`}>
              <Image src={img.src} alt={img.alt} fill sizes={sizes} placeholder="blur" className="object-cover" />
            </div>
          ))}
        </Reveal>
      </section>

      {/* Activities */}
      <section className="relative overflow-hidden bg-ink text-white">
        <ParallaxImage image={images.rockMeditation} sizes="100vw" amount={12} />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/45" aria-hidden />
        <div className="container-x section relative">
          <Reveal>
            <h2 className="text-h2 text-white">Activities</h2>
          </Reveal>
          <Reveal stagger className="mt-8 grid grid-cols-2 gap-x-5 md:gap-x-10 lg:grid-cols-3">
            {home.activities.map((a, i) => {
              const external = a.href.startsWith("http");
              const content = (
                <>
                  <span className="caps text-xs text-sky">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-h3 text-white">{a.title}</h3>
                  <p className="mt-1 text-sm text-white/80 md:text-base">{a.text}</p>
                  <ArrowUpRight
                    className="absolute right-0 top-5 size-5 text-white/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white md:top-7"
                    aria-hidden
                  />
                </>
              );
              const cls = "group relative border-t border-white/25 py-5 pr-7 md:py-7 md:pr-10";
              return external ? (
                <a key={a.title} href={a.href} target="_blank" rel="noopener noreferrer" className={cls}>
                  {content}
                </a>
              ) : (
                <Link key={a.title} href={a.href} className={cls}>
                  {content}
                </Link>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Review */}
      <section className="relative overflow-hidden bg-ice">
        <LogoMark className="pointer-events-none absolute right-6 top-1/2 hidden size-[22rem] -translate-y-1/2 opacity-[0.07] lg:block" />
        <Reveal stagger className="container-x section relative max-w-5xl text-center">
          <h2 className="sr-only">Reviews</h2>
          <blockquote>
            <p className="text-[clamp(1.5rem,3vw,2.5rem)] font-light leading-snug text-navy">“{home.review.quote}”</p>
          </blockquote>
          <p className="caps mt-7 text-slate">— {home.review.author}</p>
        </Reveal>
      </section>

      {/* Explore */}
      <section className="section container-x">
        <Reveal>
          <h2 className="text-h2">Discover the village</h2>
        </Reveal>
        <div className="mt-8">
          <ExploreCards
            cards={[
              { href: "/restaurant", title: "Restaurant", text: "Homemade, with a view", image: images.groupFood },
              { href: "/training", title: "Yoga +", text: "Shala, gym & pool", image: images.sunsetYoga },
              { href: "/therapies", title: "Therapies", text: "Skin care & spa", image: images.massageView },
              { href: "/workshops", title: "Workshops", text: "New every week", image: images.breathworkGroup },
            ]}
          />
        </div>
      </section>

      <YttBanner />
    </>
  );
}
