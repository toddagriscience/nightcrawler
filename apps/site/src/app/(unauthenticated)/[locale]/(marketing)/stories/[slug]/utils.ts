// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { SanityStory } from '@/lib/sanity/story-types';

/**
 * First nonempty narrative paragraph, used when a Story has no subtitle.
 *
 * @param story - Published Story document
 * @returns Plain paragraph text, or an empty string
 */
export function firstStoryParagraph(story: SanityStory): string {
  for (const item of story.content ?? []) {
    if (
      item?._type !== 'block' ||
      !('children' in item) ||
      item.style !== 'normal' ||
      item.listItem != null ||
      !Array.isArray(item.children)
    ) {
      continue;
    }
    const text = item.children
      .map((child) =>
        child?._type === 'span' && typeof child.text === 'string'
          ? child.text
          : ''
      )
      .join('')
      .trim();
    if (text !== '') return text;
  }
  return '';
}

/**
 * Meta description for a Story: subtitle, otherwise the first paragraph, otherwise the listing fallback.
 *
 * @param story - Published Story document
 * @param fallback - Localized listing description
 * @returns Description text
 */
export function storyMetaDescription(
  story: SanityStory,
  fallback: string
): string {
  const subtitle = story.subtitle?.trim();
  if (subtitle !== undefined && subtitle.length > 0) return subtitle;
  const paragraph = firstStoryParagraph(story);
  return paragraph !== '' ? paragraph : fallback;
}
