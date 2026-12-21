// Copyright © Todd Agriscience, Inc. All rights reserved.

import { routing } from '@/i18n/config';
import { createMetadata, siteConfig } from '@/lib/metadata';
import { safeImageUrl } from '@/lib/sanity/safe-image-url';
import { storyImageSource } from '@/lib/sanity/story-image-source';
import { getStoryBySlug, SanityStoryFetchError } from '@/lib/sanity/stories';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import { getLocalizedStoryPath } from '../utils';
import { storyMetaDescription } from './utils';

/**
 * Builds absolute hreflang alternates for a Story path.
 *
 * @param slug - Story slug
 * @returns Locale-to-URL map including `x-default`
 */
function storyLanguageAlternates(slug: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    languages[locale] =
      `${siteConfig.url}${getLocalizedStoryPath(slug, locale)}`;
  }
  languages['x-default'] =
    `${siteConfig.url}${getLocalizedStoryPath(slug, routing.defaultLocale)}`;
  return languages;
}

/**
 * SEO metadata for `/stories/[slug]`.
 *
 * Missing Stories and Sanity fetch failures return an empty object so the
 * listing title is not reused and a failed lookup is not treated as a 404
 * document title.
 *
 * @param params - Locale and slug
 * @returns Story metadata, or an empty object when the Story cannot be loaded
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;

  let story;
  try {
    story = await getStoryBySlug(slug);
  } catch (error) {
    if (error instanceof SanityStoryFetchError) return {};
    throw error;
  }

  if (story == null) return {};

  const t = await getTranslations({ locale, namespace: 'stories' });
  const path = getLocalizedStoryPath(slug, locale);
  const image = storyImageSource(story.thumbnail);
  const ogImage = image
    ? safeImageUrl(image.source, (builder) => builder.width(1200).height(630))
    : undefined;

  const metadata = createMetadata({
    title: story.title,
    description: storyMetaDescription(story, t('metadata.description')),
    path,
    ogImage,
  });

  return {
    ...metadata,
    alternates: {
      canonical: metadata.alternates?.canonical,
      languages: storyLanguageAlternates(slug),
    },
  };
}

/**
 * Layout wrapper for an individual Story.
 *
 * @param props - Layout children slot
 * @returns The wrapped Story
 */
export default function StoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
