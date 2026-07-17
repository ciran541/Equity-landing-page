/**
 * Home equity ("equity term loan") estimation for Singapore private property.
 *
 * The regulatory shape of the product, simplified for an indicative figure:
 *
 *   Borrowing base   = Property value x LTV cap (75% where the borrower has no
 *                      other outstanding residential mortgage).
 *   Available equity = Borrowing base - outstanding mortgage - CPF principal
 *                      and accrued interest used on the property.
 *
 * CPF is deducted because monies withdrawn against the property must be
 * refunded to the CPF account on a cash-out — it is not free equity.
 *
 * NOTE: HDB flats are not eligible for equity term loans. That is a hard
 * eligibility rule, not a pricing nuance, so the UI must surface it rather
 * than quietly returning a number.
 */

export const LTV_CAP = 0.75;

/** Indicative only — replace with the live panel average at build/fetch time. */
export const INDICATIVE_RATE = 2.6;

export type PropertyKind = "private-condo" | "landed" | "hdb";

export type EquityInput = {
  propertyValue: number;
  outstandingLoan: number;
  cpfUsed: number;
  propertyKind?: PropertyKind;
};

export type EquityResult = {
  /** Maximum the banks will lend against the property in total. */
  borrowingBase: number;
  /** Indicative cash that can be unlocked. Never negative. */
  availableEquity: number;
  /** Share of the property already owned outright. */
  equityStake: number;
  /** True when the property type cannot support an equity term loan at all. */
  ineligible: boolean;
  /** Present when there is no headroom, explaining why. */
  reason?: string;
};

export function estimateEquity({
  propertyValue,
  outstandingLoan,
  cpfUsed,
  propertyKind = "private-condo",
}: EquityInput): EquityResult {
  const borrowingBase = propertyValue * LTV_CAP;
  const raw = borrowingBase - outstandingLoan - cpfUsed;
  const availableEquity = Math.max(0, raw);

  const owned = propertyValue - outstandingLoan;
  const equityStake = propertyValue > 0 ? Math.max(0, owned / propertyValue) : 0;

  if (propertyKind === "hdb") {
    return {
      borrowingBase,
      availableEquity: 0,
      equityStake,
      ineligible: true,
      reason:
        "HDB flats are not eligible for equity term loans under prevailing rules. A repricing or refinancing review may still reduce your monthly repayment.",
    };
  }

  return {
    borrowingBase,
    availableEquity,
    equityStake,
    ineligible: false,
    reason:
      availableEquity === 0
        ? "Your outstanding loan and CPF utilisation currently use the full 75% borrowing base. An advisor can review your options as the loan amortises."
        : undefined,
  };
}

/** Standard amortising monthly instalment. */
export function monthlyRepayment(principal: number, annualRatePct: number, years: number) {
  if (principal <= 0 || years <= 0) return 0;
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}
