// Copyright © Todd Agriscience, Inc. All rights reserved.

import { formatContentCardDate } from '@/lib/sanity/article-display-dates';

import { StoryBody } from '../story-body/story-body';
import { StoryFooter } from '../story-footer/story-footer';
import { StoryHeader } from '../story-header/story-header';
import type { StoryArticleProps } from './types/story-article';

/**
 * Individual farmer Story template. Reuses the research article outer width and
 * nested column constraints without News chrome, CTAs, or a hero thumbnail.
 *
 * Sanity narrative content stays in English, including on Spanish routes.
 *
 * @param props - {@link StoryArticleProps}
 * @returns The Story article
 */
export function StoryArticle({ story, locale, copy }: StoryArticleProps) {
  const formattedDate = formatContentCardDate(story.date, locale, 'long');
  const dateIso = story.date !== '' ? story.date : undefined;

  return (
    <div className="mx-auto max-w-[80%]">
      <main className="container mx-auto flex min-h-screen flex-col gap-10 pt-16 md:gap-4 md:pt-20 lg:pt-24">
        <StoryHeader
          copiedLabel={copy.copiedLabel}
          copyFailedLabel={copy.copyFailedLabel}
          dateTime={dateIso}
          formattedDate={formattedDate !== '' ? formattedDate : undefined}
          shareLabel={copy.shareLabel}
          subtitle={story.subtitle}
          title={story.title}
        />
        <div lang="en">
          <StoryBody content={story.content} />
        </div>
        <StoryFooter author={story.author} authorLabel={copy.authorLabel} />
      </main>
    </div>
  );
}
