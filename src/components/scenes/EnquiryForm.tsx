"use client";

import { useState } from "react";
import { HiArrowLongRight, HiOutlineCheckCircle, HiOutlineLockClosed } from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import { Field, Select } from "@/components/ui/Field";
import { NumberField } from "@/components/ui/NumberField";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

type Errors = Record<string, string>;
type Status = "idle" | "submitting" | "done";

/**
 * Two-step intake, mirroring TLC's existing form.
 *
 * Step 1 asks only about the property — no personal details — because a first
 * step that costs nothing is the one people actually start. Contact details
 * come at step 2, once there is sunk effort to protect. This is the primary
 * conversion surface for paid traffic, so it renders above the fold.
 */
/**
 * Private residential only. HDB flats and BTOs cannot be cash-out refinanced
 * under prevailing rules, so offering them here would invite leads we cannot
 * help and a rejection after they had already handed over their details.
 * The calculator still lists HDB — there it explains the ineligibility rather
 * than collecting on it.
 */
export const propertyTypes = [
  "Private condo (completed)",
  "Private new launch condo",
  "Executive condo (EC)",
  "Landed",
] as const;

export function EnquiryForm({ id = "enquiry-form" }: { id?: string }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [values, setValues] = useState({
    propertyType: propertyTypes[0] as string,
    propertyValue: "",
    outstandingLoan: "",
    cpfUsed: "",
    name: "",
    phone: "",
    email: "",
  });

  const set = (key: string) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [key]: event.target.value }));

  /** For inputs that hand back a value rather than an event (NumberField). */
  const setValue = (key: string) => (value: string) =>
    setValues((v) => ({ ...v, [key]: value }));

  function next() {
    const e: Errors = {};
    if (!values.propertyValue.replace(/\D/g, "")) e.propertyValue = "Please enter an estimated value.";
    setErrors(e);
    if (Object.keys(e).length === 0) setStep(2);
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrors({});

    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, ...payload }),
      });

      if (res.status === 422) {
        const body = (await res.json()) as { errors: Errors };
        setErrors(body.errors);
        setStatus("idle");
        return;
      }
      if (!res.ok) throw new Error("failed");
      setStatus("done");
    } catch {
      setErrors({ form: "Something went wrong. Please try again, or call us directly." });
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div
        id={id}
        className="rounded-card bg-white p-6 text-center shadow-panel ring-1 ring-ink/5 sm:p-9"
      >
        <HiOutlineCheckCircle size={40} className="mx-auto text-azure-600" />
        <h2 className="mt-5 font-display text-2xl font-light text-ink">Thank you — we have your details.</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slateish">
          {advisorFirstName()} will be in touch within one business day with your indicative equity
          figure.
        </p>
        <a
          href={site.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm text-azure-600 underline-offset-4 hover:underline"
        >
          <FaWhatsapp size={16} className="text-[#25D366]" />
          Prefer to chat now? Message us on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div id={id} className="rounded-card bg-white p-5 shadow-panel ring-1 ring-ink/5 sm:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-xl font-light text-ink sm:text-2xl">
          Check your available equity
        </h2>
        <span className="shrink-0 text-[0.6875rem] uppercase tracking-[0.14em] text-slateish">
          Step {step}/2
        </span>
      </div>

      {/* Progress — two segments, no percentages to decode. */}
      <div className="mt-4 flex gap-1.5" aria-hidden>
        {[1, 2].map((s) => (
          <span
            key={s}
            className={cn(
              "h-1 flex-1 rounded-full transition-colors duration-500 ease-calm",
              s <= step ? "bg-azure" : "bg-hairline",
            )}
          />
        ))}
      </div>

      <form onSubmit={onSubmit} noValidate className="mt-5">
        {step === 1 ? (
          <div className="space-y-3">
            <Select
              name="propertyType"
              label="Property type"
              options={[...propertyTypes]}
              value={values.propertyType}
              onChange={set("propertyType")}
            />
            <NumberField
              name="propertyValue"
              label="Estimated property value"
              placeholder="1,800,000"
              prefix="S$"
              value={values.propertyValue}
              onValueChange={setValue("propertyValue")}
              error={errors.propertyValue}
            />
            <NumberField
              name="outstandingLoan"
              label="Outstanding loan (optional)"
              placeholder="600,000"
              prefix="S$"
              value={values.outstandingLoan}
              onValueChange={setValue("outstandingLoan")}
            />
            <NumberField
              name="cpfUsed"
              label="Total CPF used with accrued interest"
              placeholder="180,000"
              prefix="S$"
              value={values.cpfUsed}
              onValueChange={setValue("cpfUsed")}
            />

            <button
              type="button"
              onClick={next}
              className="group mt-1 flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-ink text-base font-medium text-white shadow-card transition-all duration-500 ease-calm hover:bg-ink-700 hover:shadow-lift"
            >
              Continue
              <HiArrowLongRight size={20} className="transition-transform duration-500 ease-calm group-hover:translate-x-1" />
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <Field
              name="name"
              label="Full name"
              autoComplete="name"
              value={values.name}
              onChange={set("name")}
              error={errors.name}
            />
            <Field
              name="phone"
              label="Mobile"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="9123 4567"
              prefix="+65"
              value={values.phone}
              onChange={set("phone")}
              error={errors.phone}
            />
            <Field
              name="email"
              label="Email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={values.email}
              onChange={set("email")}
              error={errors.email}
            />

            {/* Honeypot */}
            <div aria-hidden className="absolute left-[-9999px]">
              <label htmlFor={`${id}-company`}>Company</label>
              <input id={`${id}-company`} name="company" tabIndex={-1} autoComplete="off" />
            </div>

            {errors.form ? (
              <p role="alert" className="text-sm text-red-600">
                {errors.form}
              </p>
            ) : null}

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="h-14 shrink-0 rounded-full px-6 text-sm text-ink ring-1 ring-inset ring-hairline transition-colors duration-500 hover:bg-surface"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="group flex h-14 flex-1 items-center justify-center gap-2.5 rounded-full bg-ink text-base font-medium text-white shadow-card transition-all duration-500 ease-calm hover:bg-ink-700 hover:shadow-lift disabled:opacity-50"
              >
                {status === "submitting" ? "Sending…" : "Get my equity figure"}
                {status === "idle" ? (
                  <HiArrowLongRight size={20} className="transition-transform duration-500 ease-calm group-hover:translate-x-1" />
                ) : null}
              </button>
            </div>
          </div>
        )}
      </form>

      <p className="mt-5 flex items-start gap-2 text-[0.6875rem] leading-relaxed text-slateish">
        <HiOutlineLockClosed size={13} className="mt-0.5 shrink-0" />
        Your review is completely free, with no obligation and no credit checks. Your information is
        kept strictly confidential and used only to prepare your mortgage assessment.
      </p>
    </div>
  );
}

function advisorFirstName() {
  return "Dexter";
}
