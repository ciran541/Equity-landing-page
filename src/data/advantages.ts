import { site } from "./site";

export type Advantage = {
  id: string;
  headline: string;
  copy: string;
  figure?: string;
  figureLabel?: string;
};

export const advantages: Advantage[] = [
  {
    id: "independent",
    headline: "Independent by structure, not by promise",
    copy: "Every bank on our panel pays us the same fee. Because our recommendation cannot change what we earn, it is free to be shaped entirely by what you need.",
  },
  {
    id: "panel",
    headline: "The whole market, in one conversation",
    copy: "We hold live pricing across the panel — including tranches withheld from public comparison sites. One conversation replaces sixteen.",
    figure: `${site.bankCount}+`,
    figureLabel: "Banks compared",
  },
  {
    id: "experience",
    headline: "Judgement earned across thousands of files",
    copy: "We have seen which lender is generous on valuation, which is rigid on income assessment, and which will move on rate. That pattern recognition is the service.",
    figure: site.homeownersAssisted,
    figureLabel: "Homeowners assisted",
  },
  {
    id: "personalised",
    headline: "A structure built around your objective",
    copy: "A renovation, a business injection and a second property are three different problems. They should not receive the same loan.",
  },
  {
    id: "fees",
    headline: "No brokerage fees, at any stage",
    copy: "You are never invoiced by us. The lender pays us on completion, at a rate that does not vary with the package you choose.",
    figure: "$0",
    figureLabel: "Payable to TLC",
  },
];
