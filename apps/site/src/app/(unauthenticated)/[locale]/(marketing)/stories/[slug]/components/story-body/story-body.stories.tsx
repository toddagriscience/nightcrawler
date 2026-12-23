// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  FLEXIBLE_STORY_FIXTURE,
  MINIMAL_STORY_FIXTURE,
} from '../../fixtures/story-article.fixture';
import { StoryBody } from './story-body';

const meta = {
  title: 'Marketing/StoryBody',
  component: StoryBody,
  parameters: {
    layout: 'padded',
  },
  args: {
    content: MINIMAL_STORY_FIXTURE.content,
  },
  tags: ['autodocs'],
} satisfies Meta<typeof StoryBody>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Paragraph-only narrative in the reading column. */
export const Paragraphs: Story = {};

/** Quotations, headings, lists, and both photograph layouts. */
export const FlexibleNarrative: Story = {
  args: {
    content: FLEXIBLE_STORY_FIXTURE.content,
  },
};
