"use client";

import { HiOutlineCheckCircle } from "react-icons/hi2";
import { EnquiryForm } from "./EnquiryForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskLines } from "@/components/ui/Reveal";
import { site } from "@/data/site";

/**
 * Scene 9. The same form as the hero, for visitors who scrolled the whole page
 * before deciding.
 *
 * It is a second instance rather than a link back to the top: sending someone
 * who has just finished reading back up nine sections is friction at precisely
 * the moment intent peaks. `EnquiryForm` takes an id so both instances can
 * coexist without colliding.
 */
export function FinalCta() {
  return (
    <section id="start" className="relative overflow-hidden bg-ink py-16 text-white lg:py-section">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[10%] top-[-20%] h-[36rem] w-[36rem] animate-sheen-drift rounded-full bg-azure/10 blur-[130px]"
      />

      <div className="shell relative grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_minmax(26rem,30rem)] lg:items-center">
        <div>
          <Eyebrow tone="light">Start here</Eyebrow>
          <MaskLines
            as="h2"
            className="mt-6 font-display text-display-md font-light lg:text-display-lg"
            lines={[
              "Let's discover",
              "how much equity",
              <em key="e" className="italic text-azure-400">
                your property could unlock.
              </em>,
            ]}
          />
          <p className="mt-6 max-w-prose text-base leading-relaxed text-white/60 lg:mt-8 lg:text-lg">
            A single conversation, no obligation, and a clear number at the end of it. If the answer
            is that you should do nothing, we will tell you that too.
          </p>

          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-7 lg:mt-12">
            {site.trust.map((item) => (
              <div key={item} className="flex items-center gap-2.5">
                <HiOutlineCheckCircle size={17} className="text-azure-400" />
                <dt className="sr-only">Assurance</dt>
                <dd className="text-sm text-white/70">{item}</dd>
              </div>
            ))}
          </dl>
        </div>

        <EnquiryForm id="enquire-footer" />
      </div>
    </section>
  );
}
