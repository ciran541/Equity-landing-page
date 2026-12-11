"use client";

import { useEffect, useRef, useState } from "react";
import { HiArrowLeft, HiArrowRight, HiCheck } from "react-icons/hi2";
import { useEnquiry, type Step, type Values } from "@/components/providers/EnquiryProvider";
import { Field } from "@/components/ui/Field";
import { NumberField } from "@/components/ui/NumberField";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { site, whatsappMessages } from "@/data/site";
import { readCampaign } from "@/lib/attribution";
import { cn } from "@/lib/cn";
import { estimateEquity } from "@/lib/equity";
import { formatSGD, parseNumber } from "@/lib/format";
import { track } from "@/lib/track";

type Errors = Record<string, string>;

/** `value` is what reaches the CRM, unchanged from the previous form. */
const propertyTypes = [
  { label: "Condo", value: "Private condo (completed)" },
  { label: "New launch condo", value: "Private new launch condo" },
  { label: "Executive condo", value: "Executive condo (EC)" },
  { label: "Landed home", value: "Landed" },
];

const primaryButton =
  "flex h-14 w-full items-center justify-center gap-2 rounded-control bg-ink px-5 text-[1.0625rem] font-bold text-white transition-colors hover:bg-[#24345C] disabled:opacity-60";

/**
 * Three short screens: what you own (one tap), the rough figures, then the
 * estimate with the contact fields under it.
 *
 * The estimate comes before we ask for a phone number. People from an ad don't
 * know us yet, and a number they've already seen is the reason to leave theirs.
 */
