// Copyright © Todd Agriscience, Inc. All rights reserved.

import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, expect, it } from 'vitest';

import { StoryPullQuote } from './story-pull-quote';

const PORTABLE_TEXT_PROPS = {
  index: 0,
  isInline: false,
  renderNode: () => null,
};

describe('StoryPullQuote', () => {
  it('renders a semantic quotation and attribution', () => {
    render(
      <StoryPullQuote
        {...PORTABLE_TEXT_PROPS}
        value={{
          _type: 'pullQuote',
          quote: 'We only trusted our farm with Todd.',
          attribution: 'Lauren Valentine, Owner, Forest Edge Farm',
        }}
      />
    );

    expect(screen.getByRole('blockquote')).toHaveTextContent(
      'We only trusted our farm with Todd.'
    );
    expect(
      screen.getByText('Lauren Valentine, Owner, Forest Edge Farm')
    ).toHaveClass('text-[#666666]');
  });

  it('renders nothing when the quote is blank', () => {
    const { container } = render(
      <StoryPullQuote
        {...PORTABLE_TEXT_PROPS}
        value={{
          _type: 'pullQuote',
          quote: '   ',
          attribution: 'Lauren Valentine',
        }}
      />
    );

    expect(container).toBeEmptyDOMElement();
  });
});
