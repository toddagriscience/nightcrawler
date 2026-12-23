// Copyright © Todd Agriscience, Inc. All rights reserved.

import { TooltipProvider } from '@/components/ui/tooltip';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { StoryHeader } from './story-header';

const meta = {
  title: 'Marketing/StoryHeader',
  component: StoryHeader,
  parameters: {
    layout: 'padded',
  },
  args: {
    copiedLabel: 'Copied!',
    copyFailedLabel: 'Could not copy link.',
    dateTime: '2026-01-30T12:00:00.000Z',
    formattedDate: 'January 30, 2026',
    shareLabel: 'Share',
    subtitle: 'A season of water, timing, and decisions made before dawn.',
    title: 'What the late frost taught the night crew',
  },
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof StoryHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Date, title, subtitle, divider, and share control. */
export const Default: Story = {};

/** Minimal header with title and share only. */
export const TitleOnly: Story = {
  args: {
    dateTime: undefined,
    formattedDate: undefined,
    subtitle: undefined,
  },
};

/** Long titles wrap inside the header column. */
export const LongTitle: Story = {
  args: {
    title:
      'How one family farm kept harvest records, soil notes, and irrigation decisions in the same season without losing the story of the people doing the work',
  },
};
