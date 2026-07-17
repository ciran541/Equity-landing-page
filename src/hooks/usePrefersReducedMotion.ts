"use client";

import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

const readPreference = () =>
  typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia(QUERY).matches
    : false;

/**
 * Reads the preference synchronously on the client's first render.
 *
 * Deferring this to an effect (starting `false`, correcting after mount) looks
 * harmless but is not: motion timelines get built and then reverted a tick
 * later, and `gsap.context().revert()` only restores what GSAP itself wrote.
 * Anything a timeline set imperatively — text content on a counting figure,
 * for instance — stays frozen at its start value, so a reduced-motion visitor
 * reads "$0" where the real number should be.
 *
 * No hydration mismatch: nothing in any component's markup branches on this
 * value, only effects and transition durations.
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(readPreference);

  useEffect(() => {
    const mql = window.matchMedia(QUERY);
    setReduced(mql.matches);

    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
