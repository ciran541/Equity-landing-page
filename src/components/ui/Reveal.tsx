"use client";

import { useGsapScope } from "@/hooks/useGsapScope";
import { cn } from "@/lib/cn";

/**
 * Scroll-triggered fade-rise for any block of content.
 * Children start visible in the DOM; GSAP hides them on mount only when motion
 * is allowed, so no-JS and reduced-motion users always see the content.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "li" | "span";
}) {
  const ref = useGsapScope<HTMLDivElement>(({ scope, gsap }) => {
    gsap.fromTo(
      scope,
      { autoAlpha: 0, y },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.1,
        delay,
        ease: "power3.out",
        scrollTrigger: { trigger: scope, start: "top 85%", once: true },
      },
    );
  });

  return (
    // @ts-expect-error -- polymorphic tag with a single shared ref type
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/**
 * Editorial mask reveal: each line rises out from behind a clipped edge.
 * Lines are passed explicitly rather than split at runtime — it keeps the
 * markup semantic, avoids a paid SplitText dependency, and means the line
 * breaks are an intentional typographic decision rather than a measurement.
 */
export function MaskLines({
  lines,
  className,
  lineClassName,
  as: Tag = "h2",
  stagger = 0.09,
  delay = 0,
}: {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  as?: "h1" | "h2" | "h3" | "p";
  stagger?: number;
  delay?: number;
}) {
  const ref = useGsapScope<HTMLHeadingElement>(({ scope, gsap }) => {
    const inners = scope.querySelectorAll<HTMLElement>("[data-mask-inner]");
    gsap.fromTo(
      inners,
      { yPercent: 105 },
      {
        yPercent: 0,
        duration: 1.25,
        delay,
        ease: "power4.out",
        stagger,
        scrollTrigger: { trigger: scope, start: "top 88%", once: true },
      },
    );
  });

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className={cn("mask-line", lineClassName)}>
          <span data-mask-inner className="block">
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
