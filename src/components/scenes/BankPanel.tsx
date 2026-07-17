"use client";

import Image from "next/image";
import { banks } from "@/data/banks";
import { site } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Authority strip, directly beneath the form.
 *
 * The marquee is CSS-only and duplicated once for a seamless loop. It pauses on
 * hover and stops entirely under reduced motion, where it becomes a plain wrap
 * — a moving logo wall is decoration, and decoration is the first thing that
 * should yield.
 */
export function BankPanel() {
  const reduced = usePrefersReducedMotion();
  const track = reduced ? banks : [...banks, ...banks];

  return (
    <section aria-labelledby="panel-heading" className="border-y border-hairline bg-white py-10 lg:py-14">
      <div className="shell">
        <h2
          id="panel-heading"
          className="text-center text-[0.6875rem] uppercase tracking-[0.18em] text-slateish"
        >
          We compare {site.bankCount}+ banks — you deal with one advisor
        </h2>
      </div>

      <div
        className={
          reduced
            ? "shell mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-6"
            : "group relative mt-7 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        }
      >
        <ul
          className={
            reduced
              ? "contents"
              : "flex w-max animate-marquee items-center gap-12 pr-12 group-hover:[animation-play-state:paused] sm:gap-16 sm:pr-16"
          }
        >
          {track.map((bank, i) => (
            <li key={`${bank.name}-${i}`} className="shrink-0" aria-hidden={!reduced && i >= banks.length}>
              {/*
                Eager, deliberately. These SVGs bypass the image optimizer
                (next/image passes SVG through untouched), so lazy-loading buys
                nothing — and the duplicated half of the track sits off-screen,
                so it would still be unloaded when the marquee slides it into
                view, flashing gaps mid-scroll.
              */}
              <Image
                src={bank.logo}
                alt={i < banks.length ? bank.name : ""}
                width={120}
                height={40}
                loading="eager"
                className="h-7 w-auto object-contain opacity-70 transition-opacity duration-500 hover:opacity-100 sm:h-8"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
