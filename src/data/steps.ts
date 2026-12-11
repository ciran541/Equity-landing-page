export type Step = { when: string; title: string; copy: string };

export const steps: Step[] = [
  {
    when: "Within 1 business day",
    title: "Dexter gets in touch",
    copy: "He’ll ask what the money is for and check your numbers. It’s free, and you can stop there.",
  },
  {
    when: "That first week",
    title: "We go to the banks",
    copy: "We compare 16+ of them and show you the offers. You choose, we handle the application.",
  },
  {
    when: "About 5 working days",
    title: "The bank approves",
    copy: "That’s the usual wait once your application is in. Then you sign the letter of offer.",
  },
  {
    when: "Within about a month",
    title: "Cash reaches your account",
    copy: "Counted from the day the loan is disbursed.",
  },
];
