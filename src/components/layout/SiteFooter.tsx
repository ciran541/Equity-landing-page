import Link from "next/link";
import Image from "next/image";
import { HiOutlinePhone } from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import { site, nav } from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-white">
      <div className="shell py-20 lg:py-28">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Identity */}
          <div className="max-w-sm">
            <Image
              src="/images/brand/tlc-logo.png"
              alt={site.name}
              width={430}
              height={160}
              className="h-11 w-auto"
            />
            <p className="mt-5 text-sm leading-relaxed text-slateish">
              An independent mortgage consultancy in Singapore, comparing home loan and equity
              solutions across {site.bankCount}+ banks.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-eyebrow font-medium uppercase text-slateish">Contact</h2>
            <ul className="mt-6 space-y-3.5 text-sm">
              <li>
                <a
                  href={site.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[2.75rem] items-center gap-2 text-ink transition-colors duration-300 hover:text-azure-600 sm:min-h-0"
                >
                  <FaWhatsapp size={16} className="text-[#25D366]" />
                  WhatsApp · {site.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.phoneHref}
                  className="inline-flex min-h-[2.75rem] items-center gap-2 text-ink transition-colors duration-300 hover:text-azure-600 sm:min-h-0"
                >
                  <HiOutlinePhone size={16} className="text-slateish" />
                  Call · {site.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="inline-flex min-h-[2.75rem] items-center text-ink transition-colors duration-300 hover:text-azure-600 sm:min-h-0"
                >
                  {site.contact.email}
                </a>
              </li>
              <li className="pt-1 leading-relaxed text-slateish">{site.contact.address}</li>
            </ul>
          </div>

          {/* Navigate */}
          <div>
            <h2 className="text-eyebrow font-medium uppercase text-slateish">Explore</h2>
            <ul className="mt-6 space-y-3.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[2.75rem] items-center text-ink transition-colors duration-300 hover:text-azure-600 sm:min-h-0"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Licensing */}
        <div className="mt-20 border-t border-hairline pt-10">
          <p className="max-w-3xl text-xs leading-relaxed text-slateish">{site.licensing.note}</p>
          <div className="mt-8 flex flex-col gap-3 text-xs text-slateish sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {site.legalName}. All rights reserved.
            </p>
            <p className="text-slateish/70">
              Rates and figures shown are indicative and subject to bank approval.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
