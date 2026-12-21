// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { SanityStoryCard } from '@/lib/sanity/story-types';

/** Props for StoryCard. */
export interface StoryCardProps {
  /** Published Story card fields */
  story: SanityStoryCard;
  /** Site locale used to present the publication date */
  locale?: string;
}
