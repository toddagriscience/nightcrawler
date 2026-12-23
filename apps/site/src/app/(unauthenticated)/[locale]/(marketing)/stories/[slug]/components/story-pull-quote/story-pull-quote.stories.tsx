// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { Meta, StoryObj } from '@storybook/react-vite';

import { STORY_PULL_QUOTE_FIXTURE } from '../../fixtures/story-article.fixture';
import { StoryPullQuote } from './story-pull-quote';

const meta = {
  title: 'Marketing/StoryPullQuote',
  component: StoryPullQuote,
  parameters: {
    layout: 'padded',
  },
  args: {
    index: 0,
    isInline: false,
    renderNode: () => null,
    value: STORY_PULL_QUOTE_FIXTURE,
  },
  tags: ['autodocs'],
} satisfies Meta<typeof StoryPullQuote>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Centered quotation with speaker attribution. */
export const Default: Story = {};

/** Quotation without attribution. */
export const WithoutAttribution: Story = {
  args: {
    value: {
      ...STORY_PULL_QUOTE_FIXTURE,
      attribution: undefined,
    },
  },
};
