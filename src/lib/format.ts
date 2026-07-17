const sgd0 = new Intl.NumberFormat("en-SG", {
  style: "currency",
  currency: "SGD",
  maximumFractionDigits: 0,
});

const plain0 = new Intl.NumberFormat("en-SG", { maximumFractionDigits: 0 });

/** $1,820,000 — on-page, where the Singapore context is already established. */
export const formatSGD = (value: number) => sgd0.format(Math.round(value));

/**
 * S$1,820,000 — for records that leave the site (CRM, Sheet exports), where a
 * bare "$" is read out of context and could be taken for USD.
 */
export const formatSGDExplicit = (value: number) => `S$${plain0.format(Math.round(value))}`;

/** 1,820,000 — for inputs, where the currency mark is rendered separately. */
export const formatNumber = (value: number) => plain0.format(Math.round(value));

export const parseNumber = (value: string) => {
  const digits = value.replace(/[^\d]/g, "");
  return digits ? Number.parseInt(digits, 10) : 0;
};

/**
 * Groups a raw digit string: "1800000" -> "1,800,000".
 *
 * Operates on the string rather than going through Number(), so a long paste
 * can't lose precision or come back as "1e+21". Leading zeros are dropped so
 * "007" reads as "7", but a lone "0" survives.
 */
export const groupDigits = (value: string) => {
  const clean = value.replace(/\D/g, "").replace(/^0+(?=\d)/, "");
  return clean.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export const formatPercent = (value: number, dp = 2) =>
  `${value.toFixed(dp).replace(/\.?0+$/, "")}%`;

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);
