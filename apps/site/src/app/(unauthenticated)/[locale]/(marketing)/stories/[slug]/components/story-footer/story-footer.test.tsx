// Copyright © Todd Agriscience, Inc. All rights reserved.

import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, expect, it } from 'vitest';

import { StoryFooter } from './story-footer';

describe('StoryFooter', () => {
  it('renders the localized author credit when present', () => {
    render(<StoryFooter author="Todd Editorial" authorLabel="Author" />);

    expect(screen.getByText('Author')).toHaveClass('text-[#666666]');
    expect(screen.getByText('Todd Editorial')).toBeInTheDocument();
  });

  it('renders nothing when the author is absent', () => {
    const { container } = render(
      <StoryFooter author="  " authorLabel="Author" />
    );

    expect(container).toBeEmptyDOMElement();
  });
});
