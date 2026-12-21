// Copyright © Todd Agriscience, Inc. All rights reserved.

import { logger } from '@/lib/logger';
import { urlFor } from '@/lib/sanity/utils';
import type { SanityImageSource } from '@sanity/image-url';

type ImageBuilder = NonNullable<ReturnType<typeof urlFor>>;

/** Build a Sanity URL without dropping the surrounding content for a broken image. */
export function safeImageUrl(
  source: SanityImageSource,
  configure: (builder: ImageBuilder) => ImageBuilder
): string | undefined {
  try {
    const builder = urlFor(source);
    const url = builder && configure(builder).url();
    if (url) return url;
    logger.error('Failed to build Sanity image URL: missing builder or URL');
  } catch (error) {
    logger.error('Failed to build Sanity image URL', error);
  }
  return undefined;
}

/** Resolve a square thumbnail from the full image including its editorial crop and hotspot. */
export function contentCardImageUrl(
  source?: SanityImageSource
): string | undefined {
  return source
    ? safeImageUrl(source, (image) => image.width(900).height(900))
    : undefined;
}
