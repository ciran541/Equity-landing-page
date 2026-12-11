"use client";

import { useState } from "react";
import { HiArrowRight } from "react-icons/hi2";
import { useEnquiry } from "@/components/providers/EnquiryProvider";
import { ValueSlider } from "@/components/ui/ValueSlider";
import { INDICATIVE_RATE, estimateEquity, monthlyRepayment } from "@/lib/equity";
import { formatNumber, formatSGD } from "@/lib/format";
import { Tower } from "./Tower";

const TENURE_YEARS = 35;

/** The estimate, drawn. Ungated: the sum is simple and hiding it helps nobody. */
export function HomeValue() {
  const { values, update, step, setStep } = useEnquiry();
  const [value, setValue] = useState(1_800_000);
  const [loan, setLoan] = useState(600_000);
  const [cpf, setCpf] = useState(180_000);

  const { availableEquity } = estimateEquity({ propertyValue: value, outstandingLoan: loan, cpfUsed: cpf });

  function applyNumbers() {
    if (step === "done") return;
    update({
      propertyValue: formatNumber(value),
      outstandingLoan: formatNumber(loan),
      cpfUsed: formatNumber(cpf),
    });
    setStep(values.propertyType ? "result" : "type");
  }

  return (
    <section className="section on-dark overflow-hidden bg-night text-white lg:pb-0">
      <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_30rem] lg:grid-rows-[auto_1fr]">
        <div>
          <h2 className="max-w-[36rem] text-title font-extrabold">
            Say your home has 100 windows. The lit ones are your cash.
          </h2>
          <p className="mt-4 max-w-[30rem] text-lg leading-relaxed text-white/80">
            Each window is 1% of what it&rsquo;s worth. Slide the numbers to match yours and watch the
            lights.
          </p>
        </div>

        <div className="lg:row-span-2 lg:self-end">
          <Tower value={value} loan={loan} cpf={cpf} cash={availableEquity} />
        </div>

        <div className="max-w-[34rem] lg:self-end lg:pb-20">
          <div className="space-y-4">
            <ValueSlider label="Worth today" value={value} min={500_000} max={8_000_000} step={50_000} onChange={setValue} />
            <ValueSlider label="Still owed" value={loan} min={0} max={4_000_000} step={25_000} onChange={setLoan} />
            <ValueSlider label="CPF used, with interest" value={cpf} min={0} max={1_200_000} step={10_000} onChange={setCpf} />
          </div>

          <a
            href="#enquire"
            onClick={applyNumbers}
            className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-control bg-marigold px-5 text-[1.0625rem] font-bold text-ink transition-colors hover:bg-marigold-deep"
          >
            Check this with Dexter <HiArrowRight aria-hidden />
          </a>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            {availableEquity > 0 ? (
              <>
                Borrowing all {formatSGD(availableEquity)} would be about{" "}
                {formatSGD(monthlyRepayment(availableEquity, INDICATIVE_RATE, TENURE_YEARS))} a month at{" "}
                {INDICATIVE_RATE.toFixed(2)}% over {TENURE_YEARS} years.{" "}
              </>
            ) : (
              <>On these numbers there&rsquo;s nothing to take out yet. </>
            )}
            This is an estimate. The real figure depends on the bank&rsquo;s valuation, your income and
            MAS rules.
          </p>
        </div>
      </div>
    </section>
  );
}
