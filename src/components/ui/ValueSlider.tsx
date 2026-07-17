"use client";

import { useId } from "react";
import { formatSGD } from "@/lib/format";

/**
 * A range input styled as a wealth-dashboard control.
 *
 * The native input is kept as the real control (keyboard, screen reader and
 * touch semantics come free); the visible track is painted behind it. Styling
 * a real input beats rebuilding one with divs and losing all of that.
 */
export function ValueSlider({
  label,
  hint,
  value,
  min,
  max,
  step,
  onChange,
  disabled,
}: {
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}) {
  const id = useId();
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;

  return (
    <div className={disabled ? "opacity-40 transition-opacity duration-500" : "transition-opacity duration-500"}>
      <div className="flex items-baseline justify-between gap-6">
        <label htmlFor={id} className="text-sm text-slateish">
          {label}
        </label>
        <output htmlFor={id} className="tabular font-display text-xl font-light text-ink">
          {formatSGD(value)}
        </output>
      </div>

      {/* 44px tall so the whole strip is draggable on touch, not just the thumb. */}
      <div className="relative mt-3 h-11">
        {/* Track */}
        <div aria-hidden className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-hairline">
          <div
            className="h-full rounded-full bg-gradient-to-r from-ink to-azure-500 transition-[width] duration-200 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
        {/* Thumb */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-azure-600 bg-white shadow-card transition-[left] duration-200 ease-out"
          style={{ left: `${pct}%` }}
        />
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent
            [&::-webkit-slider-thumb]:h-11 [&::-webkit-slider-thumb]:w-11 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-transparent
            [&::-moz-range-thumb]:h-11 [&::-moz-range-thumb]:w-11 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent"
        />
      </div>

      {hint ? (
        <p id={`${id}-hint`} className="mt-2 text-xs leading-relaxed text-slateish/75">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
