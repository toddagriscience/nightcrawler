// Copyright © Todd Agriscience, Inc. All rights reserved.

import { client, defaultSanityFetchOptions } from '@/lib/sanity/client';
import {
  getSitemapStories,
  getStories,
  getStoryBySlug,
  SanityStoryFetchError,
} from '@/lib/sanity/stories';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/sanity/client', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/sanity/client')>();
  return { ...actual, client: { fetch: vi.fn() } };
});

const fetchMock = vi.mocked(client.fetch);

const CARD = {
  _id: 'story-1',
  title: 'A farm in the valley',
  slug: { current: 'farm-in-the-valley' },
  date: '2026-04-21',
};

/** Resolves the mocked Sanity client with a query payload. */
function resolveFetch(value: unknown) {
  fetchMock.mockResolvedValueOnce(value as never);
}

describe('getStories', () => {
  beforeEach(() => {
    fetchMock.mockReset();
  });

  it('queries only story documents with a usable slug, newest first', async () => {
    resolveFetch([CARD]);

    await getStories();

    const [query, params, options] = fetchMock.mock.calls[0];
    expect(query).toContain('_type == $type');
    expect(query).toContain('defined(slug.current)');
    expect(query).toContain('order(date desc, _id desc)');
    expect(query).not.toContain('_type == "news"');
    expect(query).not.toContain('contentType');
    expect(params).toEqual({ type: 'story' });
    expect(options).toBe(defaultSanityFetchOptions);
  });

  it('projects only listing card fields', async () => {
    resolveFetch([CARD]);

    await getStories();

    const query = String(fetchMock.mock.calls[0][0]);
    expect(query).toContain('thumbnail');
    expect(query).toContain('crop');
    expect(query).toContain('hotspot');
    expect(query).not.toContain('content[]');
    expect(query).not.toContain('author');
  });

  it('returns an empty list when Sanity has no published stories', async () => {
    resolveFetch([]);

    await expect(getStories()).resolves.toEqual([]);
  });

  it('drops rows without a usable slug', async () => {
    resolveFetch([
      CARD,
      ...['   ', '.', '..', 'a/b', 'a\\b', 'a%2Fb', 'a b', 'a?', 'a#'].map(
        (current) => ({ ...CARD, slug: { current } })
      ),
    ]);

    await expect(getStories()).resolves.toEqual([CARD]);
  });

  it('throws when the Sanity request fails', async () => {
    fetchMock.mockRejectedValueOnce(new Error('Sanity is down'));

    await expect(getStories()).rejects.toBeInstanceOf(SanityStoryFetchError);
  });

  it('throws when Sanity returns a non-array', async () => {
    resolveFetch(null);

    await expect(getStories()).rejects.toBeInstanceOf(SanityStoryFetchError);
  });
});

describe('getStoryBySlug', () => {
  it('rejects invalid routes and accepts international slugs', async () => {
    const slug = 'café-日本';
    const story = { ...CARD, slug: { current: slug } };
    resolveFetch(story);
    expect(await getStoryBySlug('../bad')).toBeNull();
    expect(await getStoryBySlug(slug)).toEqual(story);
  });

  beforeEach(() => {
    fetchMock.mockReset();
  });

  it('parameterizes the detail query by slug and story type', async () => {
    resolveFetch({
      ...CARD,
      content: [],
    });

    await getStoryBySlug('farm-in-the-valley');

    const [query, params, options] = fetchMock.mock.calls[0];
    expect(query).toContain('slug.current == $slug');
    expect(query).toContain('_type == $type');
    expect(params).toEqual({ type: 'story', slug: 'farm-in-the-valley' });
    expect(options).toBe(defaultSanityFetchOptions);
  });

  it('preserves ordered Portable Text members and image fields', async () => {
    resolveFetch({ ...CARD, content: [] });

    await getStoryBySlug('farm-in-the-valley');

    const query = String(fetchMock.mock.calls[0][0]);
    expect(query).toContain('content[]');
    expect(query).toContain('...');
    expect(query).toContain('_type == "image"');
    expect(query).toContain('layout');
    expect(query).toContain('_type == "pullQuote"');
    expect(query).toContain('attribution');
    expect(query).toContain('crop');
    expect(query).toContain('hotspot');
    expect(query).toContain('asset');
  });

  it('returns null when the story is missing or unpublished', async () => {
    resolveFetch(null);

    await expect(getStoryBySlug('missing')).resolves.toBeNull();
  });

  it('throws when the Sanity request fails', async () => {
    fetchMock.mockRejectedValueOnce(new Error('Sanity is down'));

    await expect(getStoryBySlug('farm-in-the-valley')).rejects.toBeInstanceOf(
      SanityStoryFetchError
    );
  });
});

describe('getSitemapStories', () => {
  beforeEach(() => {
    fetchMock.mockReset();
  });

  it('queries published story slugs only', async () => {
    resolveFetch([{ _id: 'story-1', slug: { current: 'farm-in-the-valley' } }]);

    await getSitemapStories();

    const [query, params] = fetchMock.mock.calls[0];
    expect(query).toContain('_type == $type');
    expect(query).toContain('slug');
    expect(query).not.toContain('content[]');
    expect(params).toEqual({ type: 'story' });
  });

  it('throws when the Sanity request fails', async () => {
    fetchMock.mockRejectedValueOnce(new Error('Sanity is down'));

    await expect(getSitemapStories()).rejects.toBeInstanceOf(
      SanityStoryFetchError
    );
  });
});
