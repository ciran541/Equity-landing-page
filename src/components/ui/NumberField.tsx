"use client";

import { useId, useLayoutEffect, useRef } from "react";
import { groupDigits } from "@/lib/format";
import { cn } from "@/lib/cn";

const control =
  "h-[3.25rem] w-full rounded-xl border border-hairline bg-white px-4 py-3 text-base text-graphite transition-colors duration-300 placeholder:text-slateish/50 hover:border-slateish/40 focus:border-azure focus:outline-none focus:ring-2 focus:ring-azure/25";

type Props = {
  name: string;
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  error?: string;
  prefix?: string;
  placeholder?: string;
  /** Guards against absurd input; 10 digits covers any Singapore valuation. */
  maxDigits?: number;
};

/**
 * A currency input that groups digits as you type.
 *
 * Two details make the difference between this feeling native and feeling
 * broken, and both concern the caret:
 *
 * 1. Reformatting rewrites the whole value, which parks the caret at the end.
 *    Anyone correcting a digit mid-number gets thrown to the end after every
 *    keystroke. So we count the digits to the left of the caret, reformat, then
 *    restore the caret after that same digit — commas move, the caret doesn't.
 *
 * 2. Backspacing onto a comma would delete the separator, which reformatting
 *    immediately puts back: the key appears dead. Instead we step the caret over
 *    the comma first and let the browser delete the digit beyond it, which is
 *    what the separator's position implies the user meant.
 */
export function NumberField({
  name,
  label,
  value,
  onValueChange,
  error,
  prefix,
  placeholder,
  maxDigits = 10,
}: Props) {
  const id = useId();
  const errorId = `${id}-error`;
  const inputRef = useRef<HTMLInputElement>(null);
  const caretRef = useRef<number | null>(null);

  // Runs after React has committed the reformatted value to the DOM; setting
  // the caret inside the change handler would target the pre-render value.
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (el && caretRef.current !== null) {
      el.setSelectionRange(caretRef.current, caretRef.current);
      caretRef.current = null;
    }
  });

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const el = event.target;
    const typed = el.value;
    const caret = el.selectionStart ?? typed.length;

    const digitsBeforeCaret = typed.slice(0, caret).replace(/\D/g, "").length;
    const formatted = groupDigits(typed.replace(/\D/g, "").slice(0, maxDigits));

    // Walk the formatted string until the same number of digits has passed.
    let position = 0;
    let seen = 0;
    if (digitsBeforeCaret > 0) {
      while (position < formatted.length && seen < digitsBeforeCaret) {
        if (/\d/.test(formatted[position])) seen++;
        position++;
      }
    }

    caretRef.current = position;
    onValueChange(formatted);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Backspace") return;

    const el = event.currentTarget;
    const start = el.selectionStart ?? 0;
    // Range deletions already behave; only a collapsed caret needs help.
    if (start !== el.selectionEnd || start === 0) return;

    if (el.value[start - 1] === ",") {
      el.setSelectionRange(start - 1, start - 1);
    }
  }

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-slateish">
        {label}
      </label>
      <div className="relative">
        {prefix ? (
          <span
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base text-slateish"
          >
            {prefix}
          </span>
        ) : null}
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="text"
          // "numeric" gives a digits-only keypad; "decimal" would offer a
          // separator key that this field strips anyway.
          inputMode="numeric"
          autoComplete="off"
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            control,
            prefix && "pl-12",
            error && "border-red-400 focus:border-red-500 focus:ring-red-500/20",
          )}
        />
      </div>
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
