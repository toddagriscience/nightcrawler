// Copyright © Todd Agriscience, Inc. All rights reserved.

import { TooltipProvider } from '@/components/ui/tooltip';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { StoryShare } from './story-share';

const PAGE_URL = window.location.href;

describe('StoryShare', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('copies the current Story URL and shows the localized confirmation', async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, 'writeText');

    render(
      <TooltipProvider>
        <StoryShare
          copyFailedLabel="Could not copy link."
          copiedLabel="Copied!"
          shareLabel="Share"
        />
      </TooltipProvider>
    );

    const button = screen.getByRole('button', { name: 'Share' });
    expect(button.className).toContain('focus-visible:outline');
    await user.click(button);

    expect(writeText).toHaveBeenCalledWith(PAGE_URL);
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Copied!');
  });

  it('copies the current Story URL from the keyboard and shows Spanish confirmation', async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, 'writeText');

    render(
      <TooltipProvider>
        <StoryShare
          copyFailedLabel="No se pudo copiar el enlace."
          copiedLabel="¡Copiado!"
          shareLabel="Compartir"
        />
      </TooltipProvider>
    );

    await user.tab();
    expect(screen.getByRole('button', { name: 'Compartir' })).toHaveFocus();
    await user.keyboard('{Enter}');

    expect(writeText).toHaveBeenCalledWith(PAGE_URL);
    expect(await screen.findByRole('tooltip')).toHaveTextContent('¡Copiado!');
    expect(screen.getByRole('status')).toHaveTextContent('¡Copiado!');
    writeText.mockRejectedValueOnce(new Error());
    await user.keyboard(' ');
    expect(screen.getByRole('status')).toHaveTextContent(
      'No se pudo copiar el enlace.'
    );
  });

  it('ignores an older success after the latest write fails', async () => {
    const user = userEvent.setup();
    let finish!: () => void;
    vi.spyOn(navigator.clipboard, 'writeText')
      .mockImplementationOnce(
        () =>
          new Promise<void>((resolve) => {
            finish = resolve;
          })
      )
      .mockRejectedValueOnce(new Error('clipboard unavailable'));

    render(
      <TooltipProvider>
        <StoryShare
          copyFailedLabel="Could not copy link."
          copiedLabel="Copied!"
          shareLabel="Share"
        />
      </TooltipProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Share' }));

    await user.click(screen.getByRole('button', { name: 'Share' }));
    await act(async () => finish());
    expect(screen.getByRole('tooltip')).toHaveTextContent(
      'Could not copy link.'
    );
    expect(screen.getByRole('status')).toHaveTextContent(
      'Could not copy link.'
    );
  });

  it('restarts the confirmation timeout on repeated activation', async () => {
    userEvent.setup();
    vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
    vi.useFakeTimers();
    try {
      render(
        <TooltipProvider>
          <StoryShare
            shareLabel="Share"
            copiedLabel="Copied!"
            copyFailedLabel="Could not copy link."
          />
        </TooltipProvider>
      );
      const button = screen.getByRole('button');
      for (let i = 0; i < 2; i++) {
        await act(async () => {
          fireEvent.click(button);
        });
        act(() => {
          vi.advanceTimersByTime(800);
        });
        expect(screen.getByRole('status')).toHaveTextContent('Copied!');
      }
      act(() => {
        vi.advanceTimersByTime(500);
      });
      expect(screen.getByRole('status')).toBeEmptyDOMElement();
    } finally {
      vi.useRealTimers();
    }
  });
});
