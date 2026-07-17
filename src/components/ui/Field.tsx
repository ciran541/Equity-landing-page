"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * Controls are 52px tall — comfortably above the 44px touch-target floor, since
 * most of this page's traffic arrives on a phone from Meta.
 */
const control =
  "h-[3.25rem] w-full rounded-xl border border-hairline bg-white text-base text-graphite transition-colors duration-300 placeholder:text-slateish/50 hover:border-slateish/40 focus:border-azure focus:outline-none focus:ring-2 focus:ring-azure/25";

type FieldProps = {
  name: string;
  label: string;
  error?: string;
  /** Static adornment, e.g. "S$" or "+65". Kept out of the value. */
  prefix?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export function Field({ name, label, error, prefix, className, ...props }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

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
          id={id}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            control,
            "px-4 py-3",
            prefix && "pl-12",
            error && "border-red-400 focus:border-red-500 focus:ring-red-500/20",
            className,
          )}
          {...props}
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

type SelectProps = {
  name: string;
  label: string;
  options: string[];
} & React.SelectHTMLAttributes<HTMLSelectElement>;

export function Select({ name, label, options, className, ...props }: SelectProps) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-slateish">
        {label}
      </label>
      <div className="relative">
        <select id={id} name={name} className={cn(control, "appearance-none px-4 py-3 pr-11", className)} {...props}>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <span
          aria-hidden
          className="pointer-events-none absolute right-4 top-1/2 h-2 w-2 -translate-y-[70%] rotate-45 border-b border-r border-slateish"
        />
      </div>
    </div>
  );
}