export function EnquiryForm({ id, className }: { id: string; className?: string }) {
  const { values, update: save, step, setStep } = useEnquiry();
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  /** Both copies of the form re-render on a step change; only the one in use takes focus. */
  const inUse = useRef(false);

  useEffect(() => {
    if (!inUse.current) return;
    inUse.current = false;
    headingRef.current?.focus({ preventScroll: true });
    // The screens differ in height, so a new one can start above the viewport.
    if ((rootRef.current?.getBoundingClientRect().top ?? 0) < 0) {
      rootRef.current?.scrollIntoView({ block: "start" });
    }
  }, [step]);

  /** An error shouldn't keep shouting while it's being corrected. */
  function update(patch: Partial<Values>) {
    setErrors({});
    save(patch);
  }

  function go(next: Step) {
    inUse.current = true;
    setErrors({});
    setStep(next);
    if (next === "result") track.estimate();
  }

  const propertyValue = parseNumber(values.propertyValue);

  function chooseType(value: string) {
    update({ propertyType: value });
    // Figures may already be filled in from the calculator further down.
    go(propertyValue ? "result" : "figures");
  }

  function checkFigures(event: React.FormEvent) {
    event.preventDefault();
    if (!propertyValue) {
      setErrors({ propertyValue: "Enter a rough value. Your best guess is fine." });
    } else if (propertyValue < 100_000) {
      setErrors({ propertyValue: "That looks low. Enter the full amount, like 1,800,000." });
    } else {
      go("result");
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const honeypot = new FormData(event.currentTarget).get("hp_ref");
    setSending(true);
    setErrors({});

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, hp_ref: honeypot, campaign: readCampaign() }),
      });

      if (res.status === 422) {
        setErrors(((await res.json()) as { errors: Errors }).errors);
        return;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      track.lead();
      go("done");
    } catch {
      setErrors({
        form: `That didn’t go through. Try again, or call us on ${site.contact.phone}.`,
      });
    } finally {
      setSending(false);
    }
  }

  const heading = (text: string) => (
    <h2
      ref={headingRef}
      tabIndex={-1}
      className="text-[1.375rem] font-bold leading-tight tracking-tight outline-none sm:text-2xl"
    >
      {text}
    </h2>
  );

  const back = (to: Step) => (
    <button
      type="button"
      onClick={() => go(to)}
      className="-ml-2 -mt-2 mb-1 flex h-11 items-center gap-1.5 px-2 text-sm font-medium text-ink-soft hover:text-ink"
    >
      <HiArrowLeft aria-hidden /> Back
    </button>
  );

  return (
    <div
      ref={rootRef}
      id={id}
      data-enquiry-form
      className={cn(
        "relative scroll-mt-4 overflow-hidden rounded-card bg-white p-5 text-ink shadow-card sm:p-7",
        className,
      )}
    >
      <div key={step} className="animate-step">
        {step === "type" ? (
          <>
            {heading("First, what do you own?")}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {propertyTypes.map((type) => (
                <Choice
                  key={type.value}
                  selected={values.propertyType === type.value}
                  onClick={() => chooseType(type.value)}
                >
                  {type.label}
                </Choice>
              ))}
              <Choice className="col-span-2" onClick={() => go("hdb")}>
                HDB flat
              </Choice>
            </div>
            <p className="mt-4 text-sm leading-snug text-ink-soft">
              Takes about a minute. You&rsquo;ll see your estimate before we ask for your number.
            </p>
          </>
        ) : null}

        {step === "hdb" ? (
          <>
            {back("type")}
            {heading("Sorry, this one isn’t open to HDB flats.")}
            <p className="mt-3 leading-relaxed text-ink-soft">
              The rules only allow equity loans on private homes. What we can do is check whether
              you&rsquo;re paying more than you need to on your current home loan.
            </p>
            <WhatsAppLink
              message={whatsappMessages.hdb}
              className="mt-5 flex h-14 w-full items-center justify-center gap-2.5 rounded-control border-2 border-ink px-4 font-bold hover:bg-sky/50"
            >
              Ask about my HDB loan
            </WhatsAppLink>
          </>
        ) : null}

        {step === "figures" ? (
          <form onSubmit={checkFigures} noValidate>
            {back("type")}
            {heading("Now some rough numbers")}
            <div className="mt-4 space-y-4">
              <NumberField
                name="propertyValue"
                label="What’s it worth today?"
                placeholder="1,800,000"
                prefix="$"
                value={values.propertyValue}
                onValueChange={(v) => update({ propertyValue: v })}
                error={errors.propertyValue}
              />
              <NumberField
                name="outstandingLoan"
                label="How much do you still owe on it?"
                placeholder="600,000"
                prefix="$"
                value={values.outstandingLoan}
                onValueChange={(v) => update({ outstandingLoan: v })}
              />
              <NumberField
                name="cpfUsed"
                label="CPF used, with interest"
                placeholder="Leave blank if unsure"
                prefix="$"
                value={values.cpfUsed}
                onValueChange={(v) => update({ cpfUsed: v })}
              />
            </div>
            <button type="submit" className={cn(primaryButton, "mt-5")}>
              Show my estimate <HiArrowRight aria-hidden />
            </button>
          </form>
        ) : null}

        {step === "result" ? (
          <form onSubmit={submit} noValidate>
            {back("figures")}
            <Estimate heading={heading} />

            <div className="mt-5 space-y-4 border-t border-line pt-5">
              <Field
                name="name"
                label="Your name"
                autoComplete="name"
                value={values.name}
                onChange={(e) => update({ name: e.target.value })}
                error={errors.name}
              />
              <Field
                name="phone"
                label="Mobile"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="9123 4567"
                prefix="+65"
                value={values.phone}
                onChange={(e) => update({ phone: e.target.value })}
                error={errors.phone}
              />
              <Field
                name="email"
                label="Email (optional)"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => update({ email: e.target.value })}
                error={errors.email}
              />
            </div>

            {/* Honeypot. Named so that no browser's autofill will fill it in. */}
            <input
              name="hp_ref"
              aria-hidden
              tabIndex={-1}
              autoComplete="off"
              className="absolute left-[-9999px]"
            />

            {errors.form ? (
              <p role="alert" className="mt-4 font-medium text-red-700">
                {errors.form}
              </p>
            ) : null}

            <button type="submit" disabled={sending} className={cn(primaryButton, "mt-5")}>
              {sending ? "Sending…" : "Send this to Dexter"}
            </button>
            <p className="mt-3 text-[0.8125rem] leading-snug text-ink-soft">
              Free, no credit check. By sending this you agree that we may call or WhatsApp you about
              your enquiry. See our{" "}
              <a href={site.privacyHref} target="_blank" rel="noopener noreferrer" className="underline">
                privacy policy
              </a>
              .
            </p>
          </form>
        ) : null}

        {step === "done" ? (
          <div className="py-2">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-marigold">
              <HiCheck size={26} aria-hidden />
            </span>
            <div className="mt-4">{heading("Got it. Dexter will be in touch.")}</div>
            <p className="mt-3 leading-relaxed text-ink-soft">
              Expect a call or WhatsApp from {site.contact.phone} within one business day. If you can,
              have your latest mortgage statement nearby.
            </p>
            <WhatsAppLink
              message={whatsappMessages.submitted}
              className="mt-5 flex h-14 w-full items-center justify-center gap-2.5 rounded-control border-2 border-ink px-4 font-bold hover:bg-sky/50"
            >
              Rather chat now?
            </WhatsAppLink>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Choice({
  selected,
  className,
  ...props
}: { selected?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn(
        "min-h-[3.5rem] rounded-control border-2 px-3.5 text-left font-semibold leading-tight transition-colors hover:border-ink hover:bg-marigold-pale active:bg-marigold",
        selected ? "border-ink bg-marigold-pale" : "border-line",
        className,
      )}
      {...props}
    />
  );
}

function Estimate({ heading }: { heading: (text: string) => React.ReactNode }) {
  const { values } = useEnquiry();
  const { availableEquity, reason } = estimateEquity({
    propertyValue: parseNumber(values.propertyValue),
    outstandingLoan: parseNumber(values.outstandingLoan),
    cpfUsed: parseNumber(values.cpfUsed),
  });

  if (availableEquity === 0) {
    return (
      <>
        {heading("There’s nothing to take out just yet")}
        <p className="mt-2 leading-relaxed text-ink-soft">
          {reason} Dexter can still check if you&rsquo;re on a good rate.
        </p>
      </>
    );
  }

  return (
    <>
      {heading("You could take out up to")}
      <p className="mt-1 text-[2.75rem] font-extrabold leading-none tracking-[-0.04em] sm:text-6xl">
        {formatSGD(availableEquity)}
      </p>
      <p className="mt-3 text-[0.9375rem] leading-snug text-ink-soft">
        {parseNumber(values.cpfUsed)
          ? "That’s an estimate from what you entered. "
          : "Before taking off any CPF you’ve used, so the real figure may be lower. "}
        Leave your mobile and Dexter will find out what the banks would really offer.
      </p>
    </>
  );
}
