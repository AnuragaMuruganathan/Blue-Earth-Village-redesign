import type { Metadata } from "next";
import Image from "next/image";
import { contact, images, workshops, waLink } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { YttBanner } from "@/components/YttBanner";

export const metadata: Metadata = {
  title: "Workshops",
  description: "Weekly yoga, breathwork and meditation workshops at Blue Earth Village, Amed — open to all levels.",
};

export default function WorkshopsPage() {
  return (
    <>
      <PageHero title="Workshops" lead={workshops.intro} image={images.namaste}>
        <Button href={contact.instagram} variant="light">
          This week&apos;s schedule
        </Button>
        <Button href={waLink("Hi Blue Earth Village! Which workshops are on this week?")} variant="outline-light">
          Ask on WhatsApp
        </Button>
      </PageHero>

      <section className="section container-x">
        <Reveal stagger className="grid gap-3 lg:grid-cols-2">
          {workshops.items.map((w) => (
            <article key={w.title} className="grid overflow-hidden rounded-card bg-ice-soft sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[17rem]">
                <Image
                  src={w.image.src}
                  alt={w.image.alt}
                  fill
                  sizes="(min-width:1024px) 22vw, (min-width:640px) 40vw, 100vw"
                  placeholder="blur"
                  className="object-cover"
                  style={w.image.focus ? { objectPosition: w.image.focus } : undefined}
                />
              </div>
              <div className="flex flex-col p-6 md:p-7">
                <h2 className="text-h3 normal-case tracking-[0.01em]">{w.title}</h2>
                <p className="mt-2">{w.text}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {w.points.map((p) => (
                    <li key={p} className="rounded-full bg-white px-3 py-1 text-sm text-slate">
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <Button href={waLink(`Hi Blue Earth Village! When is the next "${w.title}" workshop?`)} className="!px-6">
                    Book a place
                  </Button>
                </div>
              </div>
            </article>
          ))}
          <div className="flex flex-col justify-center rounded-card bg-navy p-6 text-white md:p-10">
            <h2 className="text-h3 text-white">New workshops every week</h2>
            <p className="mt-2 text-white/85">Dates, times and prices change weekly. See what&apos;s on, or ask us to save you a mat.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={contact.instagram} variant="light">
                Weekly schedule
              </Button>
              <Button href={waLink("Hi Blue Earth Village! Which workshops are on this week?")} variant="outline-light">
                Ask on WhatsApp
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      <YttBanner />
    </>
  );
}
