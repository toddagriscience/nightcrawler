// Copyright © Todd Agriscience, Inc. All rights reserved.

import { routing } from '@/i18n/config';
import { createMetadata, siteConfig } from '@/lib/metadata';
import { getStories, SanityStoryFetchError } from '@/lib/sanity/stories';
import type { SanityStoryCard } from '@/lib/sanity/story-types';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import { StoriesListing } from './components/stories-listing/stories-listing';
import { getLocalizedStoriesListingPath, STORIES_LISTING_PATH } from './utils';

/**
 * Builds absolute hreflang alternates for the Stories listing.
 *
 * @returns Locale-to-URL map including `x-default`
 */
function storiesListingLanguageAlternates(): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    languages[locale] =
      `${siteConfig.url}${getLocalizedStoriesListingPath(locale)}`;
  }
  languages['x-default'] = `${siteConfig.url}${STORIES_LISTING_PATH}`;
  return languages;
}

/**
 * Localized metadata for the Stories listing.
 *
 * Canonical and Open Graph URLs follow `localePrefix: 'as-needed'`: English is
 * unprefixed (`/stories`) and Spanish is prefixed (`/es/stories`).
 *
 * @param params - Route params with locale
 * @returns Listing metadata
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'stories' });
  const metadata = createMetadata({
    title: t('metadata.title'),
    description: t('metadata.description'),
    path: getLocalizedStoriesListingPath(locale),
  });

  return {
    ...metadata,
    alternates: {
      canonical: metadata.alternates?.canonical,
      languages: storiesListingLanguageAlternates(),
    },
  };
}

/**
 * Farmer Stories listing at `/{locale}/stories`.
 *
 * @param props - Page props
 * @param props.params - Route params (`locale` selects translations and date presentation)
 * @returns The Stories listing page
 */
export default async function StoriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'stories' });

  let stories: SanityStoryCard[] = [];
  let status: 'ready' | 'error' = 'ready';

  try {
    stories = await getStories();
  } catch (error) {
    if (!(error instanceof SanityStoryFetchError)) throw error;
    status = 'error';
  }

  return (
    <StoriesListing
      emptyMessage={t('empty')}
      errorMessage={t('error')}
      introduction={t('introduction')}
      locale={locale}
      status={status}
      stories={stories}
      title={t('title')}
    />
  );
}
