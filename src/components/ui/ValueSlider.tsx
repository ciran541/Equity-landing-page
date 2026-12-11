"use client";

import { useId } from "react";
import { formatSGD } from "@/lib/format";

/**
 * A native range input with a painted track, so keyboard, touch and screen
 * reader support come free. 44px tall: the whole strip is draggable.
 */
export function ValueSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  const id = useId();
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-6">
        <label htmlFor={id} className="text-white/80">
          {label}
        </label>
        <output htmlFor={id} className="text-xl font-bold">
          {formatSGD(value)}
        </output>
      </div>
      <div className="relative mt-1 h-11">
        <div aria-hidden className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-night-line">
          <div className="h-full rounded-full bg-white" style={{ width: `${pct}%` }} />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-3 top-1/2">
          <div
            className="absolute h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-[6px] border-white bg-night"
            style={{ left: `${pct}%` }}
          />
        </div>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-valuetext={formatSGD(value)}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent
            [&::-moz-range-thumb]:h-11 [&::-moz-range-thumb]:w-7 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent
            [&::-webkit-slider-thumb]:h-11 [&::-webkit-slider-thumb]:w-7 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-transparent"
        />
      </div>
    </div>
  );
}
