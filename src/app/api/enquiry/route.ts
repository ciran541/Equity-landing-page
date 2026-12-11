import { NextResponse } from "next/server";
import { deliverLead, toE164, type Lead } from "@/lib/leads";
import { parseNumber } from "@/lib/format";

export const runtime = "nodejs";

type Payload = {
  name?: string;
  email?: string;
  phone?: string;
  propertyType?: string;
  propertyValue?: string;
  outstandingLoan?: string;
  cpfUsed?: string;
  campaign?: string;
  /** Honeypot — must stay empty. */
  hp_ref?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Singapore mobile/landline, with or without +65.
const PHONE = /^(\+?65)?[\s-]?[3689]\d{3}[\s-]?\d{4}$/;

/**
 * Enquiry intake: validate, then fan out to Privyr and the Google Sheet.
 *
 * Delivery is awaited rather than fired and forgotten. On serverless the
 * function can be frozen the moment the response is returned, which would kill
 * an in-flight webhook and lose the lead silently — the one failure mode that
 * must not happen on a page whose entire purpose is capturing them.
 */
export async function POST(request: Request) {
  let body: Payload;

  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  // Silently accept bots so they don't learn to adapt.
  if (body.hp_ref) {
    return NextResponse.json({ ok: true });
  }

  const errors: Record<string, string> = {};
  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";

  if (name.length < 2) errors.name = "Please enter your name.";
  // Optional: the advisor follows up by phone, and every required field costs leads.
  if (email && !EMAIL.test(email)) errors.email = "That email doesn’t look right.";
  if (!PHONE.test(phone)) errors.phone = "Please enter an 8-digit Singapore number.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const lead: Lead = {
    name,
    email,
    phone: toE164(phone),
    propertyType: body.propertyType?.trim() || "Not specified",
    propertyValue: parseNumber(body.propertyValue ?? ""),
    outstandingLoan: parseNumber(body.outstandingLoan ?? ""),
    cpfUsed: parseNumber(body.cpfUsed ?? ""),
    campaign: (body.campaign ?? "").trim().slice(0, 500),
    submittedAt: new Date().toISOString(),
  };

  const reports = await deliverLead(lead);

  for (const report of reports.filter((r) => !r.ok)) {
    console.error(`[enquiry] delivery to ${report.destination} failed: ${report.detail}`);
  }

  // Every configured destination failed: the lead is nowhere. Say so, so the
  // visitor can retry or call, rather than thanking them for a lost enquiry.
  if (reports.length > 0 && reports.every((r) => !r.ok)) {
    console.error("[enquiry] LEAD NOT DELIVERED", lead);
    return NextResponse.json({ error: "Delivery failed." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
