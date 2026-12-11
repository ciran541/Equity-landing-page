const KEY = "tlc-campaign";
const PARAMS = ["source", "medium", "campaign", "content", "term"] as const;

/**
 * Remembers which ad brought the visitor here, so the lead reaches the CRM with
 * it attached. Kept for the tab only: nothing is stored once they leave.
 */
export function captureCampaign() {
  const query = new URLSearchParams(window.location.search);
  const parts = PARAMS.flatMap((name) => {
    const value = query.get(`utm_${name}`);
    return value ? [`${name}: ${value.slice(0, 80)}`] : [];
  });
  if (parts.length === 0) return;
  try {
    sessionStorage.setItem(KEY, parts.join(" | "));
  } catch {
    // Storage can be blocked in in-app browsers. Attribution is optional.
  }
}

export function readCampaign() {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}
