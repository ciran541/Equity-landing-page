"use client";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskLines, Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

/**
 * Scene 6. A single, plainly stated positioning: an independent brokerage, not
 * a lender. Stated in prose — the trust figures already live in the hero, so
 * this section makes the argument rather than repeating the stats.
 */
export function WhyTLC() {
  return (
    <section id="about" className="bg-white py-16 lg:py-section">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <Eyebrow>Why The Loan Connection</Eyebrow>
            <MaskLines
              as="h2"
              className="mt-5 font-display text-display-md font-light text-ink lg:text-display-lg"
              lines={[
                "We are a",
                <em key="m" className="italic text-azure-600">
                  mortgage
                </em>,
                <em key="b" className="italic text-azure-600">
                  brokerage.
                </em>,
              ]}
            />
          </div>
          <Reveal className="max-w-prose lg:pb-3">
            <p className="text-base leading-relaxed text-slateish lg:text-lg">
              Unlike a bank, we&rsquo;re not limited to a single lender&rsquo;s products. As an
              independent mortgage brokerage, we compare rates and packages across {site.bankCount}+
              banks to recommend the solution that&rsquo;s best for you. If refinancing or changing
              your loan isn&rsquo;t in your best interest, we&rsquo;ll tell you that too.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
