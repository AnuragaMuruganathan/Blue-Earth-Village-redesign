import Link from "next/link";
import { MapPin } from "lucide-react";
import { contact, nav, waLink } from "@/content/site";
import { LogoMark, Wordmark } from "@/components/ui/Logo";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppIcon, InstagramIcon, FacebookIcon } from "@/components/ui/SocialIcons";

const channels = [
  { href: waLink(), label: contact.whatsappDisplay, name: "WhatsApp", Icon: WhatsAppIcon },
  { href: contact.instagram, label: "@blueearthvillage", name: "Instagram", Icon: InstagramIcon },
  { href: contact.facebook, label: "/blueearthvillage", name: "Facebook", Icon: FacebookIcon },
];

export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-navy text-white">
      <LogoMark light className="pointer-events-none absolute -left-40 top-1/2 size-[36rem] -translate-y-1/2 opacity-[0.05]" />
      <div className="container-x relative grid gap-8 py-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal stagger>
          <h2 className="text-h2 text-white">Contact</h2>
          <p className="mt-3 text-lead text-white/75">Bookings, questions, or a coffee with a view — message us.</p>
          <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-6">
            {channels.map(({ href, label, name, Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 border-b border-white/10 py-2 transition-colors hover:text-sky"
                >
                  <span className="grid size-10 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-sky">
                    <Icon className="size-5" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="caps text-xs text-white/65">{name}</span>
                    <span className="text-lg">{label}</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="flex items-center gap-4 border-b border-white/10 py-2">
              <span className="grid size-10 place-items-center rounded-full border border-white/20">
                <MapPin className="size-5" aria-hidden />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="caps text-xs text-white/65">Find us</span>
                <span className="text-lg">{contact.location}</span>
              </span>
            </li>
          </ul>
        </Reveal>
        <Reveal className="rounded-card self-start border border-white/12 bg-white/[0.04] p-5 backdrop-blur-sm md:p-6">
          <ContactForm />
        </Reveal>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 lg:flex-row lg:items-center lg:justify-between lg:py-2.5">
          <Link href="/" className="flex min-h-11 items-center gap-3 lg:min-h-0">
            <LogoMark light className="size-6" />
            <Wordmark className="text-[0.7rem]" />
          </Link>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="caps inline-flex min-h-11 items-center text-[0.65rem] lg:min-h-0 lg:py-1 text-white/75 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-[0.7rem] text-white/65">© {new Date().getFullYear()} Blue Earth Village</p>
        </div>
      </div>
    </footer>
  );
}
