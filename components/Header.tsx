"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { nav, waLink, contact } from "@/content/site";
import { LogoMark, Wordmark } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { getLenis } from "@/components/motion/SmoothScroll";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setPastHero(y > window.innerHeight * 0.7);
      setHidden(y > 240 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    // Keep keyboard and screen-reader focus inside the open menu.
    for (const el of document.querySelectorAll<HTMLElement>("main, footer")) el.inert = open;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color,box-shadow] duration-500 ease-out-expo ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${solid ? "bg-white/90 text-ink shadow-[0_1px_0_rgba(39,56,64,0.08)] backdrop-blur-md" : "bg-transparent text-white"}`}
      >
        <div className="container-x flex h-18 items-center justify-between gap-6 md:h-20">
          <Link href="/" className="flex items-center gap-3" aria-label="Blue Earth Village — home">
            <LogoMark light={!solid} className="size-10 md:size-11" />
            <Wordmark className="whitespace-nowrap text-[0.8rem] md:text-sm" />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {nav.map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="caps relative py-2 !text-[0.875rem] opacity-90 2xl:!text-[0.9375rem] transition-opacity hover:opacity-100 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <Button href={waLink("Hi Blue Earth Village! I'd like to make a booking.")} variant={solid ? "navy" : "light"} arrow={false} className="!min-h-11 !px-6">
                Book now
              </Button>
            </span>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-[60] grid size-11 cursor-pointer place-items-center rounded-full xl:hidden"
            >
              {open ? <X className="size-6 text-white" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-navy text-white xl:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <LogoMark light className="pointer-events-none absolute -right-24 -bottom-24 size-[28rem] opacity-[0.06]" />
            <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center pt-24 pb-8">
              <ul className="space-y-1">
                {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={item.href}
                      aria-current={(item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)) ? "page" : undefined}
                      className="block py-1.5 text-[clamp(1.9rem,8vw,3rem)] font-medium uppercase tracking-[0.08em] text-white/90 hover:text-sky aria-[current=page]:text-sky"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <Button href={waLink("Hi Blue Earth Village! I'd like to make a booking.")} variant="light">
                Book on WhatsApp
              </Button>
              <div className="flex gap-2">
                {[
                  { href: waLink(), label: "WhatsApp", Icon: WhatsAppIcon },
                  { href: contact.instagram, label: "Instagram", Icon: InstagramIcon },
                  { href: contact.facebook, label: "Facebook", Icon: FacebookIcon },
                ].map(({ href, label, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-full border border-white/25 hover:bg-white hover:text-navy">
                    <Icon className="size-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phones hide the header's Book button, so keep a way to book in reach once the hero has scrolled away. */}
      <a
        href={waLink("Hi Blue Earth Village! I'd like to make a booking.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book on WhatsApp"
        tabIndex={pastHero && !open ? undefined : -1}
        aria-hidden={pastHero && !open ? undefined : true}
        className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-navy text-white shadow-[0_10px_30px_rgba(26,33,80,0.35)] transition-[opacity,transform] duration-500 ease-out-expo sm:hidden ${
          pastHero && !open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <WhatsAppIcon className="size-6" />
      </a>
    </>
  );
}
