export type Step = {
  index: string;
  title: string;
  copy: string;
  meta: string;
};

export const steps: Step[] = [
  {
    index: "01",
    title: "Consultation",
    copy: "We start with your objective, not a product. What the capital is for shapes the structure, the tenure and the lender.",
    meta: "45 minutes · no obligation",
  },
  {
    index: "02",
    title: "We compare 16+ banks",
    copy: "We place your profile against the full panel, including rates that are never published. You see the workings, not just the winner.",
    meta: "Indicative terms within 24 hours",
  },
  {
    index: "03",
    title: "Application",
    copy: "We assemble the file, pre-empt the credit questions, and submit to the lender whose criteria you actually fit.",
    meta: "We handle the paperwork",
  },
  {
    index: "04",
    title: "Approval",
    copy: "Valuation is instructed and the letter of offer is issued. We read it with you, clause by clause.",
    meta: "Typically 2–3 weeks",
  },
  {
    index: "05",
    title: "Funds released",
    copy: "The facility is drawn down and the capital is yours — held against an asset you already own.",
    meta: "Equity, unlocked",
  },
];
