"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { waLink } from "@/content/site";

const field =
  "w-full border-0 border-b border-white/30 bg-transparent px-0 py-2 text-base text-white placeholder:text-white/60 focus:border-sky focus:outline-none focus:ring-0";
const label = "caps text-xs text-white/70";

/** Builds a WhatsApp message from the form and opens it — no backend needed. On phones it starts collapsed. */
export function ContactForm() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState<{ blocked: boolean; href: string } | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = `${String(data.get("code") ?? "").trim()} ${String(data.get("phone") ?? "").trim()}`.trim();
    const message = String(data.get("message") ?? "").trim();
    const href = waLink(`Hi Blue Earth Village! I'm ${name}${phone ? ` (${phone})` : ""}.\n\n${message}`);
    // "noopener" would make window.open return null even on success, so clear the opener by hand instead.
    const win = window.open(href, "_blank");
    if (win) win.opener = null;
    setSent({ blocked: !win, href });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="contact-form"
        className={`caps group w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-navy transition-colors duration-300 hover:bg-sky lg:hidden ${open ? "hidden" : "inline-flex"}`}
      >
        <MessageCircle aria-hidden className="size-4" />
        Write us a message
      </button>

      <form id="contact-form" onSubmit={onSubmit} className={`${open ? "grid" : "hidden"} gap-4 sm:grid-cols-[8.5rem_1fr] lg:grid lg:grid-cols-[1fr_8.5rem_1fr]`}>
        <div className="sm:col-span-2 lg:col-span-1">
          <label htmlFor="cf-name" className={label}>Name</label>
          <input id="cf-name" name="name" required autoComplete="name" className={field} placeholder="Your name…" />
        </div>
        <div>
          <label htmlFor="cf-code" className={label}>Country code</label>
          <input id="cf-code" name="code" inputMode="tel" autoComplete="tel-country-code" pattern="\+?[0-9 ]{1,5}" className={field} placeholder="+62" spellCheck={false} />
        </div>
        <div>
          <label htmlFor="cf-phone" className={label}>
            Phone <span className="normal-case tracking-normal text-white/60">(optional)</span>
          </label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel-national" className={field} placeholder="812 3456 7890" />
        </div>
        <div className="sm:col-span-2 lg:col-span-3">
          <label htmlFor="cf-message" className={label}>Message</label>
          <textarea id="cf-message" name="message" required rows={2} className={`${field} resize-none`} placeholder="Dates, guests, questions…" />
        </div>
        <div className="flex flex-wrap items-center gap-4 sm:col-span-2 lg:col-span-3">
          <button
            type="submit"
            className="caps group inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3 text-navy transition-colors duration-300 hover:bg-sky"
          >
            Send via WhatsApp
            <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
          <p role="status" className="text-sm text-white/80">
            {sent &&
              (sent.blocked ? (
                <>
                  Your browser blocked the new tab.{" "}
                  <a href={sent.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-sky">
                    Open WhatsApp
                  </a>
                </>
              ) : (
                "WhatsApp opened in a new tab — just press send."
              ))}
          </p>
        </div>
      </form>
    </>
  );
}
