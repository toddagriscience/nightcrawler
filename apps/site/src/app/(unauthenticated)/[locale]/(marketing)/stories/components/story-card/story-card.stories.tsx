// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { Meta, StoryObj } from '@storybook/react-vite';

import { STORY_CARD_FIXTURES } from '../../fixtures/story-card.fixture';
import { StoryCard } from './story-card';

const meta = {
  title: 'Marketing/StoryCard',
  component: StoryCard,
  parameters: {
    layout: 'padded',
  },
  args: {
    story: STORY_CARD_FIXTURES[0],
    locale: 'en',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof StoryCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default listing card with a square thumbnail, title, and date. */
export const Default: Story = {};

/** Long titles wrap under the square thumbnail. */
export const LongTitle: Story = {
  args: {
    story: STORY_CARD_FIXTURES[2],
  },
};

/** Missing thumbnail keeps the square placeholder. */
export const MissingThumbnail: Story = {
  args: {
    story: STORY_CARD_FIXTURES[6],
  },
};
