import { Hero } from "@/components/scenes/Hero";
import { BankPanel } from "@/components/scenes/BankPanel";
import { UnlockReasons } from "@/components/scenes/UnlockReasons";
import { EquityCalculator } from "@/components/scenes/EquityCalculator";
import { HowItWorks } from "@/components/scenes/HowItWorks";
import { WhyTLC } from "@/components/scenes/WhyTLC";
import { Reviews } from "@/components/scenes/Reviews";
import { Faq } from "@/components/scenes/Faq";
import { FinalCta } from "@/components/scenes/FinalCta";
import { faqs } from "@/data/faqs";
import { googleRating } from "@/data/testimonials";
import { site } from "@/data/site";

/**
 * Paid-social running order.
 *
 * The form is the first thing on the page, not the last: traffic arrives from a
 * Meta ad already primed, so the page opens with the action and then earns the
 * scroll. Everything below is for the visitor who wants proof before acting —
 * bank panel, purpose, a live figure, the process, the firm, real reviews,
 * objections — and ends on the same form.
 */
export default function Home() {
  return (
    <>
      <StructuredData />
      <Hero />
      <BankPanel />
      <UnlockReasons />
      <EquityCalculator />
      <HowItWorks />
      <WhyTLC />
      <Reviews />
      <Faq />
      <FinalCta />
    </>
  );
}

function StructuredData() {
  const json = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FinancialService",
        "@id": `${site.url}/#organisation`,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        logo: `${site.url}/images/brand/tlc-logo.png`,
        description: site.description,
        areaServed: { "@type": "Country", name: "Singapore" },
        telephone: site.contact.phone,
        email: site.contact.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.contact.address,
          addressCountry: "SG",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: googleRating.score,
          reviewCount: googleRating.count,
          bestRating: "5",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />;
}
