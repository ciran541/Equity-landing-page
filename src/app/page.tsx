import { Banks } from "@/components/scenes/Banks";
import { Closing } from "@/components/scenes/Closing";
import { Faq } from "@/components/scenes/Faq";
import { Hero } from "@/components/scenes/Hero";
import { HomeValue } from "@/components/scenes/HomeValue";
import { Reviews } from "@/components/scenes/Reviews";
import { Timeline } from "@/components/scenes/Timeline";
import { Uses } from "@/components/scenes/Uses";
import { faqs } from "@/data/faqs";
import { site } from "@/data/site";
import { googleRating } from "@/data/testimonials";

/** Ad traffic acts or leaves early, so the form leads and each section below answers one doubt. */
export default function Home() {
  return (
    <>
      <StructuredData />
      <Hero />
      <Banks />
      <HomeValue />
      <Uses />
      <Reviews />
      <Timeline />
      <Faq />
      <Closing />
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
        url: site.url,
        logo: `${site.url}/images/brand/tlc-logo-full.png`,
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
