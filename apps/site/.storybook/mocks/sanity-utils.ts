// Copyright © Todd Agriscience, Inc. All rights reserved.

/**
 * @fileoverview
 * Storybook stand-in for `@/lib/sanity/utils`.
 *
 * Stories fixtures use fake Sanity asset refs so unit tests can exercise image
 * URL construction. Those refs do not exist on the CDN, so Storybook maps them
 * onto committed public photographs. Production Next.js continues to use the
 * real `urlFor` helper.
 */

import {
  createImageUrlBuilder,
  type SanityImageSource,
} from '@sanity/image-url';
import { client } from '../../src/lib/sanity/client';

const builder = createImageUrlBuilder(client);

/** Committed photographs used by Stories Storybook fixtures. */
const STORY_FIXTURE_IMAGE = '/marketing/farmer.webp';

/** Fake fixture refs mapped onto committed public photographs. */
const STORY_FIXTURE_THUMBNAILS: Record<string, string> = {
  'image-story-1-1200x1200-jpg': STORY_FIXTURE_IMAGE,
  'image-story-2-1200x1200-jpg': STORY_FIXTURE_IMAGE,
  'image-story-3-1200x1200-jpg': STORY_FIXTURE_IMAGE,
  'image-story-4-1200x1200-jpg': STORY_FIXTURE_IMAGE,
  'image-story-5-1200x1200-jpg': STORY_FIXTURE_IMAGE,
  'image-story-6-1200x1200-jpg': STORY_FIXTURE_IMAGE,
  'image-story-body-1600x1067-jpg': '/marketing/who-we-are-header.webp',
  'image-story-body-833x939-webp': STORY_FIXTURE_IMAGE,
  'image-story-body-2000x2000-webp': '/marketing/careers-early-talent.webp',
  'image-story-body-1200x800-jpg': '/marketing/meadow-4.webp',
};

/**
 * Reads a Sanity asset ref from an image source when present.
 *
 * @param source - Image builder input
 * @returns Asset `_ref` when the source carries one
 */
function assetRef(source: SanityImageSource): string | undefined {
  if (typeof source !== 'object' || source === null || !('asset' in source)) {
    return undefined;
  }

  const asset = source.asset;
  if (typeof asset !== 'object' || asset === null || !('_ref' in asset)) {
    return undefined;
  }

  return typeof asset._ref === 'string' ? asset._ref : undefined;
}

/**
 * Builds a chainable local-image stand-in with the same builder API the Story
 * cards and article photographs call on a real Sanity image builder.
 *
 * @param src - Public image path
 * @returns Minimal builder used by Story fixtures
 */
function localImageBuilder(src: string) {
  const chain = {
    width: () => chain,
    height: () => chain,
    fit: () => chain,
    auto: () => chain,
    url: () => src,
  };
  return chain;
}

/**
 * Resolves a Sanity image, or a committed fixture photograph in Storybook.
 *
 * @param source - Sanity image source
 * @returns Image URL builder
 */
export function urlFor(source: SanityImageSource) {
  const ref = assetRef(source);
  const localSrc =
    ref === undefined ? undefined : STORY_FIXTURE_THUMBNAILS[ref];

  if (localSrc !== undefined) {
    return localImageBuilder(localSrc);
  }

  return builder.image(source);
}
