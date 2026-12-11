import Image from "next/image";
import { HiStar } from "react-icons/hi2";
import { EnquiryForm } from "./EnquiryForm";
import { advisor, googleRating } from "@/data/testimonials";
import { cn } from "@/lib/cn";

/**
 * Headline, Dexter, form. On a phone the form is a white sheet that Dexter sits
 * behind, and the first question is on screen without scrolling.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-marigold max-sm:border-b-2 max-sm:border-white">
      <div className="shell relative grid lg:min-h-[43rem] lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-10">
        <LogoFacets className="absolute -right-24 -top-10 w-[24rem] lg:left-[24%] lg:right-auto lg:top-4 lg:w-[42rem]" />

        <div className="relative lg:static">
          {/* Clipped where the sheet starts on phones, at the section's foot on desktop. */}
          <div className="pointer-events-none absolute -right-5 bottom-0 top-3 w-[15.75rem] overflow-hidden max-sm:-mb-5 sm:right-4 lg:left-[33%] lg:right-auto lg:top-auto lg:h-[36.5rem] lg:w-[26.6rem]">
            <div className="absolute left-[2.5rem] top-0 aspect-[1350/1853] w-[15.75rem] sm:left-0 lg:bottom-0 lg:top-auto lg:w-full">
              <Image
                src={advisor.image}
                alt="Dexter Sim, founder of The Loan Connection"
                fill
                priority
                sizes="(max-width: 1024px) 252px, 430px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="relative min-h-[17rem] pb-6 pt-7 lg:pb-16 lg:pt-20">
            <h1 className="max-w-[6em] text-hero font-extrabold">
              How much cash is sitting in your home?
            </h1>
            <p className="mt-3 max-w-[11rem] text-[0.9375rem] leading-snug sm:max-w-[20rem] lg:mt-6 lg:max-w-[21rem] lg:text-lg lg:leading-normal">
              Borrow against your condo, EC or landed home. No selling, no moving out.
            </p>
            <GoogleRating className="mt-8 hidden lg:inline-flex" />
          </div>
        </div>

        <div className="relative max-sm:-mx-5 max-sm:rounded-t-card max-sm:bg-white sm:pb-6 lg:self-center lg:py-12">
          <EnquiryForm id="enquire" className="max-sm:shadow-none" />
          <GoogleRating className="max-sm:px-5 sm:mt-4 lg:hidden" />
        </div>
      </div>
    </section>
  );
}

export function GoogleRating({ className }: { className?: string }) {
  return (
    <a
      href={googleRating.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex min-h-[2.75rem] items-center gap-2.5 font-medium", className)}
    >
      <span className="shrink-0 rounded-md bg-white sm:px-2.5 sm:py-1.5">
        <Image src="/images/brand/google-logo.svg" alt="" width={62} height={21} className="h-[1.3rem] w-auto" />
      </span>
      <span className="text-[0.9375rem] leading-tight">
        <strong className="inline-flex items-center gap-1 font-bold">
          {googleRating.score} <HiStar aria-hidden />
        </strong>{" "}
        from <span className="underline underline-offset-2">{googleRating.count} Google reviews</span>
      </span>
    </a>
  );
}

/** The faceted diamond from TLC's logo, tone on tone. */
export function LogoFacets({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden className={cn("pointer-events-none", className)}>
      <path d="M100 0 150 50 100 100 50 50Z" fill="#FFD365" />
      <path d="M150 50 200 100 150 150 100 100Z" fill="#F9BE33" />
      <path d="M100 100 150 150 100 200 50 150Z" fill="#F7B928" />
      <path d="M50 50 100 100 50 150 0 100Z" fill="#FFD976" />
      <path d="M100 45 155 100 100 155 45 100Z" fill="none" stroke="#FFC940" strokeWidth="9" />
    </svg>
  );
}
