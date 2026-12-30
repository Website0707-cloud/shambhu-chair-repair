import { BUSINESS } from './business';

export interface VerifiedGoogleReview {
  id: string;
  authorName: string;
  rating: number;
  relativeTime: string;
  text: string;
  sourceUrl?: string;
}

export interface GoogleReviewsConfig {
  /** Direct Google Business Profile / Google Maps URL for the verified listing. */
  profileUrl: string;
  /** Optional direct "Write a Google Review" URL (e.g. https://g.page/r/<CODE>/review). */
  writeReviewUrl: string | null;
  /** Optional official Google / third-party embed widget iframe URL. */
  embedWidgetUrl: string | null;
  /** Verified aggregate rating — keep null until pulled from an approved Google source. */
  verifiedSummary: {
    averageRating: number;
    totalReviews: number;
    sourceLabel: string;
  } | null;
  /** Verified Google reviews only. Leave empty until populated from Google Business Profile. */
  verifiedReviews: VerifiedGoogleReview[];
}

/**
 * OWNER CONFIGURATION — GOOGLE BUSINESS PROFILE REVIEWS
 * Never add fabricated ratings or reviews here.
 * To connect live reviews:
 *   1. Paste your exact Google Business Profile shortlink into `profileUrl`.
 *   2. Optionally paste your review link into `writeReviewUrl`.
 *   3. Optionally paste an approved embed widget URL into `embedWidgetUrl`,
 *      or populate `verifiedSummary` + `verifiedReviews` from your GBP export.
 */
export const GOOGLE_REVIEWS_CONFIG: GoogleReviewsConfig = {
  profileUrl: BUSINESS.directionsUrl,
  writeReviewUrl: null,
  embedWidgetUrl: null,
  verifiedSummary: null,
  verifiedReviews: [],
};
