"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { formatSGD } from "@/lib/format";

/*
 * A condo block with 100 windows, each worth 1% of the home. Filled from the
 * ground up: what's owed, then CPF, then the cash, with the 25% no bank will
 * lend against at the top.
 */
const FLOORS = 20;
const PER_FLOOR = 5;
const FLOOR_H = 21;
const TOP = 42;
const BOTTOM = TOP + FLOORS * FLOOR_H;
const HEIGHT = BOTTOM + 4;

type Part = "loan" | "cpf" | "cash" | "cushion";

const fills: Record<Part, string> = {
  loan: "fill-tower-loan",
  cpf: "fill-tower-cpf",
  cash: "fill-tower-cash",
  cushion: "fill-tower-cushion",
};
const swatches: Record<Part, string> = {
  loan: "bg-tower-loan",
  cpf: "bg-tower-cpf",
  cash: "bg-tower-cash",
  cushion: "bg-tower-cushion ring-1 ring-white/40",
};

function splitWindows(value: number, loan: number, cpf: number, cash: number) {
  const loanW = Math.min(100, Math.round((loan / value) * 100));
  const cpfW = Math.min(100 - loanW, Math.round((cpf / value) * 100));
  // Cash takes what's left of the 75, so rounding never loses or adds a window.
  const cashW = cash > 0 ? Math.max(1, 75 - loanW - cpfW) : 0;
  return { loan: loanW, cpf: cpfW, cash: cashW, cushion: 100 - loanW - cpfW - cashW };
}

/** Centres each label on its floors, then nudges neighbours apart so none overlap. */
function placeLabels(parts: { part: Part; windows: number }[]) {
  const gap = 74;
  let filled = 0;
  const placed = parts.map(({ part, windows }) => {
    const middle = filled + windows / 2;
    filled += windows;
    const anchor = BOTTOM - (middle / PER_FLOOR) * FLOOR_H;
    return { part, anchor, y: anchor };
  });
  // Bottom to top, keeping the lowest label above the ground...
  let limit = BOTTOM - 22;
  for (const label of placed) {
    label.y = Math.min(label.y, limit);
    limit = label.y - gap;
  }
  // ...then top to bottom, in case that pushed the highest one off the roof.
  let ceiling = TOP + 22;
  for (const label of [...placed].reverse()) {
    label.y = Math.max(label.y, ceiling);
    ceiling = label.y + gap;
  }
  return placed;
}

export function Tower({
  value,
  loan,
  cpf,
  cash,
}: {
  value: number;
  loan: number;
  cpf: number;
  cash: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Lit by default, so it's right without JavaScript. If it starts off-screen
  // the lights go out and come on floor by floor as the visitor reaches it.
  const [phase, setPhase] = useState<"lit" | "dark" | "lighting">("lit");

  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setPhase("dark");
    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setPhase("lighting");
        timer = setTimeout(() => setPhase("lit"), 2200);
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const windows = splitWindows(value, loan, cpf, cash);
  const order: Part[] = ["loan", "cpf", "cash", "cushion"];
  const sequence = order.flatMap((part) => Array<Part>(windows[part]).fill(part));

  const text: Record<Part, { amount: string; note: string }> = {
    loan: { amount: formatSGD(loan), note: "still owed to the bank" },
    cpf: { amount: formatSGD(cpf), note: "goes back to your CPF" },
    cash: { amount: formatSGD(cash), note: "this part you could take out" },
    cushion: { amount: `${windows.cushion}%`, note: "stays put, banks won't lend on it" },
  };
  const labels = placeLabels(
    order.filter((part) => windows[part] > 0).map((part) => ({ part, windows: windows[part] })),
  );

  return (
    <div ref={ref} className="relative mx-auto flex w-full max-w-[30rem] lg:[zoom:1.3]" style={{ height: HEIGHT }}>
      <svg
        viewBox={`0 0 190 ${HEIGHT}`}
        width={190}
        height={HEIGHT}
        role="img"
        aria-label={`A building with 100 windows, each 1% of the home. ${windows.loan} are the loan, ${windows.cpf} are CPF, ${windows.cash} are cash you could take out and ${windows.cushion} can't be borrowed against.`}
        className="shrink-0 overflow-visible"
      >
        {/* Neighbours */}
        <path
          d={`M-64 ${BOTTOM}V262h46V${BOTTOM}ZM-22 ${BOTTOM}V338h36V${BOTTOM}ZM212 ${BOTTOM}V420h60V${BOTTOM}ZM284 ${BOTTOM}V392h44V${BOTTOM}Z`}
          className="fill-night-raised/50"
        />

        {/* Roof: water tank, lift room, aircraft light */}
        <path d={`M62 ${TOP}V22h34v${TOP - 22}ZM102 ${TOP}V30h26v${TOP - 30}Z`} className="fill-night-raised" />
        <path d="M79 22V6" className="stroke-night-line" strokeWidth="2" />
        <circle cx="79" cy="5" r="2.5" fill="#E2574C" />

        {/* Block and floor slabs */}
        <rect x="22" y={TOP - 4} width="140" height={BOTTOM - TOP + 4} className="fill-night-raised" />
        {Array.from({ length: FLOORS }).map((_, floor) => (
          <rect key={floor} x="18" y={BOTTOM - (floor + 1) * FLOOR_H - 2} width="148" height="2" className="fill-night-line" />
        ))}

        {sequence.map((part, i) => {
          const floor = Math.floor(i / PER_FLOOR);
          return (
            <rect
              key={i}
              x={28 + (i % PER_FLOOR) * 26}
              y={BOTTOM - (floor + 1) * FLOOR_H + 4}
              width="22"
              height="12"
              rx="1.5"
              className={cn(
                "transition-[fill] duration-300",
                phase === "dark" ? "fill-tower-cushion" : fills[part],
              )}
              style={phase === "lighting" ? { transitionDelay: `${i * 18}ms` } : undefined}
            />
          );
        })}

        {/* Ground and trees */}
        <path d={`M-900 ${BOTTOM + 1}H1400`} className="stroke-night-line" strokeWidth="3" />
        <g fill="#24564F">
          <path d={`M-4 ${BOTTOM}v-14h3v14ZM176 ${BOTTOM}v-18h3v18Z`} />
          <circle cx="-9" cy={BOTTOM - 20} r="11" />
          <circle cx="4" cy={BOTTOM - 22} r="13" />
          <circle cx="172" cy={BOTTOM - 26} r="12" />
          <circle cx="185" cy={BOTTOM - 23} r="14" />
        </g>

        {/* Pointers */}
        {labels.map(({ part, anchor, y }) => (
          <path
            key={part}
            d={`M167 ${anchor}Q180 ${anchor} 196 ${y}`}
            fill="none"
            stroke="#fff"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        ))}
      </svg>

      <dl className="relative flex-1">
        {labels.map(({ part, y }) => (
          <div key={part} className="absolute left-3 right-0 -translate-y-1/2 sm:left-4" style={{ top: y }}>
            <dd
              className={cn(
                "flex items-center gap-2 font-bold leading-none",
                part === "cash" ? "text-2xl sm:text-3xl" : "text-lg",
              )}
            >
              <span aria-hidden className={cn("h-3 w-3 shrink-0 rounded-[2px]", swatches[part])} />
              {text[part].amount}
            </dd>
            <dt className="mt-1 text-balance font-pen text-[1.375rem] leading-[0.95] text-white/90 sm:text-2xl sm:leading-[0.95]">
              {text[part].note}
            </dt>
          </div>
        ))}
      </dl>
    </div>
  );
}
