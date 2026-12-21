// Copyright © Todd Agriscience, Inc. All rights reserved.

import { renderWithNextIntl, screen } from '@/test/test-utils';
import '@testing-library/jest-dom';
import { describe, expect, it, vi } from 'vitest';

import { STORY_CARD_FIXTURES } from '../../fixtures/story-card.fixture';
import { StoryCard } from './story-card';

const { urlForMock } = vi.hoisted(() => ({
  urlForMock: vi.fn(() => ({
    width: vi.fn().mockReturnThis(),
    height: vi.fn().mockReturnThis(),
    url: vi.fn(() => 'https://cdn.sanity.io/images/story-thumb.jpg'),
  })),
}));

vi.mock('@/lib/sanity/utils', () => ({
  urlFor: urlForMock,
}));

describe('StoryCard', () => {
  it('links the whole card to the story and shows title and date only', () => {
    renderWithNextIntl(
      <StoryCard locale="en" story={STORY_CARD_FIXTURES[0]} />
    );

    const link = screen.getByRole('link', {
      name: /Leadership is productive/,
    });
    expect(link).toHaveAttribute('href', '/stories/leadership-is-productive');
    expect(link).toHaveClass('focus-visible:outline');
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Leadership is productive',
      })
    ).toBeInTheDocument();
    expect(screen.queryByText('Company')).not.toBeInTheDocument();
    expect(screen.queryByText('Leadership')).not.toBeInTheDocument();
  });

  it('requests a square Sanity crop for the thumbnail', () => {
    renderWithNextIntl(
      <StoryCard locale="en" story={STORY_CARD_FIXTURES[0]} />
    );

    expect(
      screen.getByRole('img', { name: 'Farmer standing in a crop field' })
    ).toHaveAttribute('src', expect.stringContaining('story-thumb.jpg'));
    const builder = urlForMock.mock.results.at(-1)?.value;
    expect(builder.width).toHaveBeenCalledWith(900);
    expect(builder.height).toHaveBeenCalledWith(900);
  });

  it.each([null, undefined, { _ref: 'not-a-sanity-id' }])(
    'falls back to the placeholder when the thumbnail ref is malformed',
    (asset) => {
      renderWithNextIntl(
        <StoryCard
          locale="en"
          story={{
            ...STORY_CARD_FIXTURES[0],
            thumbnail: {
              alt: 'Broken thumbnail',
              asset,
            },
          }}
        />
      );

      expect(screen.getByRole('presentation')).toHaveAttribute(
        'src',
        expect.stringContaining('article-placeholder.webp')
      );
    }
  );

  it('reserves square space with the placeholder when the thumbnail is missing', () => {
    renderWithNextIntl(
      <StoryCard locale="en" story={STORY_CARD_FIXTURES[6]} />
    );

    expect(screen.getByRole('presentation')).toHaveAttribute(
      'src',
      expect.stringContaining('article-placeholder.webp')
    );
  });

  it('wraps a long title without dropping the publication date', () => {
    renderWithNextIntl(
      <StoryCard locale="en" story={STORY_CARD_FIXTURES[2]} />
    );

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: STORY_CARD_FIXTURES[2].title,
      })
    ).toBeInTheDocument();
    expect(screen.getByText('Mar 18, 2026')).toHaveAttribute(
      'datetime',
      STORY_CARD_FIXTURES[2].date
    );
  });
});
