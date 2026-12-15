import { CheckCircle2, Star } from 'lucide-react';
import { SAMPLE_REVIEWS } from '@/config/seo';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="border-b border-rose-900/30 bg-[#090608] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-rose-400">
            Reviews
          </p>
          <h2 className="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            Loved across Kanpur
          </h2>
          <div className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-rose-900/50 bg-[#140a0e] px-3.5 py-1 text-[11px] font-medium text-zinc-200">
            <div className="flex items-center gap-0.5 text-rose-400" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
              ))}
            </div>
            <span>Verified Kanpur Buyer Feedback</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SAMPLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-rose-900/40 bg-[#120b0e] p-5 transition-colors hover:border-rose-700/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-rose-500 text-rose-500"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="rounded-lg border border-rose-900/50 bg-[#1c0d14] px-2.5 py-0.5 text-[11px] font-semibold text-rose-300">
                    {review.product}
                  </span>
                </div>

                <blockquote className="mt-4 text-sm italic leading-relaxed text-zinc-300">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-rose-950/70 pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#800020] to-[#be123c] text-xs font-bold text-white">
                    {review.initial}
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-xs font-bold text-white">
                      <span>{review.author}</span>
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-rose-400"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="text-[11px] text-zinc-400">{review.location}</div>
                  </div>
                </div>
                <span className="text-[11px] text-zinc-500">{review.dateLabel}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
