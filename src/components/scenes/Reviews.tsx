"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { HiArrowLongLeft, HiArrowLongRight, HiStar } from "react-icons/hi2";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { advisor, googleRating, reviews } from "@/data/testimonials";
import { cn } from "@/lib/cn";

/**
 * Real Google reviews for TLC, shown verbatim, next to the advisor they name.
 * The portrait is a transparent cut-out, so it sits directly on the brand
 * panel rather than inside a photo box.
 */
export function Reviews() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduced = usePrefersReducedMotion();
  const active = reviews[index];

  const go = (next: number) => {
    setDirection(next > index ? 1 : -1);
    setIndex((next + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" className="bg-surface py-16 lg:py-section">
      <div className="shell">
        <div className="max-w-prose">
          <Eyebrow>Client reviews</Eyebrow>
          <h2 className="mt-5 font-display text-display-md font-light text-ink">
            What our clients <em className="italic text-azure-600">say.</em>
          </h2>
        </div>

        <div className="mt-10 overflow-hidden rounded-card bg-white shadow-card ring-1 ring-ink/5 lg:mt-14">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
            {/* Advisor */}
            <div className="relative flex items-end justify-center overflow-hidden bg-gradient-to-b from-azure-50 to-surface pt-8 lg:pt-12">
              <div className="relative h-56 w-full max-w-[18rem] lg:h-[26rem]">
                <Image
                  src={advisor.image}
                  alt={`${advisor.name}, ${advisor.title}`}
                  fill
                  sizes="(max-width: 1024px) 18rem, 30vw"
                  className="object-contain object-bottom"
                />
              </div>
              {/* Fades the cut-out into the panel so the caption sits on a clean
                  surface instead of on his trousers. */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface via-surface/90 to-transparent"
              />
              <div className="absolute inset-x-5 bottom-5">
                <p className="font-display text-xl text-ink">{advisor.name}</p>
                <p className="mt-1 text-[0.6875rem] uppercase tracking-[0.14em] text-azure-600">
                  {advisor.title}
                </p>
              </div>
            </div>

            {/* Review */}
            <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-12">
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={active.id}
                  initial={{ opacity: 0, x: reduced ? 0 : direction * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduced ? 0 : direction * -24 }}
                  transition={{ duration: reduced ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center gap-1" aria-label={`${active.rating} out of 5 stars`}>
                    {Array.from({ length: active.rating }).map((_, i) => (
                      <HiStar key={i} size={18} className="text-[#fbbc05]" aria-hidden />
                    ))}
                  </div>
                  <blockquote className="mt-5">
                    <p className="font-display text-lg font-light leading-relaxed text-ink sm:text-xl lg:text-2xl">
                      “{active.quote}”
                    </p>
                  </blockquote>
                  <figcaption className="mt-6 text-sm font-medium text-ink">
                    {active.reviewer}
                  </figcaption>
                </motion.figure>
              </AnimatePresence>

              <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-hairline pt-6">
                <a
                  href={googleRating.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 items-center gap-3 transition-opacity duration-300 hover:opacity-75"
                  aria-label={`See all ${googleRating.count} Google reviews for The Loan Connection`}
                >
                  <Image
                    src="/images/brand/google-logo.svg"
                    alt="Google"
                    width={22}
                    height={22}
                    className="h-5 w-5"
                  />
                  <span className="text-sm text-ink">
                    <span className="tabular font-medium">{googleRating.score}</span>
                    <span className="text-slateish"> · {googleRating.count} reviews</span>
                  </span>
                </a>

                <div className="flex items-center gap-4">
                  {/* The dot is 6px but the button is 44px: the hit area is
                      padding, so the target is thumb-sized without the visual
                      weight of one. */}
                  <div className="-mx-1.5 flex" role="tablist" aria-label="Reviews">
                    {reviews.map((r, i) => (
                      <button
                        key={r.id}
                        role="tab"
                        aria-selected={i === index}
                        aria-label={`Review ${i + 1} of ${reviews.length}`}
                        onClick={() => go(i)}
                        className="group/dot grid h-11 w-6 place-items-center"
                      >
                        <span
                          className={cn(
                            "h-1.5 rounded-full transition-all duration-500 ease-calm",
                            i === index ? "w-7 bg-ink" : "w-3 bg-hairline group-hover/dot:bg-slateish/50",
                          )}
                        />
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Nav label="Previous review" onClick={() => go(index - 1)}>
                      <HiArrowLongLeft size={18} />
                    </Nav>
                    <Nav label="Next review" onClick={() => go(index + 1)}>
                      <HiArrowLongRight size={18} />
                    </Nav>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Nav({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full text-ink ring-1 ring-inset ring-hairline transition-all duration-500 ease-calm hover:bg-surface hover:ring-ink/40"
    >
      {children}
    </button>
  );
}
