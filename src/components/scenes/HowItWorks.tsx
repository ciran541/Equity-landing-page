"use client";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskLines } from "@/components/ui/Reveal";
import { useGsapScope } from "@/hooks/useGsapScope";
import { steps } from "@/data/steps";

/**
 * Scene 5. The connecting line draws itself as the visitor scrolls, and each
 * step settles in as its node is reached — progress made legible rather than
 * decorated.
 */
export function HowItWorks() {
  const ref = useGsapScope<HTMLDivElement>(({ scope, gsap }) => {
    // The rule fills in step with scroll position.
    gsap.fromTo(
      scope.querySelector("[data-timeline-progress]"),
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: scope,
          start: "top 62%",
          end: "bottom 78%",
          scrub: 0.6,
        },
      },
    );

    scope.querySelectorAll<HTMLElement>("[data-step]").forEach((step) => {
      gsap.fromTo(
        step,
        { autoAlpha: 0, y: 26 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: step, start: "top 82%", once: true },
        },
      );

      gsap.fromTo(
        step.querySelector("[data-node]"),
        { scale: 0.4, backgroundColor: "#E7EAEF" },
        {
          scale: 1,
          backgroundColor: "#03A9E7",
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: step, start: "top 72%", once: true },
        },
      );
    });
  });

  return (
    <section id="process" className="bg-surface py-16 lg:py-section">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <Eyebrow>How it works</Eyebrow>
            <MaskLines
              as="h2"
              className="mt-5 font-display text-display-md font-light text-ink lg:text-display-lg"
              lines={["From question", <em key="e" className="italic text-azure-600">to capital.</em>]}
            />
          </div>
          <p className="max-w-prose text-base leading-relaxed text-slateish lg:pb-3 lg:text-lg">
            Five steps, roughly four to six weeks, and one point of contact throughout. You will
            never be handed to a queue or asked to re-explain your objective.
          </p>
        </div>

        <div ref={ref} className="relative mt-10 lg:mt-24">
          {/* Rail */}
          <div
            aria-hidden
            className="absolute bottom-0 left-[11px] top-2 w-px bg-hairline lg:left-1/2 lg:-translate-x-1/2"
          >
            <div
              data-timeline-progress
              className="h-full w-full origin-top bg-gradient-to-b from-azure via-azure-600 to-ink"
            />
          </div>

          <ol className="space-y-12 lg:space-y-0">
            {steps.map((step, i) => (
              <li
                key={step.index}
                data-step
                className="relative pl-12 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0"
              >
                {/* Node */}
                <span
                  aria-hidden
                  data-node
                  className="absolute left-0 top-2 h-[23px] w-[23px] rounded-full bg-azure ring-4 ring-surface lg:left-1/2 lg:-translate-x-1/2"
                />

                {/* Alternating sides on desktop; single column on mobile. */}
                <div
                  className={
                    i % 2 === 0
                      ? "lg:col-start-1 lg:pb-20 lg:pr-16 lg:text-right"
                      : "lg:col-start-2 lg:pb-20 lg:pl-16"
                  }
                >
                  <span className="tabular font-display text-sm text-azure-600">{step.index}</span>
                  <h3 className="mt-2 font-display text-display-sm font-light text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-slateish lg:inline-block">
                    {step.copy}
                  </p>
                  <p className="mt-4 text-[0.6875rem] uppercase tracking-[0.16em] text-slateish/70">
                    {step.meta}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
