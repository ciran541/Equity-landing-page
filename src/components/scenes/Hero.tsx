"use client";

import Image from "next/image";
import { HiStar } from "react-icons/hi2";
import { EnquiryForm } from "./EnquiryForm";
import { useGsapScope } from "@/hooks/useGsapScope";
import { advisor, googleRating } from "@/data/testimonials";
import { site } from "@/data/site";

const trust = [
  { value: `${site.bankCount}+`, label: "Banks compared" },
  { value: "$0", label: "Brokerage fees" },
  { value: site.homeownersAssisted, label: "Homeowners assisted" },
];

/**
 * Scene 1 — headline plus the form, above the fold.
 *
 * Paid social traffic arrives with intent already primed by the ad and almost
 * always on a phone. So the running order on mobile is: proposition, rating,
 * form — nothing else competes before the visitor can act. The advisor portrait
 * is desktop-only, where there is spare column width to put a face to the form
 * without pushing it down.
 */
export function Hero() {
  const ref = useGsapScope<HTMLElement>(({ scope, gsap }) => {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .fromTo(
        scope.querySelectorAll("[data-mask-inner]"),
        { yPercent: 105 },
        { yPercent: 0, duration: 1.1, stagger: 0.08 },
        0.1,
      )
      .fromTo(
        scope.querySelectorAll("[data-hero-fade]"),
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07 },
        0.35,
      );
  });

  return (
    <section ref={ref} id="top" className="relative overflow-hidden bg-white pt-[var(--header-h)]">
      {/* Brand wash behind the form column — desktop only. On a phone the
          column stack put its edge across the headline, which read as a seam
          rather than a wash. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-l from-surface to-white lg:block"
      />

      {/*
        On mobile this is one ordered column: proposition, rating, FORM, then
        proof. `contents` dissolves the text wrapper so its children can be
        ordered around the form; at lg the wrapper becomes a real grid column
        again and source order applies.
      */}
      <div className="shell relative flex flex-col gap-6 py-6 lg:grid lg:items-start lg:gap-x-16 lg:gap-y-0 lg:py-16 lg:[grid-template-columns:1fr_minmax(26rem,30rem)]">
        {/* Proposition */}
        <div className="contents lg:block lg:pt-10">
          <h1 className="order-1 font-display text-display-xl font-light text-ink lg:order-none">
            <span className="mask-line">
              <span data-mask-inner className="block">
                Unlock the wealth
              </span>
            </span>
            <span className="mask-line">
              <span data-mask-inner className="block">
                already built into
              </span>
            </span>
            <span className="mask-line">
              <span data-mask-inner className="block italic text-azure-600">
                your home.
              </span>
            </span>
          </h1>

          <p
            data-hero-fade
            className="order-2 max-w-prose text-pretty text-base leading-relaxed text-slateish lg:order-none lg:mt-7 lg:text-lg"
          >
            Draw on the capital your property has already built — at mortgage rates, without selling
            or moving.
          </p>

          {/* Rating sits directly above the form: the last thing read before acting. */}
          <a
            data-hero-fade
            href={googleRating.href}
            target="_blank"
            rel="noopener noreferrer"
            className="order-3 inline-flex h-11 w-fit items-center gap-3 rounded-full bg-white px-4 shadow-card ring-1 ring-hairline transition-shadow duration-500 ease-calm hover:shadow-lift lg:order-none lg:mt-6"
          >
            <Image src="/images/brand/google-logo.svg" alt="Google" width={20} height={20} className="h-5 w-5" />
            <span className="flex items-center gap-1" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <HiStar key={i} size={15} className="text-[#fbbc05]" />
              ))}
            </span>
            <span className="text-sm text-ink">
              <span className="tabular font-medium">{googleRating.score}</span>
              <span className="text-slateish"> · {googleRating.count} reviews</span>
            </span>
          </a>

          {/* Proof sits *below* the form on mobile — it supports the decision,
              it should not delay reaching it. */}
          <dl
            data-hero-fade
            className="order-5 grid grid-cols-3 gap-4 border-t border-hairline pt-6 lg:order-none lg:mt-10 lg:gap-8"
          >
            {trust.map((item) => (
              <div key={item.label}>
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="tabular block font-display text-xl font-light text-ink lg:text-2xl">
                    {item.value}
                  </span>
                  <span className="mt-1 block text-[0.625rem] uppercase tracking-[0.1em] text-slateish lg:text-xs">
                    {item.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          {/* Advisor — desktop only, so it never displaces the form on a phone. */}
          <div data-hero-fade className="order-6 mt-10 hidden items-center gap-4 lg:order-none lg:flex">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-surface ring-1 ring-hairline">
              <Image src={advisor.avatar} alt={advisor.name} fill sizes="64px" className="object-cover" />
            </div>
            <div>
              <p className="text-sm font-medium text-ink">{advisor.name}</p>
              <p className="text-xs text-slateish">{advisor.title}</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div data-hero-fade className="order-4 lg:order-none lg:pt-4">
          <EnquiryForm id="enquire" />
        </div>
      </div>
    </section>
  );
}
