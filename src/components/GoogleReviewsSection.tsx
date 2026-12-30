import { ExternalLink, MessageSquareQuote, ShieldCheck, Star } from 'lucide-react';
import { GOOGLE_REVIEWS_CONFIG } from '../data/reviewsConfig';
import { BUSINESS } from '../data/business';

interface GoogleReviewsSectionProps {
  /** Compact mode fits inside the right column of LocationSection on the homepage. */
  compact?: boolean;
}

export function GoogleReviewsSection({ compact = false }: GoogleReviewsSectionProps) {
  const {
    profileUrl,
    writeReviewUrl,
    embedWidgetUrl,
    verifiedSummary,
    verifiedReviews,
  } = GOOGLE_REVIEWS_CONFIG;

  const hasEmbed = Boolean(embedWidgetUrl);
  const hasVerifiedList = verifiedReviews.length > 0;

  return (
    <div
      data-testid="google-reviews-section"
      className={`bg-surface-light border border-slate-200 rounded-lg ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div
        className={`flex flex-col gap-4 ${
          compact ? '' : 'sm:flex-row sm:items-start justify-between'
        }`}
      >
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>Google Business Profile</span>
          </div>
          <h3
            className={`mt-1.5 font-display font-bold text-slate-900 tracking-tight ${
              compact ? 'text-lg' : 'text-2xl'
            }`}
          >
            Verified Customer Reviews
          </h3>

          {verifiedSummary ? (
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-700">
              <span className="inline-flex items-center gap-1 font-bold text-slate-900 tabular-nums">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
                {verifiedSummary.averageRating.toFixed(1)}
              </span>
              <span>
                based on {verifiedSummary.totalReviews} verified{' '}
                {verifiedSummary.sourceLabel}
              </span>
            </div>
          ) : (
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 max-w-xl">
              We only display authentic customer feedback published directly on
              Google. Open our Google Business Profile to read genuine reviews
              and ratings from clients across Ulhasnagar, Kalyan, Dombivli, and
              Thane.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-slate-navy hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            <Star className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Google Reviews</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>

          {writeReviewUrl && (
            <a
              href={writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-md bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <MessageSquareQuote className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Write a Review</span>
            </a>
          )}
        </div>
      </div>

      {hasEmbed && embedWidgetUrl ? (
        <div className="mt-5 rounded-md overflow-hidden border border-slate-200 bg-white">
          <iframe
            title={`${BUSINESS.shortName} Google Reviews`}
            src={embedWidgetUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full min-h-[280px] border-0"
          />
        </div>
      ) : hasVerifiedList ? (
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {verifiedReviews.map((review) => (
            <article
              key={review.id}
              className="bg-white border border-slate-200 rounded-md p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-bold text-slate-900 truncate">
                    {review.authorName}
                  </p>
                  <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-slate-700 tabular-nums shrink-0">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" aria-hidden="true" />
                    {review.rating.toFixed(1)}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {review.text}
                </p>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{review.relativeTime}</span>
                {review.sourceUrl && (
                  <a
                    href={review.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-action-orange hover:underline"
                  >
                    View on Google
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Live review embed awaits owner Google Business Profile connection.</span>
          <span className="font-medium text-slate-700">No synthetic or placeholder reviews shown</span>
        </div>
      )}
    </div>
  );
}
