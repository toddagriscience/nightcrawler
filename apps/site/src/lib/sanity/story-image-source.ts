// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { SanityStoryThumbnail } from '@/lib/sanity/story-types';

/** Normalize nullable GROQ fields before passing an image to Sanity. */
export function storyImageSource(image?: SanityStoryThumbnail | null) {
  const asset = image?.asset;
  const id = asset?._ref ?? asset?._id;
  if (!asset || typeof id !== 'string') return;

  const dimensions = /^image-[\w-]+-([1-9]\d*)x([1-9]\d*)-[a-z0-9]+$/.exec(id);
  if (!dimensions) return;
  const width = Number(dimensions[1]);
  const height = Number(dimensions[2]);
  if (!Number.isSafeInteger(width) || !Number.isSafeInteger(height)) return;

  return {
    width,
    height,
    source: {
      asset: { _ref: id, _type: 'reference' },
      crop: image.crop ?? undefined,
      hotspot: image.hotspot ?? undefined,
    },
  };
}
