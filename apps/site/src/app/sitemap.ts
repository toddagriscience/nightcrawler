// Copyright © Todd Agriscience, Inc. All rights reserved.

import { routing } from '@/i18n/config';
import { env } from '@/lib/env';
import { logger } from '@/lib/logger';
import {
  getCareersSitemapArticles,
  getMainSitemapArticles,
} from '@/lib/sanity/articles';
import type { SanityArticle } from '@/lib/sanity/article-types';
import { getSitemapStories, isStorySlug } from '@/lib/sanity/stories';
import type { SanityStorySitemapEntry } from '@/lib/sanity/story-types';
import { cacheLife } from 'next/cache';
import type { MetadataRoute } from 'next';
import { Languages } from 'next/dist/lib/metadata/types/alternative-urls-types';

const baseUrl = env.baseUrl;

/** Child sitemap identifiers: main site URLs vs career CMS articles under `/careers/[slug]`. */
export async function generateSitemaps(): Promise<Array<{ id: string }>> {
  return [{ id: 'main' }, { id: 'careers' }];
}

/**
 * Generates split sitemaps: `main` (static pages + non-career articles) and `careers` (career articles only).
 *
 * @param props - Resolved sitemap slice id from {@link generateSitemaps}
 * @returns URL entries for this sitemap file
 */
export default async function sitemap({
  id,
}: {
  id: Promise<string>;
}): Promise<MetadataRoute.Sitemap> {
  const slice = await id;
  if (slice === 'careers') {
    return await getSanityCareersArticleCareersRouteSitemap();
  }
  return getStaticSitemap()
    .concat(await getSanityArticleMainIndexSitemap())
    .concat(await getSanityStoryMainSitemap());
}

/**
 * Generates sitemap entries for static pages (homepage, about, etc.)
 * Includes internationalization support and proper SEO priorities
 * @returns {MetadataRoute.Sitemap} Sitemap entries for static pages
 */
function getStaticSitemap(): MetadataRoute.Sitemap {
  const sitemapEntries: MetadataRoute.Sitemap = [];

  const staticPages = [
    '/',
    '/careers',
    '/careers/search',
    '/about',
    '/research',
    '/varieties',
    '/news',
    '/stories',
    '/terms',
    '/privacy',
    '/contact',
    '/accessibility',
  ];
  const excludedPages = ['/login', '/admin', '/api', '/_next', '/cdn-cgi'];

  for (const locale of routing.locales) {
    for (const page of staticPages) {
      // Skip excluded pages
      if (excludedPages.includes(page)) {
        continue;
      }

      const url =
        locale === routing.defaultLocale
          ? `${baseUrl}${page}`
          : `${baseUrl}/${locale}${page}`;

      sitemapEntries.push({
        url,
        lastModified: new Date(),
        changeFrequency: page === '' ? 'weekly' : 'monthly',
        priority: page === '' ? 1.0 : 0.8,
        alternates: {
          languages: getSupportedLanguages(page),
        },
      });
    }
  }

  return sitemapEntries;
}

/**
 * Converts internal article documents to `/index/[slug]` sitemap rows per locale.
 *
 * @param articles - Sanity articles (already filtered for sitemap eligibility)
 * @returns Sitemap rows
 */
function articleListToIndexSitemapEntries(
  articles: SanityArticle[]
): MetadataRoute.Sitemap {
  const sitemapEntries: MetadataRoute.Sitemap = [];
  for (const locale of routing.locales) {
    for (const article of articles) {
      const slug = article.slug?.current;

      if (slug === undefined || slug === null || slug.length === 0) {
        continue;
      }

      const lastModified =
        article._updatedAt !== undefined ? article._updatedAt : new Date();
      const url =
        locale === routing.defaultLocale
          ? `${baseUrl}/index/${slug}`
          : `${baseUrl}/${locale}/index/${slug}`;

      sitemapEntries.push({
        url,
        lastModified,
        changeFrequency: 'weekly',
        priority: 0.7,
        alternates: {
          languages: getSupportedLanguages(`/index/${slug}`),
        },
      });
    }
  }
  return sitemapEntries;
}

/**
 * Converts careers posting documents to `/careers/[slug]` sitemap rows per locale.
 *
 * @param articles - Sanity career articles eligible for indexing
 * @returns Sitemap rows for the careers sitemap slice
 */
