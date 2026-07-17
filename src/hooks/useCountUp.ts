"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/**
 * Eases a displayed number toward `value`. Used for equity figures, which
 * should settle rather than snap — the motion is what makes a number feel
 * "calculated" instead of merely printed.
 */
export function useCountUp(value: number, duration = 1.1) {
  const [display, setDisplay] = useState(value);
  const proxy = useRef({ n: value });
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setDisplay(value);
      return;
    }

    const tween = gsap.to(proxy.current, {
      n: value,
      duration,
      ease: "power3.out",
      overwrite: true,
      onUpdate: () => setDisplay(proxy.current.n),
    });

    return () => {
      tween.kill();
    };
  }, [value, duration, reduced]);

  return display;
}
