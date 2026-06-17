import { Star } from "lucide-react";
import type { Review } from "@/lib/site";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="card flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={
                i < review.rating
                  ? "h-4 w-4 fill-copper-400 text-copper-400"
                  : "h-4 w-4 text-navy-700"
              }
              aria-hidden="true"
            />
          ))}
        </div>
        <span className="text-xs uppercase tracking-wider text-navy-400">{review.date}</span>
      </div>
      <p className="prose-quiet">“{review.text}”</p>
      <div className="mt-auto flex items-center justify-between border-t border-navy-800 pt-4">
        <div>
          <p className="text-sm font-semibold text-white">{review.author}</p>
          <p className="text-xs text-navy-400">{review.city}</p>
        </div>
        <span className="rounded-full border border-copper-500/30 bg-copper-500/10 px-3 py-1 text-xs font-medium text-copper-300">
          {review.service}
        </span>
      </div>
    </article>
  );
}

export function Stars({ rating = 5, className }: { rating?: number; className?: string }) {
  return (
    <div className={className} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < rating
              ? "inline h-4 w-4 fill-copper-400 text-copper-400"
              : "inline h-4 w-4 text-navy-700"
          }
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
