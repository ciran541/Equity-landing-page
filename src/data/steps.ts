export type Step = {
  index: string;
  title: string;
  copy: string;
  /** Optional small-caps line beneath the step. Omitted on most steps. */
  meta?: string;
};

export const steps: Step[] = [
  {
    index: "01",
    title: "Consultation",
    copy: "We provide a complimentary consultation without obligation, where we will analyze and make a suitable recommendation based off the circumstances surrounding your situation.",
  },
  {
    index: "02",
    title: "We compare 16+ banks",
    copy: "You will always get the most competitive offer available in the market.",
  },
  {
    index: "03",
    title: "Application & Approval",
    copy: "Upon completion of application, typical turnaround is around 5 working days for loan approval.",
  },
  {
    index: "04",
    title: "Funds released",
    copy: "Upon acceptance of the letter of offer, you can expect the funds to reach you within 1 month after loan disbursement.",
    meta: "Equity, unlocked",
  },
];
