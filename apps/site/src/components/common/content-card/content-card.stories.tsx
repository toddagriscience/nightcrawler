// Copyright © Todd Agriscience, Inc. All rights reserved.

import { formatContentCardDate } from '@/lib/sanity/article-display-dates';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ContentCard } from './content-card';
import { CONTENT_CARD_FIXTURES as cards } from './fixtures/content-card.fixture';

const meta = {
  title: 'Common/ContentCard',
  component: ContentCard,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-[433px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ContentCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Standalone, date only, internal destination. */
export const StoryWithDate: Story = { args: cards.story };
export const NewsWithCategory: Story = { args: cards.news };
/** External link without metadata. */
export const Resource: Story = { args: cards.resource };
export const Spanish: Story = {
  args: {
    ...cards.news,
    category: 'Empresa',
    title: 'El liderazgo es productivo',
    date: {
      dateTime: cards.news.date.dateTime,
      formattedDate: formatContentCardDate(cards.news.date.dateTime, 'es'),
    },
  },
};
const longTitle =
  'How one family farm kept harvest records, soil notes, and irrigation decisions together over three generations of changing seasons';
export const Multiline: Story = { args: { ...cards.story, title: longTitle } };
export const Truncated: Story = {
  args: { ...cards.story, title: longTitle, truncateTitle: true },
};
export const MissingThumbnail: Story = {
  args: { ...cards.story, thumbnail: undefined },
};
export const RejectedLink: Story = {
  args: { ...cards.resource, href: '//example.org' },
};
export const UnavailableLink: Story = {
  args: { ...cards.resource, href: null },
};
