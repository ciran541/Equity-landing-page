"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

/**
 * Deliberately stripped for paid traffic: the real TLC logo, a tap-to-call, and
 * nothing else. Site navigation would only offer exits from a page whose single
 * job is the form.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ease-calm",
        scrolled ? "border-hairline bg-white/90 backdrop-blur-xl" : "border-transparent bg-white",
      )}
    >
      <div className="shell flex h-[var(--header-h)] items-center justify-between gap-4">
        <Link href="#top" aria-label={`${site.name} — home`} className="flex h-11 shrink-0 items-center">
          <Image
            src="/images/brand/tlc-logo.png"
            alt={site.name}
            width={430}
            height={160}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={site.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Message ${site.name} on WhatsApp`}
            className="flex h-11 items-center gap-2 rounded-full px-3 text-sm text-ink transition-colors duration-300 hover:bg-surface sm:px-4"
          >
            <FaWhatsapp size={18} className="text-[#25D366]" />
            <span className="hidden sm:inline">{site.contact.phone}</span>
          </a>
          <a
            href="#enquire"
            className="flex h-11 items-center rounded-full bg-ink px-4 text-sm font-medium text-white transition-all duration-500 ease-calm hover:bg-ink-700 sm:px-6"
          >
            Check my equity
          </a>
        </div>
      </div>
    </header>
  );
}
