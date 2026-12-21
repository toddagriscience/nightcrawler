// Copyright © Todd Agriscience, Inc. All rights reserved.

import { SanityStoryFetchError } from '@/lib/sanity/stories';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
  COMPLETE_STORY_FIXTURE,
  MINIMAL_STORY_FIXTURE,
} from './fixtures/story-article.fixture';
import { generateMetadata } from './layout';

const { urlForMock } = vi.hoisted(() => ({
  urlForMock: vi.fn(() => ({
    width: vi.fn().mockReturnThis(),
    height: vi.fn().mockReturnThis(),
    url: vi.fn(() => 'https://cdn.sanity.io/images/story-og.jpg'),
  })),
}));

vi.mock('@/lib/sanity/utils', () => ({
  urlFor: urlForMock,
}));

const { getStoryBySlugMock } = vi.hoisted(() => ({
  getStoryBySlugMock: vi.fn(),
}));

vi.mock('@/lib/sanity/stories', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/sanity/stories')>();
  return {
    ...actual,
    getStoryBySlug: getStoryBySlugMock,
  };
});

describe('Story metadata', () => {
  beforeEach(() => {
    getStoryBySlugMock.mockReset();
  });

  it('uses the Story title, subtitle, canonical URL, locale alternates, and thumbnail', async () => {
    getStoryBySlugMock.mockResolvedValueOnce(COMPLETE_STORY_FIXTURE);

    const metadata = await generateMetadata({
      params: Promise.resolve({
        locale: 'en',
        slug: COMPLETE_STORY_FIXTURE.slug.current,
      }),
    });

    expect(metadata.title).toBe(COMPLETE_STORY_FIXTURE.title);
    expect(metadata.description).toBe(COMPLETE_STORY_FIXTURE.subtitle);
    expect(metadata.alternates).toEqual({
      canonical: `https://toddagriscience.com/stories/${COMPLETE_STORY_FIXTURE.slug.current}`,
      languages: {
        en: `https://toddagriscience.com/stories/${COMPLETE_STORY_FIXTURE.slug.current}`,
        es: `https://toddagriscience.com/es/stories/${COMPLETE_STORY_FIXTURE.slug.current}`,
        'x-default': `https://toddagriscience.com/stories/${COMPLETE_STORY_FIXTURE.slug.current}`,
      },
    });
    expect(metadata.openGraph?.images).toEqual([
      {
        url: 'https://cdn.sanity.io/images/story-og.jpg',
        width: 1200,
        height: 630,
        alt: COMPLETE_STORY_FIXTURE.title,
      },
    ]);
  });

  it('uses the Spanish canonical path on Spanish routes', async () => {
    getStoryBySlugMock.mockResolvedValueOnce(COMPLETE_STORY_FIXTURE);

    const metadata = await generateMetadata({
      params: Promise.resolve({
        locale: 'es',
        slug: COMPLETE_STORY_FIXTURE.slug.current,
      }),
    });

    expect(metadata.alternates?.canonical).toBe(
      `https://toddagriscience.com/es/stories/${COMPLETE_STORY_FIXTURE.slug.current}`
    );
  });

  it('falls back to the first paragraph when a Story has no subtitle', async () => {
    getStoryBySlugMock.mockResolvedValueOnce(MINIMAL_STORY_FIXTURE);

    const metadata = await generateMetadata({
      params: Promise.resolve({
        locale: 'en',
        slug: MINIMAL_STORY_FIXTURE.slug.current,
      }),
    });

    expect(metadata.description).toBe(
      'Elena Ruiz walks the same irrigation rows her father planted, checking moisture by hand before the afternoon wind picks up.'
    );
  });

  it('returns empty metadata when the Story is missing', async () => {
    getStoryBySlugMock.mockResolvedValueOnce(null);

    await expect(
      generateMetadata({
        params: Promise.resolve({ locale: 'en', slug: 'missing-story' }),
      })
    ).resolves.toEqual({});
  });

  it('returns empty metadata when the Sanity request fails', async () => {
    getStoryBySlugMock.mockRejectedValueOnce(
      new SanityStoryFetchError('Sanity getStoryBySlug failed')
    );

    await expect(
      generateMetadata({
        params: Promise.resolve({ locale: 'en', slug: 'farm-in-the-valley' }),
      })
    ).resolves.toEqual({});
  });

  it.each([null, undefined, { _ref: 'not-a-sanity-id' }])(
    'keeps title, description, canonical URL, and locale alternates when the thumbnail ref is malformed',
    async (asset) => {
      getStoryBySlugMock.mockResolvedValueOnce({
        ...COMPLETE_STORY_FIXTURE,
        thumbnail: {
          alt: 'Broken thumbnail',
          asset,
        },
      });

      const metadata = await generateMetadata({
        params: Promise.resolve({
          locale: 'en',
          slug: COMPLETE_STORY_FIXTURE.slug.current,
        }),
      });

      expect(metadata.title).toBe(COMPLETE_STORY_FIXTURE.title);
      expect(metadata.description).toBe(COMPLETE_STORY_FIXTURE.subtitle);
      expect(metadata.alternates).toEqual({
        canonical: `https://toddagriscience.com/stories/${COMPLETE_STORY_FIXTURE.slug.current}`,
        languages: {
          en: `https://toddagriscience.com/stories/${COMPLETE_STORY_FIXTURE.slug.current}`,
          es: `https://toddagriscience.com/es/stories/${COMPLETE_STORY_FIXTURE.slug.current}`,
          'x-default': `https://toddagriscience.com/stories/${COMPLETE_STORY_FIXTURE.slug.current}`,
        },
      });
      expect(metadata.openGraph?.images).toEqual([
        {
          url: 'https://toddagriscience.com/opengraph-image.png',
          width: 1200,
          height: 630,
          alt: 'Todd',
        },
      ]);
    }
  );
});
