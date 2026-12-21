// Copyright © Todd Agriscience, Inc. All rights reserved.

import { getStoryBySlug, SanityStoryFetchError } from '@/lib/sanity/stories';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { StoryArticle } from './components/story-article/story-article';

/**
 * Individual farmer Story at `/{locale}/stories/[slug]`.
 *
 * Missing or unpublished Stories 404. Sanity fetch failures stay distinct from
 * a missing document and render a localized error state.
 *
 * @param props - Page props
 * @param props.params - Route params (`locale` and `slug`)
 * @returns The Story article or a localized fetch-error state
 */
export default async function StoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: 'stories' });

  let story;
  try {
    story = await getStoryBySlug(slug);
  } catch (error) {
    if (!(error instanceof SanityStoryFetchError)) throw error;
    return (
      <div className="mx-auto max-w-[80%]">
        <main className="container mx-auto flex min-h-screen flex-col pt-16 md:pt-20 lg:pt-24">
          <h1 className="mb-6 text-center text-3xl">{t('title')}</h1>
          <p
            className="mx-auto w-full max-w-[685px] text-center text-[16px] font-normal leading-[27px] tracking-normal text-foreground"
            role="alert"
          >
            {t('detailError')}
          </p>
        </main>
      </div>
    );
  }

  if (story == null) {
    notFound();
    return null;
  }

  return (
    <StoryArticle
      copy={{
        authorLabel: t('author'),
        copiedLabel: t('copied'),
        copyFailedLabel: t('copyFailed'),
        shareLabel: t('share'),
      }}
      locale={locale}
      story={story}
    />
  );
}
