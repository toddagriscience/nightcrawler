// Copyright © Todd Agriscience, Inc. All rights reserved.

import SanityLink from '@/components/sanity/sanity-link';
import SanityNormal from '@/components/sanity/news/sanity-normal';
import { PortableText, type PortableTextReactComponents } from 'next-sanity';

import { StoryImage } from '../story-image/story-image';
import { StoryPullQuote } from '../story-pull-quote/story-pull-quote';
import type { StoryBodyProps } from './types/story-body';

const READING_COLUMN = 'mx-auto w-full max-w-[685px]';

const portableTextComponents: Partial<PortableTextReactComponents> = {
  block: {
    blockquote: ({ children }) => (
      <blockquote
        className={`${READING_COLUMN} my-6 text-base leading-[27px] italic`}
      >
        {children}
      </blockquote>
    ),
    normal: (props) => (
      <div className={READING_COLUMN}>
        <SanityNormal {...props} />
      </div>
    ),
    h1: ({ children }) => (
      <h2
        className={`${READING_COLUMN} mt-[53px] mb-2 text-3xl font-normal leading-snug md:text-4xl lg:text-5xl`}
      >
        {children}
      </h2>
    ),
    h2: ({ children }) => (
      <h2
        className={`${READING_COLUMN} mt-[53px] mb-2 text-2xl font-normal leading-snug md:text-3xl lg:text-[30px]/[41px]`}
      >
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3
        className={`${READING_COLUMN} mt-[53px] mb-2 text-xl font-normal leading-snug md:text-2xl lg:text-3xl`}
      >
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4
        className={`${READING_COLUMN} mt-[53px] mb-2 text-xl font-normal leading-snug md:text-2xl lg:text-3xl`}
      >
        {children}
      </h4>
    ),
    h5: ({ children }) => (
      <h5
        className={`${READING_COLUMN} mt-[53px] mb-2 text-lg font-normal leading-snug md:text-xl lg:text-[20px]/[28px]`}
      >
        {children}
      </h5>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className={`${READING_COLUMN} list-disc pl-6`}>{children}</ul>
    ),
    number: ({ children }) => (
      <ol className={`${READING_COLUMN} list-decimal pl-6`}>{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="text-[16px] font-normal leading-[27px] tracking-normal">
        {children}
      </li>
    ),
    number: ({ children }) => (
      <li className="text-[16px] font-normal leading-[27px] tracking-normal">
        {children}
      </li>
    ),
  },
  types: {
    image: (props) => <StoryImage {...props} />,
    pullQuote: (props) => <StoryPullQuote {...props} />,
  },
  marks: {
    link: (props) => <SanityLink {...props} />,
  },
};

/**
 * Ordered Story Portable Text. Narrative blocks stay in the 685px reading
 * column; wide photographs can use the outer article container.
 *
 * @param props - {@link StoryBodyProps}
 * @returns The Story body
 */
export function StoryBody({ content }: StoryBodyProps) {
  if (!Array.isArray(content) || content.length === 0) return null;

  return (
    <div className="mb-10 flex w-full flex-col gap-[7px] text-left sm:mb-20 md:mb-26">
      <PortableText value={content} components={portableTextComponents} />
    </div>
  );
}
