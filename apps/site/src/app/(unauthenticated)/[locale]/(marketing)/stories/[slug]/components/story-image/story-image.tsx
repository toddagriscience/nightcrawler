// Copyright © Todd Agriscience, Inc. All rights reserved.

import { logger } from '@/lib/logger';
import { safeImageUrl } from '@/lib/sanity/safe-image-url';
import { storyImageSource } from '@/lib/sanity/story-image-source';
import type { SanityStoryImage } from '@/lib/sanity/story-types';
import type { PortableTextTypeComponentProps } from 'next-sanity';
import Image from 'next/image';

/** Reading-column width in CSS pixels; mirrors `max-w-[685px]`. */
const BODY_COLUMN_WIDTH = 685;

/**
 * In-flow Story photograph. Standard images stay in the reading column; wide
 * images use the outer article container without expanding body text.
 * Inline width keeps the photograph inside its figure when Storybook's image
 * mock writes intrinsic dimensions as CSS pixels.
 *
 * @param props - Portable Text image member
 * @returns The photograph, or `null` when the asset cannot be rendered
 */
export function StoryImage({
  value,
}: PortableTextTypeComponentProps<SanityStoryImage>) {
  const { alt, layout } = value;
  const image = storyImageSource(value);
  if (!image) return null;

  const isWide = layout === 'wide';
  const src = safeImageUrl(image.source, (builder) =>
    isWide
      ? builder
          .width(1124 * 2)
          .height(630 * 2)
          .fit('crop')
          .auto('format')
      : builder
          .width(BODY_COLUMN_WIDTH * 2)
          .fit('max')
          .auto('format')
  );

  if (src === undefined) {
    logger.warn('Skipping story body image: could not build an image URL');
    return null;
  }

  if (isWide) {
    return (
      <figure className="relative mx-auto my-10 aspect-[1124/630] w-full max-w-[1124px] overflow-hidden rounded-sm">
        <Image
          fill
          alt={alt ?? ''}
          className="object-cover"
          sizes="(min-width: 1405px) 1124px, 80vw"
          src={src}
        />
      </figure>
    );
  }

  return (
    <figure className="mx-auto my-10 w-full max-w-[685px]">
      <Image
        alt={alt ?? ''}
        className="h-auto w-full max-w-full rounded-sm"
        height={image.height}
        sizes={`(max-width: ${BODY_COLUMN_WIDTH}px) 100vw, ${BODY_COLUMN_WIDTH}px`}
        src={src}
        style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
        width={image.width}
      />
    </figure>
  );
}
