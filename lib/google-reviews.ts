import { GOOGLE_REVIEWS, type GoogleReviewItem } from '@/lib/site-data';

const DEFAULT_PLACE_ID = 'ChIJUTNnpe6HljkRyhS7-0LOnuk';

interface GooglePlacesReview {
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: {
    text?: string;
  };
  authorAttribution?: {
    displayName?: string;
  };
}

interface GooglePlacesResponse {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: GooglePlacesReview[];
}

export interface GoogleReviewsResult {
  rating: number;
  totalReviews: number | null;
  googleMapsUri: string;
  reviews: GoogleReviewItem[];
  isLive: boolean;
}

function getFallbackResult(placeId: string): GoogleReviewsResult {
  return {
    rating: 5.0,
    totalReviews: null,
    googleMapsUri: `https://www.google.com/maps/place/?q=place_id:${placeId}`,
    reviews: GOOGLE_REVIEWS,
    isLive: false,
  };
}

export async function getGoogleReviews(): Promise<GoogleReviewsResult> {
  const placeId = process.env.GOOGLE_PLACE_ID || DEFAULT_PLACE_ID;
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;

  if (!apiKey) {
    return getFallbackResult(placeId);
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'rating,userRatingCount,reviews,googleMapsUri',
        },
        next: { revalidate: 86400 },
      }
    );

    if (!response.ok) {
      return getFallbackResult(placeId);
    }

    const data = (await response.json()) as GooglePlacesResponse;

    const mappedReviews: GoogleReviewItem[] = (data.reviews ?? [])
      .filter((review) => Boolean(review.text?.text?.trim()))
      .slice(0, 4)
      .map((review) => ({
        quote: review.text?.text?.trim() ?? '',
        author: review.authorAttribution?.displayName ?? 'Google User',
        context: review.relativePublishTimeDescription ?? 'Verified Google Review',
        rating: Math.max(1, Math.min(5, Math.round(review.rating ?? 5))),
        source: 'Google Review',
      }));

    if (mappedReviews.length === 0) {
      return getFallbackResult(placeId);
    }

    return {
      rating: typeof data.rating === 'number' ? data.rating : 5.0,
      totalReviews:
        typeof data.userRatingCount === 'number' ? data.userRatingCount : null,
      googleMapsUri:
        data.googleMapsUri ??
        `https://www.google.com/maps/place/?q=place_id:${placeId}`,
      reviews: mappedReviews,
      isLive: true,
    };
  } catch {
    return getFallbackResult(placeId);
  }
}

