// Copyright © Todd Agriscience, Inc. All rights reserved.

import { TooltipProvider } from '@/components/ui/tooltip';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import type { ComponentProps } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { StoryHeader } from './story-header';

vi.mock('@/lib/hooks/use-current-url', () => ({
  default: () => 'https://toddagriscience.com/stories/late-frost-night-crew',
}));

function renderHeader(props: Partial<ComponentProps<typeof StoryHeader>> = {}) {
  return render(
    <TooltipProvider>
      <StoryHeader
        copiedLabel="Copied!"
        copyFailedLabel="Could not copy link."
        shareLabel="Share"
        title="What the late frost taught the night crew"
        {...props}
      />
    </TooltipProvider>
  );
}

describe('StoryHeader', () => {
  it('renders the title as the page heading with date, subtitle, and share', () => {
    renderHeader({
      dateTime: '2026-01-30T12:00:00.000Z',
      formattedDate: 'January 30, 2026',
      subtitle: 'A season of water, timing, and decisions made before dawn.',
    });

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'What the late frost taught the night crew',
      })
    ).toBeInTheDocument();
    expect(screen.getByText('January 30, 2026')).toBeInTheDocument();
    expect(
      screen.getByText(
        'A season of water, timing, and decisions made before dawn.'
      )
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Share' })).toBeInTheDocument();
  });

  it('omits the subtitle when it is blank', () => {
    renderHeader({ subtitle: '   ' });

    expect(
      screen.queryByText(
        'A season of water, timing, and decisions made before dawn.'
      )
    ).not.toBeInTheDocument();
  });
});
