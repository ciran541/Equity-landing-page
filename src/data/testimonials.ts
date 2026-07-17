export type Review = {
  id: string;
  /** Verbatim Google review text. Do not paraphrase — these are real. */
  quote: string;
  reviewer: string;
  rating: 5;
};

export const googleRating = {
  score: "5.0",
  count: 157,
  href: "https://maps.app.goo.gl/6ncwBMwQMTDvcmBw8",
} as const;

export const advisor = {
  name: "Dexter Sim",
  title: "Your Mortgage Advisor",
  /** Full-length cut-out, transparent — for the reviews panel. */
  image: "/images/brand/dexter-sim.webp",
  /** Head-and-shoulders crop of the same photo. A circular avatar cropped from
   *  the full-length version lands on his chest, so it gets its own asset. */
  avatar: "/images/brand/dexter-avatar.webp",
} as const;

/** Sourced from TLC's Google Business profile. */
export const reviews: Review[] = [
  {
    id: "jonathan-soon",
    quote:
      "Dexter helped us with our refinancing and we couldn't be happier. He was detailed in his explanations which really shows his experience. Replies were prompt and he went the extra mile to give an assessment of the market for us to make an informed decision. Really glad we connected with him and we'd recommend him in a heartbeat!",
    reviewer: "Jonathan Soon",
    rating: 5,
  },
  {
    id: "yt-chng",
    quote:
      "Dexter has been a great help in our mortgage journey. Especially as a first time home owner, we had many queries. Dexter was knowledgeable, prompt and thorough in addressing our queries, and provided frequent updates and follow ups. Would definitely recommend his services to anyone looking to purchase their first home or to decouple.",
    reviewer: "Yt Chng",
    rating: 5,
  },
  {
    id: "trusted-expert",
    quote:
      "Dexter is not just my mortgage advisor—he is also my trusted go-to expert for my clients' mortgage needs as well.",
    reviewer: "Verified Google review",
    rating: 5,
  },
];
