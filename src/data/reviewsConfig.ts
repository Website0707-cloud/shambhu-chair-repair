export interface VerifiedGoogleReview {
  id: string;
  authorName: string;
  rating: number;
  relativeTime: string;
  text: string;
  sourceUrl?: string;
}

export interface GoogleReviewsConfig {
  /** Official Google Business Profile review URL (leave null until available). */
  profileUrl: string | null;
  /** Optional direct "Write a Google Review" URL (leave null until available). */
  writeReviewUrl: string | null;
  /** Optional approved Google review embed widget iframe URL. */
  embedWidgetUrl: string | null;
  /** Verified aggregate rating — keep null until supplied from Google Business Profile. */
  verifiedSummary: {
    averageRating: number;
    totalReviews: number;
    sourceLabel: string;
  } | null;
  /** Verified Google reviews only. Leave empty until supplied from Google Business Profile. */
  verifiedReviews: VerifiedGoogleReview[];
}

/**
 * OWNER CONFIGURATION — GOOGLE REVIEWS
 * When your official Google Business Profile URL is ready, paste it into `profileUrl`.
 * Never add fabricated ratings, stars, or reviews.
 */
export const GOOGLE_REVIEWS_CONFIG: GoogleReviewsConfig = {
  profileUrl: null,
  writeReviewUrl: null,
  embedWidgetUrl: null,
  verifiedSummary: null,
  verifiedReviews: [],
};
