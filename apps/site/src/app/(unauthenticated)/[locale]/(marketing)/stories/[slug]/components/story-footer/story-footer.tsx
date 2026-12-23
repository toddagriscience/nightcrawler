// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { StoryFooterProps } from './types/story-footer';

/**
 * Optional author credit beneath the Story body. Renders nothing when absent.
 *
 * @param props - {@link StoryFooterProps}
 * @returns The author block, or `null`
 */
export function StoryFooter({ author, authorLabel }: StoryFooterProps) {
  const trimmed = author?.trim();
  if (trimmed === undefined || trimmed.length === 0) return null;

  return (
    <section className="mx-auto mb-10 w-full max-w-[685px] text-left">
      <p className="text-[14px] font-normal leading-[32px] tracking-normal text-[#666666]">
        {authorLabel}
      </p>
      <p
        className="text-[14px] font-normal leading-[32px] tracking-normal text-foreground"
        lang="en"
      >
        {trimmed}
      </p>
    </section>
  );
}
