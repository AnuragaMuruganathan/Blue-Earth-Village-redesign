import type { Metadata } from "next";
import Image from "next/image";
import { images, yinYtt, waLink, contact, yttUpcoming, yttDates } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

export const metadata: Metadata = {
  title: "Yin Yoga Teacher Training",
  description: "65-hour Yin Yoga Teacher Training in Amed, Bali. YACEP certified, led by Alicia Casillas.",
};

export default function YinYttPage() {
  const upcoming = yttUpcoming();
  const dates = yttDates();
  const bookText = upcoming
    ? `Hi! I'd like to join the Yin Yoga Teacher Training (${dates}).`
    : "Hi! Please let me know the next Yin Yoga Teacher Training dates.";
  const facts = [
    { label: "Dates", value: dates },
    { label: "Price", value: `${yinYtt.price} USD` },
    { label: "Early bird", value: `${yinYtt.earlyBird} USD` },
    { label: "Certificate", value: "65h YACEP" },
  ];

  return (
    <>
      <PageHero
        title={yinYtt.title}
        lead={`${yinYtt.subtitle}. ${yinYtt.lead}`}
        image={images.yttPoster}
        video="/video/yin-ytt.mp4"
        footer={
          <dl className="grid grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="caps text-xs text-white/75">{f.label}</dt>
                <dd className="mt-1 text-lg font-medium text-white md:text-xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        }
      >
        <Button href={waLink(bookText, contact.yttWhatsapp)} variant="light">
          {upcoming ? "Book your place" : "Register interest"}
        </Button>
      </PageHero>

      {/* About */}
      <section className="section container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal stagger>
          <h2 className="text-h2">About the training</h2>
          <p className="mt-5 text-lead">{yinYtt.about}</p>
        </Reveal>
        <div className="relative aspect-[4/3] overflow-hidden rounded-card">
          <ParallaxImage image={images.oceanDeck} sizes="(min-width:1024px) 50vw, 100vw" reveal amount={6} />
        </div>
      </section>

      {/* For whom */}
      <section className="container-x pb-16 md:pb-20">
        <Reveal>
          <h2 className="text-h2">For yogis, divers & seekers</h2>
        </Reveal>
        <Reveal stagger className="mt-8 grid gap-3 md:grid-cols-3">
          {yinYtt.audiences.map((a) => (
            <article key={a.title} className="relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-card bg-ink p-6 text-white md:aspect-[3/4]">
              <Image src={a.image.src} alt={a.image.alt} fill sizes="(min-width:768px) 33vw, 100vw" placeholder="blur" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" aria-hidden />
              <div className="relative">
                <h3 className="text-h3 text-white">{a.title}</h3>
                <p className="mt-1 text-white/80">{a.text}</p>
              </div>
            </article>
          ))}
        </Reveal>
      </section>

      {/* Curriculum + schedule */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="container-x section relative grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <h2 className="text-h2 text-white">What you&apos;ll learn</h2>
            </Reveal>
            <Reveal stagger className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {yinYtt.curriculum.map((c, i) => (
                <div key={c} className="flex gap-4 border-t border-white/15 py-4">
                  <span className="caps pt-1 text-xs text-sky">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-white/90">{c}</span>
                </div>
              ))}
            </Reveal>
          </div>
          <div>
            <Reveal>
              <h2 className="text-h2 text-white">A day</h2>
            </Reveal>
            <Reveal stagger className="mt-8">
              {yinYtt.schedule.map((s) => (
                <div key={s.time} className="grid grid-cols-[8.5rem_1fr] gap-4 border-t border-white/15 py-4">
                  <span className="tabular-nums text-sky">{s.time}</span>
                  <span className="text-white/90">{s.item}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Certification + teacher */}
      <section className="section container-x grid gap-3 lg:grid-cols-2">
        <Reveal stagger className="flex flex-col gap-6 rounded-card bg-ice-soft p-6 sm:flex-row sm:items-center md:p-10">
          <Image src={images.yacep.src} alt={images.yacep.alt} className="size-28 shrink-0 md:size-32" sizes="128px" />
          <div>
            <h2 className="text-h3">Certification</h2>
            <p className="mt-2">{yinYtt.certification}</p>
          </div>
        </Reveal>
        <Reveal stagger className="relative flex flex-col justify-center overflow-hidden rounded-card bg-ice p-6 md:p-10">
          <h2 className="text-h3">Your teacher</h2>
          <p className="mt-3 text-h2 font-medium text-navy">{yinYtt.teacher.name}</p>
          <p className="caps mt-2 text-xs text-slate">{yinYtt.teacher.role}</p>
          <p className="mt-3">{yinYtt.teacher.text}</p>
        </Reveal>
      </section>

      {/* Book — inset as a card so it doesn't merge with the navy footer below. */}
      <section className="container-x pb-16 md:pb-20">
        <div className="relative overflow-hidden rounded-card bg-ink text-white">
          <ParallaxImage image={images.graduates} sizes="(min-width:1408px) 1328px, 100vw" amount={10} />
          <div className="absolute inset-0 bg-navy/75" aria-hidden />
          <Reveal stagger className="relative flex flex-col items-center px-6 py-14 text-center md:py-20">
            <h2 className="text-h1 text-white">{upcoming ? "Reserve your place" : "Join the next training"}</h2>
            <p className="mt-4 text-lead text-white/90">
              {dates} · {yinYtt.price} · Early bird {yinYtt.earlyBird}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {[
                { phone: contact.yttWhatsapp, name: "Training enquiries", number: contact.yttWhatsappDisplay },
                { phone: contact.whatsapp, name: "Front desk", number: contact.whatsappDisplay },
              ].map((n, i) => (
                <a
                  key={n.phone}
                  href={waLink(bookText, n.phone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-14 items-center gap-3 rounded-full py-2.5 pl-5 pr-7 text-left transition-colors duration-300 ${
                    i === 0 ? "bg-white text-navy hover:bg-sky" : "border border-white/60 hover:bg-white hover:text-navy"
                  }`}
                >
                  <WhatsAppIcon className="size-6 shrink-0" />
                  <span className="flex flex-col leading-tight">
                    <span className="caps text-xs">{n.name}</span>
                    <span className="text-sm tabular-nums opacity-80">{n.number}</span>
                  </span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