function articleListToCareersPostingSitemapEntries(
  articles: SanityArticle[]
): MetadataRoute.Sitemap {
  const sitemapEntries: MetadataRoute.Sitemap = [];
  for (const locale of routing.locales) {
    for (const article of articles) {
      const slug = article.slug?.current;

      if (slug === undefined || slug === null || slug.length === 0) {
        continue;
      }

      const lastModified =
        article._updatedAt !== undefined ? article._updatedAt : new Date();
      const url =
        locale === routing.defaultLocale
          ? `${baseUrl}/careers/${slug}`
          : `${baseUrl}/${locale}/careers/${slug}`;

      sitemapEntries.push({
        url,
        lastModified,
        changeFrequency: 'weekly',
        priority: 0.7,
        alternates: {
          languages: getSupportedLanguages(`/careers/${slug}`),
        },
      });
    }
  }
  return sitemapEntries;
}

/**
 * Converts published Story documents to `/stories/[slug]` sitemap rows per locale.
 *
 * @param stories - Sanity Stories eligible for indexing
 * @returns Sitemap rows
 */
function storyListToSitemapEntries(
  stories: SanityStorySitemapEntry[]
): MetadataRoute.Sitemap {
  const sitemapEntries: MetadataRoute.Sitemap = [];
  for (const locale of routing.locales) {
    for (const story of stories) {
      const slug = story.slug?.current;

      if (!isStorySlug(slug)) {
        continue;
      }

      const lastModified =
        story._updatedAt !== undefined ? story._updatedAt : new Date();
      const url =
        locale === routing.defaultLocale
          ? `${baseUrl}/stories/${slug}`
          : `${baseUrl}/${locale}/stories/${slug}`;

      sitemapEntries.push({
        url,
        lastModified,
        changeFrequency: 'weekly',
        priority: 0.7,
        alternates: {
          languages: getSupportedLanguages(`/stories/${slug}`),
        },
      });
    }
  }
  return sitemapEntries;
}

/** Non-career Sanity article URLs for the main sitemap slice. */
async function getSanityArticleMainIndexSitemap(): Promise<MetadataRoute.Sitemap> {
  'use cache';
  cacheLife({ revalidate: 86400 });
  try {
    const articles = await getMainSitemapArticles();
    return articleListToIndexSitemapEntries(articles);
  } catch (error) {
    logger.error('Error generating main Sanity article sitemap:', error);
    return [];
  }
}

/** Published farmer Story URLs for the main sitemap slice. */
async function getSanityStoryMainSitemap(): Promise<MetadataRoute.Sitemap> {
  'use cache';
  cacheLife({ revalidate: 86400 });
  try {
    const stories = await getSitemapStories();
    return storyListToSitemapEntries(stories);
  } catch (error) {
    logger.error('Error generating main Sanity story sitemap:', error);
    return [];
  }
}

/** Career-tagged Sanity article URLs under `/careers/[slug]` for the dedicated careers sitemap file. */
async function getSanityCareersArticleCareersRouteSitemap(): Promise<MetadataRoute.Sitemap> {
  'use cache';
  cacheLife({ revalidate: 86400 });
  try {
    const articles = await getCareersSitemapArticles();
    return articleListToCareersPostingSitemapEntries(articles);
  } catch (error) {
    logger.error('Error generating careers Sanity article sitemap:', error);
    return [];
  }
}

/**
 * Generates hreflang alternate URLs for all supported locales
 * Includes x-default for better international SEO
 * @param {string} page - The page path (with or without leading slash)
 * @returns {Languages<string>} Object mapping locales to URLs
 */
function getSupportedLanguages(page: string): Languages<string> {
  const languages: { [key: string]: string } = {};
  routing.locales.forEach((loc) => {
    const cleanPage = page.startsWith('/') ? page : `/${page}`;
    languages[loc] =
      loc === routing.defaultLocale
        ? `${baseUrl}${cleanPage}`
        : `${baseUrl}/${loc}${cleanPage}`;
  });

  // Add x-default for better international SEO
  const cleanPage = page.startsWith('/') ? page : `/${page}`;
  languages['x-default'] = `${baseUrl}${cleanPage}`;

  return languages;
}
