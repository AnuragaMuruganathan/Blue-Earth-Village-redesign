import type { Metadata } from "next";
import { ArrowUpRight, FileText } from "lucide-react";
import { images, restaurant, waLink } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { YttBanner } from "@/components/YttBanner";

export const metadata: Metadata = {
  title: "Restaurant",
  description: "Homemade food with no MSG or palm oil, a community vibe and views of Mount Agung in Amed, Bali.",
};

export default function RestaurantPage() {
  return (
    <>
      <PageHero title="Restaurant" lead={restaurant.intro} image={images.foodFrame} video="/video/restaurant.mp4">
        <Button href="#menus" variant="light" arrow={false}>
          See the menus
        </Button>
        <Button href={waLink("Hi Blue Earth Village! I'd like to reserve a table.")} variant="outline-light">
          Reserve a table
        </Button>
      </PageHero>

      <section className="section container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card">
          <ParallaxImage image={images.groupFood} sizes="(min-width:1024px) 50vw, 100vw" reveal amount={6} />
        </div>
        <Reveal stagger>
          <h2 className="text-h2">A communal hub</h2>
          <p className="mt-5 text-lead">{restaurant.hub}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {restaurant.promises.map((p) => (
              <li key={p} className="caps rounded-full bg-ice px-4 py-2 text-xs text-navy">
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* No photos here on purpose: there are no breakfast or menu shots, and reusing the hero frame misled. */}
      <section id="menus" className="container-x scroll-mt-24 pb-16 md:pb-20">
        <Reveal>
          <h2 className="text-h2">Our menus</h2>
        </Reveal>
        <Reveal stagger className="mt-8 grid gap-3 md:grid-cols-2">
          {restaurant.menus.map((m) => (
            <a
              key={m.title}
              href={m.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-5 rounded-card bg-navy p-6 text-white transition-colors duration-300 hover:bg-navy-deep md:p-9"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10 text-sky">
                <FileText className="size-5" aria-hidden />
              </span>
              <span className="flex-1">
                <span className="block text-h3 font-medium text-white">{m.title}</span>
                <span className="mt-2 block text-white/80">{m.text}</span>
                <span className="caps mt-5 inline-flex items-center gap-2 text-xs text-sky">
                  Open PDF · {m.pages} pages
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </span>
            </a>
          ))}
        </Reveal>
      </section>

      <YttBanner />
    </>
  );
}
