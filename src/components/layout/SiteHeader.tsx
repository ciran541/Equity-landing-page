import Image from "next/image";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { site, whatsappMessages } from "@/data/site";

/** Logo and WhatsApp. No menu: on an ad landing page every link is a way out. */
export function SiteHeader() {
  return (
    <header className="bg-white">
      <div className="shell flex h-16 items-center lg:h-[5.5rem] justify-between gap-4">
        <Image
          src="/images/brand/tlc-logo-full.png"
          alt={site.name}
          width={466}
          height={217}
          priority
          className="h-12 w-auto lg:h-[4.25rem]"
        />
        <WhatsAppLink
          message={whatsappMessages.general}
          iconSize={20}
          className="flex h-11 items-center gap-2 font-semibold hover:underline"
        >
          <span className="sm:hidden">WhatsApp us</span>
          <span className="hidden sm:inline">{site.contact.phone}</span>
        </WhatsAppLink>
      </div>
    </header>
  );
}
