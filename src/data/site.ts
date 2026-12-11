/** Single source of truth for company facts, contact details and legal copy. */

const PHONE_DIGITS = "6581385611";

/** wa.me wants digits only. The prefilled text starts the conversation for them. */
export const whatsappHref = (message: string) =>
  `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(message)}`;

export const site = {
  name: "The Loan Connection",
  url: "https://theloanconnection.com.sg",
  description:
    "Own a condo, EC or landed home in Singapore? See how much you could borrow against it in about a minute. The Loan Connection compares 16+ banks for you, free.",
  bankCount: 16,
  contact: {
    phone: "+65 8138 5611",
    phoneHref: `tel:+${PHONE_DIGITS}`,
    email: "hello@theloanconnection.com.sg",
    address: "1 Fullerton Rd, #02-01, Singapore 049213",
  },
  privacyHref: "https://theloanconnection.com.sg/privacy-policy/",
  disclaimer:
    "The Loan Connection is an independent mortgage consultancy, not a lender. Loans are granted by the banks, subject to their credit assessment and prevailing MAS regulations. Figures on this page are estimates, not an offer of credit. An equity loan is secured against your property.",
} as const;

export const whatsappMessages = {
  general: "Hi TLC, I'd like to ask about a home equity loan.",
  hdb: "Hi TLC, I own an HDB flat and would like to check if I can pay less on my home loan.",
  submitted: "Hi Dexter, I just sent my details on your home equity page.",
} as const;
