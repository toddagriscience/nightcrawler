// Copyright © Todd Agriscience, Inc. All rights reserved.

'use client';

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useEffect, useRef, useState } from 'react';
import { BiLinkAlt } from 'react-icons/bi';
import type { StoryShareProps } from './types/story-share';

/**
 * Copies the current Story URL, matching the article share treatment with
 * localized labels.
 *
 * @param props - {@link StoryShareProps}
 * @returns The share control
 */
export function StoryShare({
  shareLabel,
  copiedLabel,
  copyFailedLabel,
}: StoryShareProps) {
  const [feedback, setFeedback] = useState('');
  const attempt = useRef(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      attempt.current++;
      window.clearTimeout(timer.current);
    },
    []
  );

  async function copyUrl() {
    const id = ++attempt.current;
    window.clearTimeout(timer.current);
    setFeedback('');
    let message = copiedLabel;

    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      message = copyFailedLabel;
    }
    if (id !== attempt.current) return;
    setFeedback(message);
    timer.current = window.setTimeout(() => setFeedback(''), 1300);
  }

  return (
    <div className="ml-2">
      <span role="status" className="sr-only">
        {feedback}
      </span>
      <Tooltip open={Boolean(feedback)}>
        <TooltipTrigger asChild>
          <button
            type="button"
            onClick={() => void copyUrl()}
            className="flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-left text-[14px] font-normal leading-[28px] tracking-normal text-foreground underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <BiLinkAlt aria-hidden className="h-4 w-4" />
            {shareLabel}
          </button>
        </TooltipTrigger>
        <TooltipContent
          side="bottom"
          className="relative bottom-2 m-0 bg-background px-2 py-0.5 text-sm"
        >
          <p>{feedback}</p>
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
