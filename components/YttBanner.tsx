import Image from "next/image";
import { images, waLink, yinYtt, contact, yttUpcoming, yttDates } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

/** Promotes the Yin YTT near the end of a page. Switches to "register interest" once the current intake is over. */
export function YttBanner() {
  const upcoming = yttUpcoming();
  return (
    <section className="container-x pb-6 md:pb-8">
      <Reveal className="grid overflow-hidden rounded-card bg-ice lg:grid-cols-2">
        <div className="relative min-h-[15rem] lg:order-2 lg:min-h-[17rem]">
          <Image src={images.circleClass.src} alt={images.circleClass.alt} fill sizes="(min-width:1024px) 44vw, 100vw" placeholder="blur" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center p-6 md:p-8 xl:p-10">
          <h2 className="text-h2">{yinYtt.title}</h2>
          <p className="mt-3 text-lead text-ink">
            {upcoming ? `${yttDates()} · 65 hours · from ${yinYtt.earlyBird}` : "65 hours · YACEP certified · next dates coming soon"}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/yin-ytt" arrow>
              Discover the training
            </Button>
            <Button
              href={waLink(
                upcoming ? "Hi! I'd like to join the Yin Yoga Teacher Training." : "Hi! Please let me know the next Yin Yoga Teacher Training dates.",
                contact.yttWhatsapp,
              )}
              variant="outline"
            >
              {upcoming ? "Book now" : "Register interest"}
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
