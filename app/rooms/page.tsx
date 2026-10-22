import type { Metadata } from "next";
import { Check } from "lucide-react";
import { images, rooms, stayIncludes, waLink } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { YttBanner } from "@/components/YttBanner";

export const metadata: Metadata = {
  title: "Rooms",
  description: "Thoughtfully designed Dutchdeco rooms in Amed, Bali — calm, characterful and close to the ocean.",
};

export default function RoomsPage() {
  return (
    <>
      <PageHero title="Rooms" lead="Thoughtfully designed, one-of-a-kind rooms for calm retreats and cozy stays." image={images.dutchdecoHouse}>
        <Button href={waLink("Hi Blue Earth Village! I'd like to book a room.")} variant="light">
          Book now
        </Button>
      </PageHero>

      <section className="section container-x space-y-3">
        {rooms.map((room, i) => (
          <article key={room.name} className="grid overflow-hidden rounded-card bg-ice-soft lg:grid-cols-12">
            <div className={`relative min-h-[22rem] lg:col-span-7 lg:min-h-[30rem] ${i % 2 ? "lg:order-2" : ""}`}>
              <ParallaxImage image={room.image} sizes="(min-width:1024px) 58vw, 100vw" reveal amount={6} />
            </div>
            <Reveal stagger className="flex flex-col justify-center p-6 md:p-12 lg:col-span-5 xl:p-16">
              <span className="caps text-xs text-slate">Room {String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-3 text-h2">{room.name}</h2>
              <p className="mt-4 text-lead">{room.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={waLink(`Hi Blue Earth Village! I'd like to book ${room.name}.`)}>Book {room.name}</Button>
                <Button href={waLink(`Hi Blue Earth Village! What are the rates and availability for ${room.name}?`)} variant="outline">
                  Rates &amp; availability
                </Button>
              </div>
            </Reveal>
          </article>
        ))}

        <Reveal className="grid items-center gap-5 rounded-card border border-mist/40 p-6 md:p-10 lg:grid-cols-[auto_1fr] lg:gap-14">
          <h2 className="text-h3">Every stay includes</h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-ink">
            {stayIncludes.map((s) => (
              <li key={s} className="flex items-center gap-2">
                <Check className="size-4 text-navy" aria-hidden />
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <YttBanner />
    </>
  );
}
