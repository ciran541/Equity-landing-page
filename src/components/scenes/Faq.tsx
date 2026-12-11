import { HiPlus } from "react-icons/hi2";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { faqs } from "@/data/faqs";
import { whatsappMessages } from "@/data/site";

export function Faq() {
  return (
    <section className="pb-16 lg:pb-24">
      <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <h2 className="text-title font-extrabold">Questions people ask us</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">Yours not here?</p>
          <WhatsAppLink
            message={whatsappMessages.general}
            className="inline-flex min-h-[2.75rem] items-center gap-2 text-lg font-bold underline underline-offset-4"
          >
            Ask on WhatsApp
          </WhatsAppLink>
        </div>
        <div className="border-t-2 border-ink">
          {faqs.map((faq) => (
            <details key={faq.q} name="faq" className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold leading-snug">
                {faq.q}
                <HiPlus aria-hidden className="shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-[40rem] pb-6 pr-10 leading-relaxed text-ink-soft">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
