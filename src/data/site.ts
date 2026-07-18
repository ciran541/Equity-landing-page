/**
 * Single source of truth for company facts, contact details and legal copy.
 * Placeholder values are marked so they can be swapped without touching UI.
 */
export const site = {
  name: "The Loan Connection",
  shortName: "TLC",
  // No trailing period: the copyright line appends one. Unverified — confirm the
  // registered entity name before launch.
  legalName: "The Loan Connection Pte Ltd",
  positioning: "Independent mortgage consultancy",
  url: "https://theloanconnection.com.sg",
  description:
    "An independent Singapore mortgage consultancy. We compare home equity loan solutions across 16+ banks so you can unlock the wealth already built into your property.",
  bankCount: 16,
  homeownersAssisted: "4,000+",
  contact: {
    phone: "+65 8138 5611",
    phoneHref: "tel:+6581385611",
    // Same number as WhatsApp. wa.me wants digits only, no "+" or spaces.
    // The prefilled text drops the visitor straight into a started conversation.
    whatsappHref:
      "https://wa.me/6581385611?text=Hi%20TLC%2C%20I%27d%20like%20to%20ask%20about%20a%20home%20equity%20loan.",
    email: "hello@theloanconnection.com.sg",
    address: "1 Fullerton Rd, #02-01, Singapore 049213",
  },
  licensing: {
    note: "The Loan Connection is an independent mortgage consultancy. We are not a lender. All loans are underwritten and granted by the respective banks, subject to their credit assessment and prevailing MAS regulations.",
  },
  trust: [
    "No brokerage fees",
    `${16}+ bank panel`,
    "No obligation",
  ],
} as const;

/**
 * Footer links only. The header carries no navigation — on a paid landing page
 * every nav item is an exit from the one action that matters.
 */
export const nav = [
  { label: "Why unlock equity", href: "#reasons" },
  { label: "Equity calculator", href: "#calculator" },
  { label: "How it works", href: "#process" },
  { label: "Why TLC", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
] as const;
