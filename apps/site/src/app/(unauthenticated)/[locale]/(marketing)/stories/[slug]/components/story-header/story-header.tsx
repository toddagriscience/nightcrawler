// Copyright © Todd Agriscience, Inc. All rights reserved.

import { StoryShare } from '../story-share/story-share';
import type { StoryHeaderProps } from './types/story-header';

/**
 * Story hero: date, title, optional subtitle, divider, and share control.
 * Measurements follow the research article header without company labels or CTAs.
 *
 * @param props - {@link StoryHeaderProps}
 * @returns The Story header
 */
export function StoryHeader({
  title,
  subtitle,
  dateTime,
  formattedDate,
  shareLabel,
  copiedLabel,
  copyFailedLabel,
}: StoryHeaderProps) {
  const trimmedSubtitle = subtitle?.trim();

  return (
    <header className="mx-auto flex w-full max-w-[686px] flex-col items-center lg:mb-6">
      {formattedDate !== undefined && formattedDate.length > 0 ? (
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-[14px] font-normal leading-[28px] tracking-normal">
          <time
            dateTime={
              dateTime !== undefined && dateTime.length > 0
                ? dateTime
                : undefined
            }
          >
            {formattedDate}
          </time>
        </div>
      ) : null}
      <div className="flex w-full flex-col items-center" lang="en">
        <h1 className="mx-auto mt-4 mb-7 w-full max-w-[664px] text-balance text-center text-[2rem] font-normal leading-[2rem] tracking-normal sm:text-[2.5rem] sm:leading-[2.5rem] md:text-[3rem] md:leading-[3rem] lg:text-[64px] lg:leading-[64px]">
          {title}
        </h1>
        {trimmedSubtitle !== undefined && trimmedSubtitle.length > 0 ? (
          <p className="mx-auto mb-8 w-full max-w-[661px] text-center text-[16px] font-normal leading-[27px] tracking-normal text-foreground">
            {trimmedSubtitle}
          </p>
        ) : null}
      </div>
      <div className="mt-6 w-full border-t-[1px] border-[#EFEFEF] pt-6">
        <StoryShare
          copyFailedLabel={copyFailedLabel}
          copiedLabel={copiedLabel}
          shareLabel={shareLabel}
        />
      </div>
    </header>
  );
}
