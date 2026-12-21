// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { Meta, StoryObj } from '@storybook/react-vite';

import { StoryFooter } from './story-footer';

const meta = {
  title: 'Marketing/StoryFooter',
  component: StoryFooter,
  parameters: {
    layout: 'padded',
  },
  args: {
    author: 'Maya Chen',
    authorLabel: 'Author',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof StoryFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Localized author credit. */
export const Default: Story = {};

/** Spanish author label. */
export const Spanish: Story = {
  args: {
    authorLabel: 'Autor',
  },
};
