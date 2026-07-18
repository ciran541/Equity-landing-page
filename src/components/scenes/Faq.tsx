"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskLines } from "@/components/ui/Reveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { faqs } from "@/data/faqs";

/**
 * Scene 8. A minimal accordion: hairline rules, generous rhythm, one item open
 * at a time so the section never sprawls.
 */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduced = usePrefersReducedMotion();

  return (
    <section id="faq" className="bg-surface py-16 lg:py-section">
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Questions</Eyebrow>
          <MaskLines
            as="h2"
            className="mt-7 font-display text-display-md font-light text-ink"
            lines={["Answered", <em key="e" className="italic text-azure-600">plainly.</em>]}
          />
          <p className="mt-7 max-w-sm text-base leading-relaxed text-slateish">
            If something here does not address your position, an advisor will — without a pitch
            attached.
          </p>
        </div>

        <div>
          <ul className="border-t border-hairline">
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <li key={faq.q} className="border-b border-hairline">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-trigger-${i}`}
                      className="group flex w-full items-start justify-between gap-8 py-7 text-left"
                    >
                      <span className="font-display text-xl font-light text-ink transition-colors duration-500 group-hover:text-azure-600 sm:text-2xl">
                        {faq.q}
                      </span>
                      {/* Plus that becomes a minus — rotation only, no bounce. */}
                      <span
                        aria-hidden
                        className="relative mt-2.5 grid h-5 w-5 shrink-0 place-items-center"
                      >
                        <span className="absolute h-px w-4 bg-ink" />
                        <span
                          className="absolute h-px w-4 bg-ink transition-transform duration-500 ease-calm"
                          style={{ transform: `rotate(${isOpen ? 0 : 90}deg)` }}
                        />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: reduced ? 0 : 0.6,
                          ease: [0.22, 1, 0.36, 1],
                          opacity: { duration: reduced ? 0 : 0.4 },
                        }}
                        className="overflow-hidden"
                      >
                        {/* whitespace-pre-line preserves the blank line in
                            multi-paragraph answers without needing markup. */}
                        <p className="max-w-prose whitespace-pre-line pb-8 pr-10 text-base leading-relaxed text-slateish">
                          {faq.a}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
