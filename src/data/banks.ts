export type Bank = { name: string; logo: string };

/**
 * Panel logos as supplied by TLC. These are the nine marks we hold artwork
 * for; the panel itself is larger (see `site.bankCount`).
 */
export const banks: Bank[] = [
  { name: "DBS", logo: "/images/banks/dbs.svg" },
  { name: "OCBC", logo: "/images/banks/ocbc.svg" },
  { name: "CIMB", logo: "/images/banks/cimb.svg" },
  { name: "HSBC", logo: "/images/banks/hsbc.svg" },
  { name: "Citibank", logo: "/images/banks/citibank.svg" },
  { name: "Bank of China", logo: "/images/banks/boc.svg" },
  { name: "Maybank", logo: "/images/banks/maybank.svg" },
  { name: "Hong Leong Finance", logo: "/images/banks/hong-leong-finance.svg" },
  { name: "RHB", logo: "/images/banks/rhb.svg" },
];

/** Selectable in the enquiry form — mirrors TLC's existing intake list. */
export const currentBanks = [
  "DBS",
  "OCBC",
  "UOB",
  "Maybank",
  "Standard Chartered",
  "HSBC",
  "Bank of China",
  "RHB",
  "Citibank",
  "Hong Leong Finance",
  "Others",
  "Not applicable",
] as const;
