// Copyright © Todd Agriscience, Inc. All rights reserved.

import { localizePathname } from '@/i18n/locale-path';

/** Public Stories listing path, without a locale prefix. */
export const STORIES_LISTING_PATH = '/stories';

/**
 * Public path for a Story detail page, without a locale prefix.
 *
 * @param slug - Story slug `current` value
 * @returns Path such as `/stories/leadership-is-productive`
 */
export function getStoryDetailPath(slug: string): string {
  return `/stories/${slug}`;
}

/**
 * Locale-aware public path for a Story, matching `localePrefix: 'as-needed'`.
 *
 * @param slug - Story slug `current` value
 * @param locale - Site locale segment
 * @returns Canonical path for the locale
 */
export function getLocalizedStoryPath(slug: string, locale: string): string {
  return localizePathname(getStoryDetailPath(slug), locale);
}

/**
 * Locale-aware public path for the Stories listing.
 *
 * @param locale - Site locale segment
 * @returns Canonical listing path for the locale
 */
export function getLocalizedStoriesListingPath(locale: string): string {
  return localizePathname(STORIES_LISTING_PATH, locale);
}
