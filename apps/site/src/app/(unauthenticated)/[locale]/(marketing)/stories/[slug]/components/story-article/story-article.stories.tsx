// Copyright © Todd Agriscience, Inc. All rights reserved.

import { TooltipProvider } from '@/components/ui/tooltip';
import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  COMPLETE_STORY_FIXTURE,
  FLEXIBLE_STORY_FIXTURE,
  LONG_TITLE_STORY_FIXTURE,
  MINIMAL_STORY_FIXTURE,
} from '../../fixtures/story-article.fixture';
import { StoryArticle } from './story-article';

const COPY = {
  shareLabel: 'Share',
  copiedLabel: 'Copied!',
  copyFailedLabel: 'Could not copy link.',
  authorLabel: 'Author',
};

const meta = {
  title: 'Marketing/StoryArticle',
  component: StoryArticle,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    copy: COPY,
    locale: 'en',
    story: MINIMAL_STORY_FIXTURE,
  },
  decorators: [
    (Story) => (
      <TooltipProvider>
        {/* Offset Storybook provider padding to match the article viewport. */}
        <div className="-mx-4">
          <Story />
        </div>
      </TooltipProvider>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof StoryArticle>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Title, publication date, and several narrative paragraphs. */
export const MinimalNarrative: Story = {};

/** Mockup arrangement: subtitle, opening quotation, paragraphs, wide photograph, author. */
export const CompleteEditorial: Story = {
  args: {
    story: COMPLETE_STORY_FIXTURE,
  },
};

/** Repeated quotations, both photograph layouts, and paragraphs after an image. */
export const FlexibleNarrative: Story = {
  args: {
    story: FLEXIBLE_STORY_FIXTURE,
  },
};

/** Long title and mixed body content for responsive review. */
export const LongTitle: Story = {
  args: {
    story: LONG_TITLE_STORY_FIXTURE,
  },
};
