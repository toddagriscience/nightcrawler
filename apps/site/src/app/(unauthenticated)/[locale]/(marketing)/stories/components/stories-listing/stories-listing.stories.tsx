// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { Meta, StoryObj } from '@storybook/react-vite';

import { STORY_CARD_FIXTURES } from '../../fixtures/story-card.fixture';
import { StoriesListing } from './stories-listing';

const COPY = {
  title: 'Stories',
  introduction:
    'We seek to work with farms that align with our distinctive knowledge toolkit and professional values.',
  emptyMessage: 'No stories yet.',
  errorMessage: 'We couldn’t load stories. Please try again later.',
  locale: 'en',
};

const meta = {
  title: 'Marketing/StoriesListing',
  component: StoriesListing,
  // Offset the Storybook provider's horizontal padding for viewport measurements.
  decorators: [
    (Story) => (
      <div className="-mx-4">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    ...COPY,
    stories: STORY_CARD_FIXTURES,
    status: 'ready',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof StoriesListing>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Seven stories: 3 + 3 + 1 on desktop, including heading and introduction. */
export const SevenStories: Story = {};

/** Empty CMS result. */
export const Empty: Story = {
  args: {
    stories: [],
  },
};

/** A single published story. */
export const OneStory: Story = {
  args: {
    stories: STORY_CARD_FIXTURES.slice(0, 1),
  },
};

/** Two full desktop rows. */
export const SixStories: Story = {
  args: {
    stories: STORY_CARD_FIXTURES.slice(0, 6),
  },
};

/** Long and short titles in the same grid. */
export const MixedTitleLengths: Story = {
  args: {
    stories: [
      STORY_CARD_FIXTURES[1],
      STORY_CARD_FIXTURES[2],
      STORY_CARD_FIXTURES[0],
    ],
  },
};

/** Two stories published on the same date. */
export const IdenticalDates: Story = {
  args: {
    stories: STORY_CARD_FIXTURES.slice(0, 2),
  },
};

/** A historical card missing its thumbnail. */
export const MissingThumbnail: Story = {
  args: {
    stories: [STORY_CARD_FIXTURES[6]],
  },
};

/** Fetch failure is distinct from an empty listing. */
export const FetchError: Story = {
  args: {
    stories: [],
    status: 'error',
  },
};
