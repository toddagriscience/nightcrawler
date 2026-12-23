// Copyright © Todd Agriscience, Inc. All rights reserved.

import { describe, expect, it, vi } from 'vitest';
import { contentCardImageUrl, safeImageUrl } from './safe-image-url';

vi.mock('@/lib/sanity/utils', async () => {
  const { createImageUrlBuilder } = await import('@sanity/image-url');
  const builder = createImageUrlBuilder({ projectId: 'demo', dataset: 'test' });
  return { urlFor: builder.image.bind(builder) };
});

describe('safeImageUrl', () => {
  const source = {
    asset: { _ref: 'image-abc123-1800x1200-jpg', _type: 'reference' as const },
  };

  it('applies the supplied transform without forcing a card crop', () => {
    expect(safeImageUrl(source, (image) => image.width(1200))).toContain(
      'w=1200'
    );
  });

  it('returns undefined for absent and malformed references', () => {
    expect(contentCardImageUrl()).toBeUndefined();
    expect(
      contentCardImageUrl({ asset: { _ref: 'bad', _type: 'reference' } })
    ).toBeUndefined();
  });

  it('uses the editorial hotspot for a 900px square', () => {
    const url = contentCardImageUrl({
      ...source,
      crop: { top: 0, bottom: 0, left: 0, right: 0 },
      hotspot: { x: 0.9, y: 0.5, width: 0.1, height: 0.1 },
    });
    const params = new URL(url ?? '').searchParams;
    expect(params.get('w')).toBe('900');
    expect(params.get('h')).toBe('900');
    expect(params.get('rect')).toBe('600,0,1200,1200');
  });
});
