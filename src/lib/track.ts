/**
 * Meta Pixel events.
 *
 * Only the fact that something happened is ever sent. Property values, loan
 * balances and contact details never go into an event: Meta's business tools
 * terms prohibit sending financial information, and it can get a pixel blocked.
 */
type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: Fbq;
  }
}

/** `Lead` fires only once a lead is delivered, so the ad optimises for real enquiries. */
export const track = {
  lead: () => window.fbq?.("track", "Lead"),
  contact: () => window.fbq?.("track", "Contact"),
  /** Saw their estimate but hasn't submitted: a useful retargeting audience. */
  estimate: () => window.fbq?.("trackCustom", "EstimateViewed"),
};
