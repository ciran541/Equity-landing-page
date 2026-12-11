import { steps } from "@/data/steps";

export function Timeline() {
  return (
    <section className="section">
      <div className="shell">
        <h2 className="text-title font-extrabold">What happens after you send it</h2>
        <ol className="mt-10 grid gap-y-8 lg:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.title}
              className="relative border-l-[3px] border-marigold pl-6 lg:border-l-0 lg:border-t-[3px] lg:pl-0 lg:pr-8 lg:pt-7"
            >
              <span
                aria-hidden
                className="absolute -left-[0.5625rem] top-1 h-[0.9375rem] w-[0.9375rem] rotate-45 bg-ink lg:-top-[0.5625rem] lg:left-0"
              />
              <p className="font-medium text-ink-soft">{step.when}</p>
              <h3 className="mt-1 text-xl font-bold tracking-tight">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{step.copy}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-[44rem] leading-relaxed">
          <strong className="font-bold">Moving your whole mortgage to a new bank as well?</strong> Your
          current bank needs at least 2 months&rsquo; notice, so it&rsquo;s worth starting early.
        </p>
      </div>
    </section>
  );
}
