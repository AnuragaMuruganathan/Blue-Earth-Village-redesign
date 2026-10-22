import type { Metadata } from "next";
import Image from "next/image";
import { FileText } from "lucide-react";
import { images, therapies, waLink } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { YttBanner } from "@/components/YttBanner";

export const metadata: Metadata = {
  title: "Therapies",
  description: "Hydrofacial skin care, neuromuscular, cupping and Meridian bodywork, and relaxing spa treatments in Amed, Bali.",
};

export default function TherapiesPage() {
  return (
    <>
      <PageHero title="Therapies" lead="Rejuvenate body, mind and spirit with expert hands and a jungle view." image={images.deepTissue}>
        <Button href={waLink("Hi Blue Earth Village! I'd like to book a therapy session.")} variant="light">
          Book a session
        </Button>
      </PageHero>

      <section className="section container-x">
        <Reveal stagger className="grid gap-3 md:grid-cols-3">
          {therapies.map((t) => (
            <article key={t.title} className="group flex flex-col overflow-hidden rounded-card bg-ice-soft">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={t.image.src}
                  alt={t.image.alt}
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  placeholder="blur"
                  className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h2 className="text-h3">{t.title}</h2>
                <p className="mt-2 flex-1">{t.text}</p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Button href={waLink(`Hi Blue Earth Village! I'd like to book: ${t.title}.`)} className="!px-6">
                    Book
                  </Button>
                  <a href={t.href} target="_blank" rel="noopener noreferrer" className="caps inline-flex min-h-11 items-center gap-2 text-navy hover:underline">
                    <FileText className="size-4" aria-hidden /> Details (PDF)
                  </a>
                </div>
              </div>
            </article>
          ))}
        </Reveal>
      </section>

      <YttBanner />
    </>
  );
}
