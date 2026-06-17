import { StarIcon } from "@/components/icons";
import type { Review } from "@/lib/site";

const sourceBadge: Record<Review["source"], string> = {
  Google: "Google",
  BBB: "BBB A+",
  Facebook: "Facebook",
};

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="group relative flex flex-col gap-4 border border-navy-800 bg-navy-900/40 p-6 transition hover:border-copper-500/60 hover:bg-navy-900/70">
      <div className="flex items-center justify-between">
        <div
          className="flex items-center gap-0.5 text-copper-400"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon
              key={i}
              className="h-4 w-4"
              filled={i < review.rating}
            />
          ))}
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy-400">
          {review.date}
        </span>
      </div>

      <p className="prose-strong text-[15px] leading-relaxed text-navy-100">
        &ldquo;{review.text}&rdquo;
      </p>

      <div className="mt-auto flex items-center justify-between border-t border-navy-800 pt-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">
            {review.author}
          </p>
          <p className="text-xs text-navy-400">{review.city}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="border border-copper-500/40 bg-copper-500/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-copper-300">
            {review.service}
          </span>
          <span className="text-[10px] uppercase tracking-[0.16em] text-navy-500">
            {sourceBadge[review.source]}
          </span>
        </div>
      </div>
    </article>
  );
}

export function Stars({ rating = 5, className }: { rating?: number; className?: string }) {
  return (
    <div
      className={`flex items-center gap-0.5 text-copper-400 ${className ?? ""}`}
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} className="h-4 w-4" filled={i < rating} />
      ))}
    </div>
  );
}
