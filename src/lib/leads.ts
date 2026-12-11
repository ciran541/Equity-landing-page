import { estimateEquity } from "./equity";
import { formatSGDExplicit } from "./format";

export type Lead = {
  name: string;
  /** Empty when the visitor chose not to give one. */
  email: string;
  /** E.164, e.g. +6591234567. */
  phone: string;
  propertyType: string;
  propertyValue: number;
  outstandingLoan: number;
  /** Total CPF used on the property, including accrued interest. */
  cpfUsed: number;
  /** Which ad they came from, e.g. "source: facebook | campaign: q1". */
  campaign: string;
  submittedAt: string;
};

export type DeliveryReport = {
  destination: "sheet" | "privyr";
  ok: boolean;
  detail?: string;
};

const TIMEOUT_MS = 8000;
const LEAD_SOURCE = "Home Equity Landing Page";

/**
 * Normalises a Singapore number to E.164.
 *
 * The form renders "+65" as a static adornment rather than part of the value,
 * so what arrives is usually bare local digits ("9123 4567"). Privyr matches
 * and dials on this field, so it has to be fully qualified or the advisor taps
 * a number that will not connect.
 */
export function toE164(raw: string) {
  const digits = raw.replace(/[^\d]/g, "");
  if (digits.startsWith("65") && digits.length === 10) return `+${digits}`;
  if (digits.length === 8) return `+65${digits}`;
  return `+${digits}`;
}

/**
 * Indicative equity, computed server-side so the advisor sees the figure in the
 * CRM alongside the lead rather than re-deriving it. CPF is now collected on the
 * form, so when it is provided the figure is a genuine estimate; when it is left
 * blank the calculation runs with CPF = 0 and the figure is a ceiling, which the
 * accompanying "CPF" field makes visible.
 */
function indicativeEquity(lead: Lead) {
  if (!lead.propertyValue) return null;
  const { availableEquity } = estimateEquity({
    propertyValue: lead.propertyValue,
    outstandingLoan: lead.outstandingLoan,
    cpfUsed: lead.cpfUsed,
  });
  return availableEquity;
}

function fields(lead: Lead) {
  const equity = indicativeEquity(lead);
  return {
    "Property Type": lead.propertyType,
    "Estimated Property Value": lead.propertyValue ? formatSGDExplicit(lead.propertyValue) : "Not provided",
    "Outstanding Loan": lead.outstandingLoan ? formatSGDExplicit(lead.outstandingLoan) : "Not provided",
    "CPF Used (with Accrued Interest)": lead.cpfUsed ? formatSGDExplicit(lead.cpfUsed) : "Not provided",
    // Stable key (a fixed Sheet column can't take a dynamic label). When CPF is
    // blank this is a ceiling — the CPF field above signals that to the advisor.
    "Indicative Equity": equity === null ? "Not calculated" : formatSGDExplicit(equity),
    "Ad Campaign": lead.campaign || "Not tracked",
    "Submitted At": lead.submittedAt,
  };
}

/**
 * Fans a lead out to Privyr (the CRM the advisor works from) and a Google Sheet
 * (the durable record), independently.
 *
 * `allSettled`, not `all`: these are unrelated third parties and one being down
 * must not cost us the other. The caller decides what to tell the visitor based
 * on the report.
 */
export async function deliverLead(lead: Lead): Promise<DeliveryReport[]> {
  const jobs: Promise<DeliveryReport>[] = [];

  if (process.env.PRIVYR_WEBHOOK_URL) jobs.push(sendToPrivyr(lead));
  if (process.env.SHEETS_WEBAPP_URL) jobs.push(sendToSheet(lead));

  if (jobs.length === 0) {
    console.warn("[enquiry] No delivery destination configured — lead only logged.", lead);
    return [];
  }

  const settled = await Promise.allSettled(jobs);
  return settled.map((r) =>
    r.status === "fulfilled"
      ? r.value
      : { destination: "privyr" as const, ok: false, detail: String(r.reason) },
  );
}

async function post(url: string, body: unknown, headers: Record<string, string> = {}) {
  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    // Without a deadline a hanging third party holds the visitor's request open
    // until the platform kills it, and they see a spinner rather than a thank-you.
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
}

/**
 * Privyr generic webhook.
 *
 * The URL carries its own credentials in the path, so no X-TOKEN header is
 * needed — that header belongs to Privyr's other, token-authenticated endpoint.
 * Body shape follows Privyr's documented lead schema: recognised fields at the
 * top level, everything else nested under `other_fields`, which is what renders
 * as additional detail on the client record.
 */
async function sendToPrivyr(lead: Lead): Promise<DeliveryReport> {
  try {
    const res = await post(process.env.PRIVYR_WEBHOOK_URL!, {
      name: lead.name,
      // Omitted rather than blank: an empty string is not a valid address.
      email: lead.email || undefined,
      phone: lead.phone,
      lead_source: LEAD_SOURCE,
      other_fields: fields(lead),
    });

    if (!res.ok) {
      const detail = (await res.text().catch(() => "")).slice(0, 200);
      return { destination: "privyr", ok: false, detail: `HTTP ${res.status} ${detail}` };
    }
    return { destination: "privyr", ok: true };
  } catch (error) {
    return { destination: "privyr", ok: false, detail: String(error) };
  }
}

/**
 * Google Apps Script Web App, which appends the row to the Sheet.
 *
 * Apps Script answers /exec with a 302 to googleusercontent.com; fetch follows
 * that by default, so a 200 here means the redirect target ran, not merely that
 * the redirect was issued. It also returns 200 for a thrown script error, so we
 * check the JSON body rather than trusting the status alone.
 */
async function sendToSheet(lead: Lead): Promise<DeliveryReport> {
  try {
    const res = await post(process.env.SHEETS_WEBAPP_URL!, {
      secret: process.env.SHEETS_SHARED_SECRET ?? "",
      lead: {
        submittedAt: lead.submittedAt,
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        ...fields(lead),
        leadSource: LEAD_SOURCE,
      },
    });

    if (!res.ok) {
      return { destination: "sheet", ok: false, detail: `HTTP ${res.status}` };
    }

    const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!body?.ok) {
      return { destination: "sheet", ok: false, detail: body?.error ?? "Unexpected response" };
    }
    return { destination: "sheet", ok: true };
  } catch (error) {
    return { destination: "sheet", ok: false, detail: String(error) };
  }
}
