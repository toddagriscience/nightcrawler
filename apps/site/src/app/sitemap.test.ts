// Copyright © Todd Agriscience, Inc. All rights reserved.

// @vitest-environment node

import { beforeEach, describe, expect, it, vi } from 'vitest';

import sitemap, { generateSitemaps } from './sitemap';

vi.mock('next/cache', () => ({
  cacheLife: vi.fn(),
}));

const {
  getMainSitemapArticlesMock,
  getCareersSitemapArticlesMock,
  getSitemapStoriesMock,
} = vi.hoisted(() => ({
  getMainSitemapArticlesMock: vi.fn(),
  getCareersSitemapArticlesMock: vi.fn(),
  getSitemapStoriesMock: vi.fn(),
}));

vi.mock('@/lib/sanity/articles', () => ({
  getMainSitemapArticles: getMainSitemapArticlesMock,
  getCareersSitemapArticles: getCareersSitemapArticlesMock,
}));

vi.mock('@/lib/sanity/stories', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/sanity/stories')>()),
  getSitemapStories: getSitemapStoriesMock,
}));

describe('sitemap', () => {
  beforeEach(() => {
    getMainSitemapArticlesMock.mockReset();
    getCareersSitemapArticlesMock.mockReset();
    getSitemapStoriesMock.mockReset();
    getMainSitemapArticlesMock.mockResolvedValue([]);
    getCareersSitemapArticlesMock.mockResolvedValue([]);
    getSitemapStoriesMock.mockResolvedValue([]);
  });

  it('keeps the main and careers sitemap slices', async () => {
    await expect(generateSitemaps()).resolves.toEqual([
      { id: 'main' },
      { id: 'careers' },
    ]);
  });

  it('includes the Stories listing and published Story URLs on the main slice', async () => {
    getSitemapStoriesMock.mockResolvedValueOnce([
      { _id: 'invalid', slug: { current: '../invalid' } },
      {
        _id: 'story-1',
        _updatedAt: '2026-03-24T12:00:00.000Z',
        slug: { current: 'lauren-valentine-forest-edge' },
      },
    ]);

    const entries = await sitemap({ id: Promise.resolve('main') });
    const urls = entries.map((entry) => entry.url);

    expect(urls).toContain('http://localhost:3000/stories');
    expect(urls.some((url) => url.includes('../invalid'))).toBe(false);
    expect(urls).toContain('http://localhost:3000/es/stories');
    expect(urls).toContain(
      'http://localhost:3000/stories/lauren-valentine-forest-edge'
    );
    expect(urls).toContain(
      'http://localhost:3000/es/stories/lauren-valentine-forest-edge'
    );
    expect(getCareersSitemapArticlesMock).not.toHaveBeenCalled();
  });

  it('does not add Story URLs to the careers slice', async () => {
    getCareersSitemapArticlesMock.mockResolvedValueOnce([
      {
        slug: { current: 'field-technician' },
        _updatedAt: '2026-01-01T00:00:00.000Z',
      },
    ]);

    const entries = await sitemap({ id: Promise.resolve('careers') });
    const urls = entries.map((entry) => entry.url);

    expect(urls).toContain('http://localhost:3000/careers/field-technician');
    expect(urls.some((url) => url.includes('/stories'))).toBe(false);
    expect(getSitemapStoriesMock).not.toHaveBeenCalled();
  });
});
