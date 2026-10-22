import type { Metadata } from "next";
import { Check } from "lucide-react";
import { images, training, waLink } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { YttBanner } from "@/components/YttBanner";

export const metadata: Metadata = {
  title: "Yoga +",
  description: "Open-air bamboo yoga shala, jungle gym and a 25 m freediving training pool facing Mount Agung.",
};

export default function TrainingPage() {
  return (
    <>
      <PageHero
        title="Yoga +"
        lead="Move, breathe and train in the open air — between Mount Agung and the ocean."
        image={images.workshopShala}
        footer={
          <dl className="grid grid-cols-3 gap-4">
            {training.facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-white/75">{f.label}</dt>
                <dd className="text-h2 font-medium tabular-nums text-white">{f.value}</dd>
              </div>
            ))}
          </dl>
        }
      >
        <Button href={waLink("Hi Blue Earth Village! I'd like to join a yoga class.")} variant="light">
          Book a class
        </Button>
      </PageHero>

      <section className="section container-x space-y-3">
        {training.spaces.map((s, i) => (
          <article key={s.title} className="grid overflow-hidden rounded-card bg-ice-soft lg:grid-cols-2">
            <div className={`relative min-h-[22rem] lg:min-h-[34rem] ${i % 2 ? "lg:order-2" : ""}`}>
              <ParallaxImage image={s.image} sizes="(min-width:1024px) 50vw, 100vw" reveal amount={6} />
            </div>
            <Reveal stagger className="flex flex-col justify-center p-6 md:p-12 xl:p-16">
              <h2 className="text-h2">{s.title}</h2>
              <p className="mt-4 text-lead">{s.lead}</p>
              <ul className="mt-7 space-y-3">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 border-b border-mist/30 pb-3">
                    <Check className="size-4 shrink-0 text-navy" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
              {s.links.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {s.links.map((l, j) => (
                    <Button key={l.href} href={l.href} variant={j === 0 ? "navy" : "outline"}>
                      {l.label}
                    </Button>
                  ))}
                </div>
              )}
            </Reveal>
          </article>
        ))}
      </section>

      <YttBanner />
    </>
  );
}
