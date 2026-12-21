// Copyright © Todd Agriscience, Inc. All rights reserved.

import { ContentCardGrid } from '@/components/common/content-card/content-card-grid';

import { StoryCard } from '../story-card/story-card';
import type { StoriesListingProps } from './types/stories-listing';

/**
 * `/stories` listing shell: Publications width and gutters, split heading, and a
 * continuous card grid. Fetch failures render {@link StoriesListingProps.errorMessage}
 * instead of the empty state.
 *
 * @param props - {@link StoriesListingProps}
 * @returns The Stories listing page body
 */
export function StoriesListing({
  stories,
  title,
  introduction,
  emptyMessage,
  errorMessage,
  locale,
  status = 'ready',
}: StoriesListingProps) {
  return (
    <main className="pb-24">
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-16 sm:px-12 md:pt-20 lg:px-20 lg:pt-18">
        <header className="grid gap-6 lg:-mx-20 lg:grid-cols-5">
          <h1 className="text-[40px] font-normal leading-tight sm:text-[48px] sm:leading-[64px] lg:col-span-2 lg:ml-20">
            {title}
          </h1>
          <p className="max-w-[38rem] text-left text-[17px]/[28px] font-normal lg:col-span-3 lg:mr-20 lg:pt-4">
            {introduction}
          </p>
        </header>

        {status === 'error' ? (
          <p className="mt-15 text-[14px] leading-7" role="alert">
            {errorMessage}
          </p>
        ) : stories.length === 0 ? (
          <p className="mt-15 text-[14px]/[28px] font-normal">{emptyMessage}</p>
        ) : null}
      </div>
      {status === 'ready' && stories.length > 0 && (
        <div className="mt-19">
          <ContentCardGrid>
            {stories.map((story) => (
              <li key={story._id}>
                <StoryCard locale={locale} story={story} />
              </li>
            ))}
          </ContentCardGrid>
        </div>
      )}
    </main>
  );
}
