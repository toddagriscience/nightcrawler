// Copyright © Todd Agriscience, Inc. All rights reserved.

import { TooltipProvider } from '@/components/ui/tooltip';
import { SanityStoryFetchError } from '@/lib/sanity/stories';
import { renderWithNextIntl, screen } from '@/test/test-utils';
import '@testing-library/jest-dom';
import { notFound } from 'next/navigation';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
  COMPLETE_STORY_FIXTURE,
  MINIMAL_STORY_FIXTURE,
} from './fixtures/story-article.fixture';
import StoryPage from './page';

vi.mock('@/lib/sanity/utils', () => ({
  urlFor: vi.fn(() => ({
    width: vi.fn().mockReturnThis(),
    height: vi.fn().mockReturnThis(),
    fit: vi.fn().mockReturnThis(),
    auto: vi.fn().mockReturnThis(),
    url: vi.fn(() => 'https://cdn.sanity.io/images/story-body.jpg'),
  })),
}));

const { getStoryBySlugMock, getArticleBySlugMock } = vi.hoisted(() => ({
  getStoryBySlugMock: vi.fn(),
  getArticleBySlugMock: vi.fn(),
}));

vi.mock('@/lib/sanity/stories', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/sanity/stories')>();
  return {
    ...actual,
    getStoryBySlug: getStoryBySlugMock,
  };
});

vi.mock('@/lib/sanity/articles', () => ({
  getArticleBySlug: getArticleBySlugMock,
}));

function renderPage(slug: string, locale = 'en') {
  return StoryPage({
    params: Promise.resolve({ locale, slug }),
  });
}

describe('Story Page', () => {
  beforeEach(() => {
    getStoryBySlugMock.mockReset();
    getArticleBySlugMock.mockReset();
    vi.mocked(notFound).mockClear();
  });

  it('renders the published Story for the requested slug', async () => {
    getStoryBySlugMock.mockResolvedValueOnce(COMPLETE_STORY_FIXTURE);

    renderWithNextIntl(
      <TooltipProvider>
        {await renderPage(COMPLETE_STORY_FIXTURE.slug.current)}
      </TooltipProvider>
    );

    expect(getStoryBySlugMock).toHaveBeenCalledWith(
      COMPLETE_STORY_FIXTURE.slug.current
    );
    expect(getArticleBySlugMock).not.toHaveBeenCalled();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: COMPLETE_STORY_FIXTURE.title,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(COMPLETE_STORY_FIXTURE.subtitle ?? '')
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'We needed a partner that was willing to invest resources in helping us try something new. We looked at all options, but we only trusted our farm with Todd.'
      )
    ).toBeInTheDocument();
    expect(screen.getByText('Todd Editorial')).toBeInTheDocument();
  });

  it('calls notFound when the Story is missing or unpublished', async () => {
    getStoryBySlugMock.mockResolvedValueOnce(null);

    await renderPage('missing-story');

    expect(notFound).toHaveBeenCalled();
    expect(getArticleBySlugMock).not.toHaveBeenCalled();
  });

  it('renders a localized error when the Sanity request fails', async () => {
    getStoryBySlugMock.mockRejectedValueOnce(
      new SanityStoryFetchError('Sanity getStoryBySlug failed')
    );

    renderWithNextIntl(
      <TooltipProvider>
        {await renderPage('farm-in-the-valley')}
      </TooltipProvider>
    );

    expect(notFound).not.toHaveBeenCalled();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Stories' })
    ).toBeVisible();
    expect(screen.getByRole('alert')).toHaveTextContent(
      'We couldn’t load this story. Please try again later.'
    );
  });

  it('omits optional subtitle and author when they are absent', async () => {
    getStoryBySlugMock.mockResolvedValueOnce(MINIMAL_STORY_FIXTURE);

    renderWithNextIntl(
      <TooltipProvider>
        {await renderPage(MINIMAL_STORY_FIXTURE.slug.current)}
      </TooltipProvider>
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: MINIMAL_STORY_FIXTURE.title,
      })
    ).toBeInTheDocument();
    expect(screen.queryByText('Author')).not.toBeInTheDocument();
    expect(
      screen.queryByText(COMPLETE_STORY_FIXTURE.subtitle ?? '')
    ).not.toBeInTheDocument();
  });

  it('loads a Story independently when News uses the same slug', async () => {
    getStoryBySlugMock.mockResolvedValueOnce({
      ...MINIMAL_STORY_FIXTURE,
      slug: { current: 'shared-slug' },
    });

    renderWithNextIntl(
      <TooltipProvider>{await renderPage('shared-slug')}</TooltipProvider>
    );

    expect(getStoryBySlugMock).toHaveBeenCalledWith('shared-slug');
    expect(getArticleBySlugMock).not.toHaveBeenCalled();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: MINIMAL_STORY_FIXTURE.title,
      })
    ).toBeInTheDocument();
  });
});
