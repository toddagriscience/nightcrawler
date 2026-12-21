// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { Meta, StoryObj } from '@storybook/react-vite';
import { ContentCard } from './content-card';
import { ContentCardGrid } from './content-card-grid';
import { CONTENT_CARD_FIXTURES } from './fixtures/content-card.fixture';

const meta = {
  title: 'Common/ContentCardGrid',
  component: ContentCardGrid,
  // Offset the Storybook provider's horizontal padding for viewport measurements.
  decorators: [
    (Story) => (
      <div className="-mx-4">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof ContentCardGrid>;
export default meta;

/** Supply one keyed list item per card. The page owns the surrounding section. */
export const ThreeCards: StoryObj<typeof meta> = {
  args: {
    children: Object.values(CONTENT_CARD_FIXTURES).map((card) => (
      <li key={card.href}>
        <ContentCard {...card} headingLevel={2} />
      </li>
    )),
  },
};
