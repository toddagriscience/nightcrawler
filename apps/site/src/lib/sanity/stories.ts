// Copyright © Todd Agriscience, Inc. All rights reserved.

import { client, defaultSanityFetchOptions } from '@/lib/sanity/client';
import { logger } from '@/lib/logger';
import type {
  SanityStory,
  SanityStoryCard,
  SanityStorySitemapEntry,
} from '@/lib/sanity/story-types';
import type { FilteredResponseQueryOptions } from 'next-sanity';

/** Sanity document type for independent farmer Stories. */
const STORY_DOCUMENT_TYPE = 'story';

/** GROQ filter: published Stories with a usable public slug. */
const GROQ_STORY_WITH_SLUG =
  '_type == $type && defined(slug.current) && slug.current != ""';

/** Card projection for the Stories listing. */
const GROQ_STORY_CARD = `
  _id,
  title,
  slug,
  date,
  thumbnail {
    alt,
    crop,
    hotspot,
    asset
  }
`;

/** Full Story projection, including ordered Portable Text members. */
const GROQ_STORY_DETAIL = `
  _id,
  _updatedAt,
  title,
  subtitle,
  slug,
  date,
  author,
  thumbnail {
    alt,
    crop,
    hotspot,
    asset
  },
  content[] {
    ...,
    _type == "image" => {
      _key,
      _type,
      alt,
      layout,
      crop,
      hotspot,
      asset
    },
    _type == "pullQuote" => {
      _key,
      _type,
      quote,
      attribution
    }
  }
`;

/**
 * Error thrown when a Stories Sanity request fails.
 *
 * Callers must not treat this as an empty listing or a missing document.
 */
export class SanityStoryFetchError extends Error {
  /**
   * @param message - Failure summary
   * @param cause - Original Sanity or network error
   */
  constructor(message: string, cause?: unknown) {
    super(message, cause === undefined ? undefined : { cause });
    this.name = 'SanityStoryFetchError';
  }
}

/**
 * Accept one international route segment, matching Studio's Story slug rule.
 */
export function isStorySlug(slug: unknown): slug is string {
  return typeof slug === 'string' && /^[\p{L}\p{N}\p{M}_-]+$/u.test(slug);
}

/**
 * Logs a Stories fetch failure and rethrows it as {@link SanityStoryFetchError}.
 *
 * @param operation - Helper name for the log line
 * @param error - Original failure
 */
function throwStoryFetchError(operation: string, error: unknown): never {
  logger.error(`Sanity ${operation} failed`, error);
  throw new SanityStoryFetchError(`Sanity ${operation} failed`, error);
}

/**
 * Published Stories for `/stories`, newest first.
 *
 * @param options - Optional Sanity fetch options
 * @returns Card list, or an empty array when no published Stories exist
 * @throws {@link SanityStoryFetchError} when the Sanity request fails
 */
export async function getStories(
  options?: FilteredResponseQueryOptions
): Promise<SanityStoryCard[]> {
  try {
    const query = `*[${GROQ_STORY_WITH_SLUG}] | order(date desc, _id desc) {${GROQ_STORY_CARD}}`;
    const stories = await client.fetch<SanityStoryCard[] | null>(
      query,
      { type: STORY_DOCUMENT_TYPE },
      options ?? defaultSanityFetchOptions
    );

    if (!Array.isArray(stories)) {
      throwStoryFetchError(
        'getStories',
        new Error('Sanity getStories returned a non-array response')
      );
    }

    return stories.filter((story) => isStorySlug(story.slug?.current));
  } catch (error) {
    if (error instanceof SanityStoryFetchError) throw error;
    throwStoryFetchError('getStories', error);
  }
}

/**
 * One published Story by slug.
 *
 * @param slug - Slug `current` value
 * @param options - Optional Sanity fetch options
 * @returns Story document, or `null` when missing or unpublished
 * @throws {@link SanityStoryFetchError} when the Sanity request fails
 */
export async function getStoryBySlug(
  slug: string,
  options?: FilteredResponseQueryOptions
): Promise<SanityStory | null> {
  if (!isStorySlug(slug)) return null;
  try {
    const query = `*[${GROQ_STORY_WITH_SLUG} && slug.current == $slug][0] {${GROQ_STORY_DETAIL}}`;
    const story = await client.fetch<SanityStory | null>(
      query,
      { type: STORY_DOCUMENT_TYPE, slug },
      options ?? defaultSanityFetchOptions
    );

    if (story == null) return null;
    if (story.slug?.current !== slug) return null;
    return story;
  } catch (error) {
    if (error instanceof SanityStoryFetchError) throw error;
    throwStoryFetchError('getStoryBySlug', error);
  }
}

/**
 * Published Stories eligible for the XML sitemap.
 *
 * @param options - Optional Sanity fetch options
 * @returns Sitemap rows, or an empty array when none exist
 * @throws {@link SanityStoryFetchError} when the Sanity request fails
 */
export async function getSitemapStories(
  options?: FilteredResponseQueryOptions
): Promise<SanityStorySitemapEntry[]> {
  try {
    const query = `*[${GROQ_STORY_WITH_SLUG}] | order(_updatedAt desc, _id desc) {
      _id,
      _updatedAt,
      slug
    }`;
    const stories = await client.fetch<SanityStorySitemapEntry[] | null>(
      query,
      { type: STORY_DOCUMENT_TYPE },
      options ?? defaultSanityFetchOptions
    );

    if (!Array.isArray(stories)) {
      throwStoryFetchError(
        'getSitemapStories',
        new Error('Sanity getSitemapStories returned a non-array response')
      );
    }

    return stories.filter((story) => isStorySlug(story.slug?.current));
  } catch (error) {
    if (error instanceof SanityStoryFetchError) throw error;
    throwStoryFetchError('getSitemapStories', error);
  }
}
