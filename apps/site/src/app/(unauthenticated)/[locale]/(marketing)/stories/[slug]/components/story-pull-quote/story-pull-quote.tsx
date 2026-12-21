// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { SanityStoryPullQuote } from '@/lib/sanity/story-types';
import type { PortableTextTypeComponentProps } from 'next-sanity';

/**
 * Centered in-flow pull quote with speaker attribution.
 *
 * @param props - Portable Text pull-quote member
 * @returns Semantic quotation markup, or `null` when the quote is blank
 */
export function StoryPullQuote({
  value,
}: PortableTextTypeComponentProps<SanityStoryPullQuote>) {
  const quote = value.quote?.trim() ?? '';
  const attribution = value.attribution?.trim() ?? '';

  if (quote === '') return null;

  return (
    <figure className="mx-auto my-10 w-full max-w-[685px] text-center">
      <blockquote className="text-[20px] font-normal leading-[30px] tracking-normal text-foreground md:text-[24px] md:leading-[34px]">
        <p>{quote}</p>
      </blockquote>
      {attribution !== '' ? (
        <figcaption className="mt-4 text-[14px] font-normal leading-[28px] tracking-normal text-[#666666]">
          {attribution}
        </figcaption>
      ) : null}
    </figure>
  );
}
