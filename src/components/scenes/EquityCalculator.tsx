"use client";

import { useMemo, useState } from "react";
import { HiArrowLongRight, HiOutlineInformationCircle } from "react-icons/hi2";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskLines } from "@/components/ui/Reveal";
import { ValueSlider } from "@/components/ui/ValueSlider";
import { useCountUp } from "@/hooks/useCountUp";
import { INDICATIVE_RATE, LTV_CAP, estimateEquity, monthlyRepayment, type PropertyKind } from "@/lib/equity";
import { formatSGD, formatPercent } from "@/lib/format";
import { cn } from "@/lib/cn";

const propertyKinds: { id: PropertyKind; label: string }[] = [
  { id: "private-condo", label: "Private condominium" },
  { id: "landed", label: "Landed" },
  { id: "hdb", label: "HDB flat" },
];

const TENURE_YEARS = 35;

/**
 * Scene 4. A wealth dashboard, not a form: three inputs, live output, and the
 * working shown. Everything recomputes locally — there is no gate, because
 * making someone submit a form to see arithmetic they could do themselves is
 * the fastest way to lose their trust.
 */
export function EquityCalculator() {
  const [propertyValue, setPropertyValue] = useState(1_800_000);
  const [outstandingLoan, setOutstandingLoan] = useState(600_000);
  const [cpfUsed, setCpfUsed] = useState(180_000);
  const [kind, setKind] = useState<PropertyKind>("private-condo");

  const result = useMemo(
    () => estimateEquity({ propertyValue, outstandingLoan, cpfUsed, propertyKind: kind }),
    [propertyValue, outstandingLoan, cpfUsed, kind],
  );

  const animatedEquity = useCountUp(result.availableEquity);
  const instalment = monthlyRepayment(result.availableEquity, INDICATIVE_RATE, TENURE_YEARS);
  const animatedInstalment = useCountUp(instalment, 0.8);

  // Share of the property's own valuation that can be unlocked (not of the 75%
  // borrowing base) — the figure a homeowner actually relates to. Rounded to one
  // decimal for display (570k / 1.8m = 31.66% → 31.7%).
  const unlockedPct = propertyValue > 0 ? (result.availableEquity / propertyValue) * 100 : 0;

  return (
    <section id="calculator" className="relative overflow-hidden bg-ink py-16 text-white lg:py-section">
      {/* Ambient field — slow, barely-there movement behind the dashboard. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-1/4 top-0 h-[38rem] w-[38rem] animate-sheen-drift rounded-full bg-azure/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-1/4 bottom-0 h-[32rem] w-[32rem] rounded-full bg-azure-600/10 blur-[120px]"
      />

      <div className="shell relative">
        <div className="max-w-3xl">
          <Eyebrow tone="light">Equity calculator</Eyebrow>
          <MaskLines
            as="h2"
            className="mt-5 font-display text-display-md font-light lg:text-display-lg"
            lines={["Three figures.", <em key="e" className="italic text-azure-400">One answer.</em>]}
          />
          <p className="mt-6 max-w-prose text-base leading-relaxed text-white/60 lg:mt-8 lg:text-lg">
            Move the values to match your position.</p>
        </div>

        {/* Result first on mobile: the answer should not sit below three sliders. */}
        <div className="mt-10 grid gap-5 lg:mt-20 lg:grid-cols-[1fr_1fr] lg:gap-8">
          {/* Controls */}
          <div className="order-2 rounded-card bg-white/[0.04] p-6 ring-1 ring-white/10 backdrop-blur-sm sm:p-10 lg:order-1">
            <fieldset>
              <legend className="text-sm text-white/50">Property type</legend>
              <div className="mt-4 flex flex-wrap gap-2">
                {propertyKinds.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setKind(option.id)}
                    aria-pressed={kind === option.id}
                    className={cn(
                      "flex h-11 items-center rounded-full px-4 text-sm transition-all duration-500 ease-calm",
                      kind === option.id
                        ? "bg-white text-ink"
                        : "bg-white/5 text-white/60 ring-1 ring-inset ring-white/10 hover:bg-white/10 hover:text-white",
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-10 space-y-9 [&_label]:text-white/50 [&_output]:text-white">
              <div className="[&_.bg-hairline]:bg-white/10">
                <ValueSlider
                  label="Current property value"
                  value={propertyValue}
                  min={500_000}
                  max={8_000_000}
                  step={20_000}
                  onChange={setPropertyValue}
                />
              </div>
              <div className="[&_.bg-hairline]:bg-white/10">
                <ValueSlider
                  label="Outstanding mortgage"
                  value={outstandingLoan}
                  min={0}
                  max={Math.max(500_000, propertyValue)}
                  step={10_000}
                  onChange={setOutstandingLoan}
                />
              </div>
              <div className="[&_.bg-hairline]:bg-white/10">
                <ValueSlider
                  label="CPF used on this property"
                  hint="Include accrued interest. This must be refunded to CPF on a cash-out, so it is not available equity."
                  value={cpfUsed}
                  min={0}
                  max={1_200_000}
                  step={10_000}
                  onChange={setCpfUsed}
                />
              </div>
            </div>
          </div>

          {/* Output */}
          <div className="order-1 flex flex-col justify-between rounded-card bg-white p-6 text-graphite shadow-panel sm:p-10 lg:order-2">
            <div>
              <p className="text-eyebrow font-medium uppercase text-slateish">
                {result.ineligible ? "Eligibility" : "Indicative available equity"}
              </p>

              {result.ineligible ? (
                <p className="mt-5 font-display text-display-sm font-light text-ink">
                  Not available on HDB flats.
                </p>
              ) : (
                <p className="tabular mt-4 font-display text-numeric-xl font-light text-ink">
                  {formatSGD(animatedEquity)}
                </p>
              )}

              {!result.ineligible && (
                <>
                  <div className="mt-8 h-1.5 w-full overflow-hidden rounded-full bg-surface">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-ink to-azure-500 transition-[width] duration-700 ease-calm"
                      style={{ width: `${unlockedPct}%` }}
                    />
                  </div>
                  <p className="mt-3 text-xs text-slateish">
                    {formatPercent(unlockedPct, 1)} of your property&rsquo;s valuation can be unlocked
                  </p>

                  {/* The working, shown. */}
                  <dl className="mt-9 space-y-3.5 border-t border-hairline pt-7">
                    <Row label={`Borrowing base · ${LTV_CAP * 100}% of valuation`} value={formatSGD(result.borrowingBase)} />
                    <Row label="Less outstanding mortgage" value={`− ${formatSGD(outstandingLoan)}`} muted />
                    <Row label="Less CPF with accrued interest" value={`− ${formatSGD(cpfUsed)}`} muted />
                    <Row
                      label={`Indicative repayment · ${TENURE_YEARS}yr at ${INDICATIVE_RATE.toFixed(2)}%`}
                      value={`${formatSGD(animatedInstalment)}/mo`}
                      emphasis
                    />
                  </dl>
                </>
              )}

              {result.reason ? (
                <p className="mt-7 flex gap-2.5 rounded-xl bg-surface p-4 text-xs leading-relaxed text-slateish">
                  <HiOutlineInformationCircle size={17} className="mt-px shrink-0 text-azure-600" />
                  {result.reason}
                </p>
              ) : null}
            </div>

            <div className="mt-9">
              <Button href="#enquire" size="lg" className="w-full">
                {result.ineligible ? "Review my mortgage instead" : "Confirm this with an advisor"}
                <HiArrowLongRight
                  size={20}
                  className="transition-transform duration-500 ease-calm group-hover:translate-x-1"
                />
              </Button>
              <p className="mt-4 text-center text-[0.6875rem] leading-relaxed text-slateish/80">
                Indicative only. Final quantum depends on the bank's valuation, your income
                assessment and prevailing MAS regulations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({
  label,
  value,
  muted,
  emphasis,
}: {
  label: string;
  value: string;
  muted?: boolean;
  emphasis?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-baseline justify-between gap-6",
        emphasis && "border-t border-hairline pt-3.5",
      )}
    >
      <dt className="text-[0.8125rem] leading-snug text-slateish">{label}</dt>
      <dd
        className={cn(
          "tabular shrink-0 text-sm",
          muted ? "text-slateish" : "font-medium text-ink",
          emphasis && "text-azure-600",
        )}
      >
        {value}
      </dd>
    </div>
  );
}
