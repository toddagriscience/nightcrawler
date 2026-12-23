// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  STANDARD_STORY_IMAGE_FIXTURE,
  WIDE_STORY_IMAGE_FIXTURE,
} from '../../fixtures/story-article.fixture';
import { StoryImage } from './story-image';

const meta = {
  title: 'Marketing/StoryImage',
  component: StoryImage,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <div className="-mx-4">
        <div className="mx-auto max-w-[80%]">
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    index: 0,
    isInline: false,
    renderNode: () => null,
    value: STANDARD_STORY_IMAGE_FIXTURE,
  },
  tags: ['autodocs'],
} satisfies Meta<typeof StoryImage>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Standard photograph constrained to the reading column. */
export const Standard: Story = {};

/** Wide photograph using the article container. */
export const Wide: Story = {
  args: {
    value: WIDE_STORY_IMAGE_FIXTURE,
  },
};

/** Compare the wide frame across three intrinsic source ratios. */
export const WideSources: Story = {
  render: (args) => (
    <>
      <StoryImage {...args} value={WIDE_STORY_IMAGE_FIXTURE} />
      <StoryImage
        {...args}
        value={{
          ...WIDE_STORY_IMAGE_FIXTURE,
          alt: 'Farmer among crops',
          asset: { _type: 'reference', _ref: 'image-story-body-833x939-webp' },
        }}
      />
      <StoryImage
        {...args}
        value={{
          ...WIDE_STORY_IMAGE_FIXTURE,
          alt: 'Early talent program',
          asset: {
            _type: 'reference',
            _ref: 'image-story-body-2000x2000-webp',
          },
        }}
      />
    </>
  ),
};
