"use client";

import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskLines, Reveal } from "@/components/ui/Reveal";
import { useGsapScope } from "@/hooks/useGsapScope";
import { advantages } from "@/data/advantages";
import { advisor } from "@/data/testimonials";
import { site } from "@/data/site";

/**
 * Scene 6. Authority stated in prose, on a rule-separated editorial list.
 * No icon grid — six little glyphs would undercut every claim on the page.
 */
export function WhyTLC() {
  const ref = useGsapScope<HTMLDivElement>(({ scope, gsap }) => {
    gsap.fromTo(
      scope.querySelectorAll("[data-advantage]"),
      { autoAlpha: 0, y: 22 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.09,
        scrollTrigger: { trigger: scope, start: "top 80%", once: true },
      },
    );
  });

  return (
    <section id="about" className="bg-white py-16 lg:py-section">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <Eyebrow>Why The Loan Connection</Eyebrow>
            <MaskLines
              as="h2"
              className="mt-5 font-display text-display-md font-light text-ink lg:text-display-lg"
              lines={["We are not", <em key="e" className="italic text-azure-600">a lender.</em>]}
            />
          </div>
          <Reveal className="max-w-prose lg:pb-3">
            <p className="text-lg leading-relaxed text-slateish">
              That distinction is the whole point. A bank can only offer you its own product. We
              hold no book, carry no quota, and have nothing to place. We compare {site.bankCount}+
              banks and tell you which one is right — including when the answer is that none of them
              are, and you should do nothing at all.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="mt-16 grid gap-x-16 gap-y-14 lg:mt-24 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Editorial list */}
          <ul className="border-t border-hairline">
            {advantages.map((item) => (
              <li
                key={item.id}
                data-advantage
                className="group grid gap-x-10 gap-y-3 border-b border-hairline py-9 sm:grid-cols-[1fr_auto] sm:items-start"
              >
                <div className="max-w-prose">
                  <h3 className="font-display text-display-sm font-light text-ink">
                    {item.headline}
                  </h3>
                  <p className="mt-3.5 text-base leading-relaxed text-slateish">{item.copy}</p>
                </div>

                {item.figure ? (
                  <div className="shrink-0 text-left sm:text-right">
                    <span className="tabular block font-display text-4xl font-light text-azure-600">
                      {item.figure}
                    </span>
                    <span className="mt-1.5 block text-[0.625rem] uppercase tracking-[0.16em] text-slateish">
                      {item.figureLabel}
                    </span>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>

          {/* Pull quote on the brand mark — no stock photography stands in for
              a claim this page can make in words. */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-card bg-ink p-8 shadow-card lg:p-10">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-azure/10 blur-3xl"
              />
              <Image
                src="/images/brand/tlc-square.png"
                alt=""
                width={64}
                height={64}
                className="relative h-12 w-12 rounded-lg"
              />
              <blockquote className="relative mt-7">
                <p className="font-display text-xl font-light italic leading-snug text-white lg:text-2xl">
                  “Every bank on our panel pays us the same. So our advice costs you nothing — and
                  owes them nothing.”
                </p>
              </blockquote>
              <div className="relative mt-8 border-t border-white/10 pt-6">
                <p className="text-sm font-medium text-white">{advisor.name}</p>
                <p className="mt-1 text-xs text-white/50">{advisor.title}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
