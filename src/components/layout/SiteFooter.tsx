import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { site, whatsappMessages } from "@/data/site";

const link = "inline-flex min-h-[2.75rem] items-center gap-2 underline-offset-4 hover:underline";

export function SiteFooter() {
  return (
    // Bottom padding clears the sticky bar on phones.
    <footer className="bg-white pb-28 pt-10 text-[0.9375rem] lg:pb-12">
      <div className="shell">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-1">
          <WhatsAppLink message={whatsappMessages.general} className={link}>
            WhatsApp
          </WhatsAppLink>
          <a href={site.contact.phoneHref} className={link}>
            {site.contact.phone}
          </a>
          <a href={`mailto:${site.contact.email}`} className={link}>
            {site.contact.email}
          </a>
          <span className="py-2">{site.contact.address}</span>
        </div>
        <p className="mt-6 max-w-[56rem] text-[0.8125rem] leading-relaxed text-ink-soft">
          {site.disclaimer}
        </p>
        <p className="mt-4 text-[0.8125rem] text-ink-soft">
          © {new Date().getFullYear()} {site.name} ·{" "}
          <a href={site.privacyHref} target="_blank" rel="noopener noreferrer" className="underline">
            Privacy policy
          </a>
        </p>
      </div>
    </footer>
  );
}
