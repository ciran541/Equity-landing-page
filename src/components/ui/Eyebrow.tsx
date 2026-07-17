import { cn } from "@/lib/cn";

/** Small caps label with a hairline rule — the page's editorial section marker. */
export function Eyebrow({
  children,
  className,
  tone = "ink",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "ink" | "light";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 text-eyebrow font-medium uppercase",
        tone === "ink" ? "text-slateish" : "text-white/60",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn("h-px w-8", tone === "ink" ? "bg-azure" : "bg-white/40")}
      />
      {children}
    </span>
  );
}
