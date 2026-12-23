// Copyright © Todd Agriscience, Inc. All rights reserved.

import { formatContentCardDate } from '@/lib/sanity/article-display-dates';
import type { ContentCardProps } from '../types/content-card';

const dateTime = '2026-04-27';
const date = { dateTime, formattedDate: formatContentCardDate(dateTime, 'en') };

/** Presentation-only examples, independent of page queries and CMS fixtures. */
export const CONTENT_CARD_FIXTURES = {
  story: {
    headingLevel: 2,
    title: 'Working the same acres for three generations',
    href: '/stories/three-generations',
    thumbnail: { src: '/marketing/farmer.webp', alt: 'Farmer in a field' },
    date,
  },
  news: {
    headingLevel: 3,
    title: 'Leadership is productive',
    href: '/index/leadership',
    thumbnail: { src: '/marketing/meadow-4.webp', alt: 'Meadow' },
    category: 'Company',
    date,
  },
  resource: {
    headingLevel: 3,
    title: 'Interview guide',
    href: 'https://example.org/guide',
    thumbnail: { src: '/marketing/careers-early-talent.webp', alt: '' },
  },
} satisfies Record<string, ContentCardProps>;
