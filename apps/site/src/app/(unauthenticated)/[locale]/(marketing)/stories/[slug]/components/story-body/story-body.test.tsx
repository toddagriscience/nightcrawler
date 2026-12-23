// Copyright © Todd Agriscience, Inc. All rights reserved.

import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, expect, it, vi } from 'vitest';

import { FLEXIBLE_STORY_FIXTURE } from '../../fixtures/story-article.fixture';
import { StoryBody } from './story-body';

vi.mock('@/lib/sanity/utils', () => ({
  urlFor: vi.fn(() => ({
    width: vi.fn().mockReturnThis(),
    height: vi.fn().mockReturnThis(),
    fit: vi.fn().mockReturnThis(),
    auto: vi.fn().mockReturnThis(),
    url: vi.fn(() => 'https://cdn.sanity.io/images/story-body.jpg'),
  })),
}));

describe('StoryBody', () => {
  it('keeps native blockquotes in the reading column without a figure', () => {
    render(
      <StoryBody
        content={[
          {
            _key: 'quote',
            _type: 'block',
            style: 'blockquote',
            markDefs: [],
            children: [
              { _key: 'text', _type: 'span', text: 'Field notes', marks: [] },
            ],
          },
        ]}
      />
    );
    const quote = screen.getByRole('blockquote');
    expect(quote).toHaveTextContent('Field notes');
    expect(quote).toHaveClass('max-w-[685px]');
    expect(quote.closest('figure')).toBeNull();
  });

  it('preserves narrative, quotation, and photograph order', () => {
    const { container } = render(
      <StoryBody content={FLEXIBLE_STORY_FIXTURE.content} />
    );
    const text = container.textContent ?? '';

    expect(
      text.indexOf('The first frost arrived two weeks early')
    ).toBeLessThan(text.indexOf('You do not wait for a perfect morning'));
    expect(text.indexOf('You do not wait for a perfect morning')).toBeLessThan(
      text.indexOf('What they wrote down before sunrise')
    );
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'What they wrote down before sunrise',
      })
    ).toBeInTheDocument();
    expect(screen.getAllByRole('blockquote')[0]).toHaveTextContent(
      'You do not wait for a perfect morning.'
    );
    expect(
      screen.getByRole('img', {
        name: 'Irrigation lines running between vegetable rows at dawn',
      })
    ).toBeInTheDocument();
  });

  it('renders nothing when the body is empty', () => {
    const { container } = render(<StoryBody content={[]} />);

    expect(container).toBeEmptyDOMElement();
  });
});
