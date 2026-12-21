// Copyright © Todd Agriscience, Inc. All rights reserved.

import { renderWithNextIntl, screen } from '@/test/test-utils';
import '@testing-library/jest-dom';
import { describe, expect, it, vi } from 'vitest';

import { STORY_CARD_FIXTURES } from '../../fixtures/story-card.fixture';
import { StoriesListing } from './stories-listing';

vi.mock('@/lib/sanity/utils', () => ({
  urlFor: vi.fn(() => ({
    width: vi.fn().mockReturnThis(),
    height: vi.fn().mockReturnThis(),
    url: vi.fn(() => 'https://cdn.sanity.io/images/story-thumb.jpg'),
  })),
}));

const COPY = {
  title: 'Stories',
  introduction:
    'We seek to work with farms that align with our distinctive knowledge toolkit and professional values.',
  emptyMessage: 'No stories yet.',
  errorMessage: 'We couldn’t load stories. Please try again later.',
};

describe('StoriesListing', () => {
  it('aligns the split heading with the Research listing', () => {
    const { container } = renderWithNextIntl(
      <StoriesListing {...COPY} locale="en" stories={STORY_CARD_FIXTURES} />
    );

    expect(container.querySelector('div')).toHaveClass(
      'max-w-[1440px]',
      'px-6',
      'sm:px-12',
      'lg:px-20',
      'pt-16'
    );
    expect(screen.getByRole('main')).toHaveClass('pb-24');
    expect(container.querySelector('div')).not.toContainElement(
      screen.getByRole('list')
    );
    const title = screen.getByRole('heading', { level: 1, name: 'Stories' });
    expect(title.closest('header')).toHaveClass(
      'grid',
      'lg:grid-cols-5',
      'lg:-mx-20'
    );
    expect(title).toHaveClass('lg:ml-20');
    expect(title).toHaveClass('text-[40px]', 'sm:text-[48px]', 'lg:col-span-2');
    expect(screen.getByText(COPY.introduction)).toHaveClass(
      'text-left',
      'lg:col-span-3'
    );
    expect(screen.getByText(COPY.introduction)).not.toHaveClass(
      'lg:text-right'
    );
  });

  it('renders an empty state when there are no stories', () => {
    renderWithNextIntl(<StoriesListing {...COPY} locale="en" stories={[]} />);

    expect(screen.getByText('No stories yet.')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('renders one card without filters or pagination', () => {
    renderWithNextIntl(
      <StoriesListing
        {...COPY}
        locale="en"
        stories={STORY_CARD_FIXTURES.slice(0, 1)}
      />
    );

    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.queryByText('Filter')).not.toBeInTheDocument();
    expect(screen.queryByText('View more')).not.toBeInTheDocument();
    expect(screen.queryByText('Company')).not.toBeInTheDocument();
  });

  it('renders six cards in the continuous grid', () => {
    renderWithNextIntl(
      <StoriesListing
        {...COPY}
        locale="en"
        stories={STORY_CARD_FIXTURES.slice(0, 6)}
      />
    );

    expect(screen.getAllByRole('listitem')).toHaveLength(6);
  });

  it('renders seven cards so the last card can start a new row', () => {
    renderWithNextIntl(
      <StoriesListing {...COPY} locale="en" stories={STORY_CARD_FIXTURES} />
    );

    expect(screen.getAllByRole('listitem')).toHaveLength(7);
    expect(
      screen.getByRole('link', {
        name: /The seventh story starts the next row/,
      })
    ).toHaveAttribute('href', '/stories/seventh-story');
  });

  it('shows identical publication dates on same-day stories', () => {
    renderWithNextIntl(
      <StoriesListing
        {...COPY}
        locale="en"
        stories={STORY_CARD_FIXTURES.slice(0, 2)}
      />
    );

    expect(screen.getAllByText('Apr 21, 2026')).toHaveLength(2);
  });

  it('shows the localized error message instead of the empty state', () => {
    renderWithNextIntl(
      <StoriesListing {...COPY} locale="en" status="error" stories={[]} />
    );

    expect(screen.getByRole('alert')).toHaveTextContent(COPY.errorMessage);
    expect(screen.queryByText('No stories yet.')).not.toBeInTheDocument();
  });
});
