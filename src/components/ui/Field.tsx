"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

/** 52px tall and 16px text: easy to hit, and iOS doesn't zoom in on focus. */
export const controlClass =
  "h-[3.25rem] w-full rounded-control border-2 border-line bg-white px-4 text-base text-ink transition-colors placeholder:text-ink-soft/60 hover:border-ink-soft/50 focus:border-ink focus:outline-none";

export const errorClass = "border-red-600 hover:border-red-600 focus:border-red-600";

type FieldProps = {
  name: string;
  label: string;
  error?: string;
  /** Static adornment, e.g. "+65". Kept out of the value. */
  prefix?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export function Field({ name, label, error, prefix, className, ...props }: FieldProps) {
  const id = useId();

  return (
    <FieldShell id={id} label={label} error={error} prefix={prefix}>
      <input
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(controlClass, prefix && "pl-14", error && errorClass, className)}
        {...props}
      />
    </FieldShell>
  );
}

/** Label, adornment and error line shared by every input on the page. */
export function FieldShell({
  id,
  label,
  error,
  prefix,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  prefix?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.9375rem] font-medium">
        {label}
      </label>
      <div className="relative">
        {prefix ? (
          <span
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft"
          >
            {prefix}
          </span>
        ) : null}
        {children}
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
