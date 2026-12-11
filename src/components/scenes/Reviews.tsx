import { HiStar } from "react-icons/hi2";
import { GoogleRating } from "./Hero";
import { reviews, type Review } from "@/data/testimonials";
import { cn } from "@/lib/cn";

/** Real Google reviews, verbatim and all visible: nobody swipes a carousel. */
export function Reviews() {
  const [lead, ...rest] = reviews;

  return (
    <section className="section bg-sky">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2 className="text-title font-extrabold">What it&rsquo;s like working with Dexter</h2>
          <GoogleRating />
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2 lg:gap-6">
          <Quote review={lead} large />
          <div className="grid gap-5 lg:gap-6">
            {rest.map((review) => (
              <Quote key={review.id} review={review} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Quote({ review, large }: { review: Review; large?: boolean }) {
  return (
    <figure className="flex flex-col justify-between rounded-card bg-white p-6 sm:p-8">
      <div>
        <div role="img" aria-label={`${review.rating} out of 5 stars`} className="flex gap-0.5">
          {Array.from({ length: review.rating }).map((_, i) => (
            <HiStar key={i} size={20} className="text-[#F2A900]" aria-hidden />
          ))}
        </div>
        <blockquote
          className={cn("mt-4 leading-relaxed", large && "text-lg lg:text-[1.5rem] lg:leading-[1.45]")}
        >
          <p>&ldquo;{review.quote}&rdquo;</p>
        </blockquote>
      </div>
      <figcaption className="mt-5 font-bold">{review.reviewer}</figcaption>
    </figure>
  );
}
