// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { SanityStoryCard } from '@/lib/sanity/story-types';

/** Listing fetch outcome for StoriesListing. */
export type StoriesListingStatus = 'ready' | 'error';

/** Props for StoriesListing. */
export interface StoriesListingProps {
  /** Published Story cards, already ordered newest first */
  stories: SanityStoryCard[];
  /** Localized page heading */
  title: string;
  /** Localized introductory copy */
  introduction: string;
  /** Localized empty-state copy */
  emptyMessage: string;
  /** Localized fetch-error copy */
  errorMessage: string;
  /** Site locale used to present card dates */
  locale?: string;
  /** Whether the listing loaded or the Sanity request failed */
  status?: StoriesListingStatus;
}
