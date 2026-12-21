// Copyright © Todd Agriscience, Inc. All rights reserved.

import { TooltipProvider } from '@/components/ui/tooltip';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { StoryShare } from './story-share';

const meta = {
  title: 'Marketing/StoryShare',
  component: StoryShare,
  parameters: {
    layout: 'centered',
  },
  args: {
    copiedLabel: 'Copied!',
    copyFailedLabel: 'Could not copy link.',
    shareLabel: 'Share',
  },
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof StoryShare>;

export default meta;
type Story = StoryObj<typeof meta>;

/** English share control. */
export const English: Story = {};

/** Spanish share control. */
export const Spanish: Story = {
  args: {
    copiedLabel: '¡Copiado!',
    copyFailedLabel: 'No se pudo copiar el enlace.',
    shareLabel: 'Compartir',
  },
};
