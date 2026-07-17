"use client";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskLines, Reveal } from "@/components/ui/Reveal";
import { useGsapScope } from "@/hooks/useGsapScope";
import { reasons } from "@/data/reasons";

/**
 * Scene 3. Real objectives, not product features.
 *
 * Carried by typography and a hairline rule rather than photography: stock
 * imagery here would be decoration standing in for meaning, and the brief is
 * explicit that only real assets belong on the page.
 */
export function UnlockReasons() {
  const ref = useGsapScope<HTMLUListElement>(({ scope, gsap }) => {
    gsap.fromTo(
      scope.querySelectorAll("[data-reason-card]"),
      { autoAlpha: 0, y: 26 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: scope, start: "top 82%", once: true },
      },
    );
  });

  return (
    <section id="reasons" className="bg-white py-16 lg:py-section">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <Eyebrow>Why homeowners unlock</Eyebrow>
            <MaskLines
              as="h2"
              className="mt-5 font-display text-display-md font-light text-ink lg:text-display-lg"
              lines={["Nobody wants", <em key="e" className="italic text-azure-600">a loan.</em>]}
            />
          </div>
          <Reveal className="max-w-prose lg:pb-3">
            <p className="text-base leading-relaxed text-slateish lg:text-lg">
              They want the extension built, the business funded, the fees paid, the debt gone. The
              facility is only the instrument. These are the objectives our clients actually bring
              us — and each one implies a different structure.
            </p>
          </Reveal>
        </div>

        <ul ref={ref} className="mt-10 grid gap-px overflow-hidden rounded-card bg-hairline sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {reasons.map(({ id, title, copy, note, Icon }) => (
            <li
              key={id}
              data-reason-card
              className="group relative bg-white p-7 transition-colors duration-700 ease-calm hover:bg-surface lg:p-9"
            >
              <Icon size={26} className="text-azure-600" aria-hidden />
              <h3 className="mt-5 font-display text-xl font-light text-ink lg:text-2xl">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slateish">{copy}</p>
              <p className="mt-5 flex items-center gap-2.5 text-[0.625rem] uppercase tracking-[0.14em] text-slateish/80">
                <span aria-hidden className="h-px w-4 bg-azure transition-all duration-700 ease-calm group-hover:w-7" />
                {note}
              </p>
            </li>
          ))}

          {/* Fills the grid's last cell instead of leaving a hole. */}
          <li className="relative hidden bg-ink p-7 lg:block lg:p-9">
            <p className="font-display text-xl font-light text-white lg:text-2xl">
              Not sure which applies to you?
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              That is the conversation. Tell us the objective and we will tell you whether equity is
              the right instrument — or whether it isn't.
            </p>
            <a
              href="#enquire"
              className="mt-6 inline-flex text-sm text-azure-400 underline-offset-4 hover:underline"
            >
              Check my equity →
            </a>
          </li>
        </ul>

        <Reveal className="mt-8">
          <p className="max-w-prose text-xs leading-relaxed text-slateish lg:text-sm">
            One constraint worth knowing early: funds from an equity term loan cannot be used to buy
            another residential property in Singapore. If that is your objective, say so at the
            outset — the structure is different, and we will plan for it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
