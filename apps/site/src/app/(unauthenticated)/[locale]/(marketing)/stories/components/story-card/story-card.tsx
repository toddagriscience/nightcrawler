// Copyright © Todd Agriscience, Inc. All rights reserved.

import { ContentCard } from '@/components/common/content-card/content-card';
import { formatContentCardDate } from '@/lib/sanity/article-display-dates';
import { contentCardImageUrl } from '@/lib/sanity/safe-image-url';
import { storyImageSource } from '@/lib/sanity/story-image-source';

import { getStoryDetailPath } from '../../utils';
import type { StoryCardProps } from './types/story-card';

/**
 * Listing card for one farmer Story: square thumbnail, title, and publication date.
 * The entire card is one locale-aware link to `/stories/[slug]`.
 *
 * @param props - {@link StoryCardProps}
 * @returns The linked card
 */
export function StoryCard({ story, locale }: StoryCardProps) {
  const src = contentCardImageUrl(storyImageSource(story.thumbnail)?.source);
  const formattedDate = formatContentCardDate(story.date, locale);

  return (
    <ContentCard
      headingLevel={2}
      href={getStoryDetailPath(story.slug.current)}
      title={story.title}
      thumbnail={src ? { src, alt: story.thumbnail?.alt ?? '' } : undefined}
      date={formattedDate ? { dateTime: story.date, formattedDate } : undefined}
    />
  );
}
