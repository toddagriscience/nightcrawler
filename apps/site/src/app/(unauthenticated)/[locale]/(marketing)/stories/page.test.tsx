// Copyright © Todd Agriscience, Inc. All rights reserved.

import { renderWithNextIntl, screen } from '@/test/test-utils';
import '@testing-library/jest-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SanityStoryFetchError } from '@/lib/sanity/stories';
import enStories from '@/messages/stories/en.json';
import esStories from '@/messages/stories/es.json';

import { STORY_CARD_FIXTURES } from './fixtures/story-card.fixture';
import StoriesPage, { generateMetadata } from './page';

vi.mock('@/lib/sanity/utils', () => ({
  urlFor: vi.fn(() => ({
    width: vi.fn().mockReturnThis(),
    height: vi.fn().mockReturnThis(),
    url: vi.fn(() => 'https://cdn.sanity.io/images/story-thumb.jpg'),
  })),
}));

const { getStoriesMock } = vi.hoisted(() => ({
  getStoriesMock: vi.fn(),
}));

vi.mock('@/lib/sanity/stories', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/sanity/stories')>();
  return {
    ...actual,
    getStories: getStoriesMock,
  };
});

function renderPage() {
  return StoriesPage({
    params: Promise.resolve({ locale: 'en' }),
  });
}

describe('Stories Page', () => {
  beforeEach(() => {
    getStoriesMock.mockReset();
  });

  it('renders the heading, introduction, and story cards', async () => {
    getStoriesMock.mockResolvedValueOnce(STORY_CARD_FIXTURES);
    renderWithNextIntl(await renderPage());

    expect(
      screen.getByRole('heading', { level: 1, name: 'Stories' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'We seek to work with farms that align with our distinctive knowledge toolkit and professional values.'
      )
    ).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(7);
    expect(
      screen.getByRole('link', { name: /Leadership is productive/ })
    ).toHaveAttribute('href', '/stories/leadership-is-productive');
  });

  it('renders the empty state when Sanity returns no stories', async () => {
    getStoriesMock.mockResolvedValueOnce([]);
    renderWithNextIntl(await renderPage());

    expect(screen.getByText('No stories yet.')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('renders the error state when the Sanity request fails', async () => {
    getStoriesMock.mockRejectedValueOnce(
      new SanityStoryFetchError('Sanity getStories failed')
    );
    renderWithNextIntl(await renderPage());

    expect(screen.getByRole('alert')).toHaveTextContent(
      'We couldn’t load stories. Please try again later.'
    );
    expect(screen.queryByText('No stories yet.')).not.toBeInTheDocument();
  });
});

describe('Stories listing metadata', () => {
  it('uses an unprefixed English canonical URL and locale alternates', async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ locale: 'en' }),
    });

    expect(metadata.alternates).toEqual({
      canonical: 'https://toddagriscience.com/stories',
      languages: {
        en: 'https://toddagriscience.com/stories',
        es: 'https://toddagriscience.com/es/stories',
        'x-default': 'https://toddagriscience.com/stories',
      },
    });
    expect(metadata.openGraph?.url).toBe('https://toddagriscience.com/stories');
    expect(metadata.description).toBe(enStories.stories.metadata.description);
  });

  it('prefixes the Spanish canonical URL', async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ locale: 'es' }),
    });

    expect(metadata.alternates?.canonical).toBe(
      'https://toddagriscience.com/es/stories'
    );
    expect(metadata.openGraph?.url).toBe(
      'https://toddagriscience.com/es/stories'
    );
  });

  it('describes farmer interviews in English and Spanish listing metadata', () => {
    expect(enStories.stories.metadata.description).toBe(
      'Meet the farmers who work with Todd Agriscience and hear about their farms in their own words.'
    );
    expect(esStories.stories.metadata.description).toBe(
      'Conoce a los agricultores que trabajan con Todd Agriscience y escucha las historias de sus granjas en sus propias palabras.'
    );
  });
});
