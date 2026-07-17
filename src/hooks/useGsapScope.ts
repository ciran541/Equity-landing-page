"use client";

import { useLayoutEffect, useRef, type DependencyList, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type ScopeBuilder = (ctx: {
  scope: HTMLElement;
  gsap: typeof gsap;
  ScrollTrigger: typeof ScrollTrigger;
}) => void | (() => void);

/**
 * Runs `build` inside a gsap.context bound to a container element, so every
 * tween, timeline and ScrollTrigger created within is reverted on unmount.
 * This is the only place components should touch GSAP directly.
 *
 * When the user prefers reduced motion the builder never runs, leaving the
 * markup in its natural (already visible) state — so animation is purely
 * additive and nothing is stranded at opacity 0.
 */
export function useGsapScope<T extends HTMLElement = HTMLDivElement>(
  build: ScopeBuilder,
  deps: DependencyList = [],
): RefObject<T | null> {
  const ref = useRef<T>(null);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const scope = ref.current;
    if (!scope || reduced) return;

    const ctx = gsap.context(() => build({ scope, gsap, ScrollTrigger }), scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps]);

  return ref;
}

export { gsap, ScrollTrigger };
