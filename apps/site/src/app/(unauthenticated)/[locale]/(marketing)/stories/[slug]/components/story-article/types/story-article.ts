// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { SanityStory } from '@/lib/sanity/story-types';

/** Localized chrome for StoryArticle. */
export interface StoryArticleCopy {
  /** Share button label */
  shareLabel: string;
  /** Copied confirmation */
  copiedLabel: string;
  /** Localized clipboard failure */
  copyFailedLabel: string;
  /** Author label */
  authorLabel: string;
}

/** Props for StoryArticle. */
export interface StoryArticleProps {
  /** Published Story document */
  story: SanityStory;
  /** Site locale used to present the publication date */
  locale?: string;
  /** Localized interface labels */
  copy: StoryArticleCopy;
}
