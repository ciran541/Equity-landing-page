type ClassValue = string | number | null | false | undefined;

/** Minimal class joiner — avoids pulling in clsx for a one-line need. */
export const cn = (...values: ClassValue[]) => values.filter(Boolean).join(" ");
