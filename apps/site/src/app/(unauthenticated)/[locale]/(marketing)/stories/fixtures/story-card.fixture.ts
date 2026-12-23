// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { SanityStoryCard } from '@/lib/sanity/story-types';

/**
 * Isolated listing fixtures for Storybook and unit tests.
 * Not imported by production routes.
 */
export const STORY_CARD_FIXTURES: SanityStoryCard[] = [
  {
    _id: 'story-1',
    title: 'Leadership is productive',
    slug: { current: 'leadership-is-productive' },
    date: '2026-04-21T00:00:00.000Z',
    thumbnail: {
      alt: 'Farmer standing in a crop field',
      asset: { _ref: 'image-story-1-1200x1200-jpg', _type: 'reference' },
      hotspot: { x: 0.5, y: 0.4, width: 0.6, height: 0.6 },
    },
  },
  {
    _id: 'story-2',
    title: 'A short title',
    slug: { current: 'a-short-title' },
    date: '2026-04-21T00:00:00.000Z',
    thumbnail: {
      alt: 'Farmer standing in a crop field',
      asset: { _ref: 'image-story-2-1200x1200-jpg', _type: 'reference' },
    },
  },
  {
    _id: 'story-3',
    title:
      'How one family farm kept harvest records, soil notes, and irrigation decisions in the same season',
    slug: { current: 'family-farm-harvest-records' },
    date: '2026-03-18T00:00:00.000Z',
    thumbnail: {
      alt: 'Farmer standing in a crop field',
      asset: { _ref: 'image-story-3-1200x1200-jpg', _type: 'reference' },
    },
  },
  {
    _id: 'story-4',
    title: 'Working the same acres for three generations',
    slug: { current: 'three-generations' },
    date: '2026-02-09T00:00:00.000Z',
    thumbnail: {
      alt: 'Farmer standing in a crop field',
      asset: { _ref: 'image-story-4-1200x1200-jpg', _type: 'reference' },
    },
  },
  {
    _id: 'story-5',
    title: 'Water, timing, and a late frost',
    slug: { current: 'water-timing-late-frost' },
    date: '2026-01-30T00:00:00.000Z',
    thumbnail: {
      alt: 'Farmer standing in a crop field',
      asset: { _ref: 'image-story-5-1200x1200-jpg', _type: 'reference' },
    },
  },
  {
    _id: 'story-6',
    title: 'Keeping the crew together through a difficult year',
    slug: { current: 'keeping-the-crew-together' },
    date: '2025-12-12T00:00:00.000Z',
    thumbnail: {
      alt: 'Farmer standing in a crop field',
      asset: { _ref: 'image-story-6-1200x1200-jpg', _type: 'reference' },
    },
  },
  {
    _id: 'story-7',
    title: 'The seventh story starts the next row',
    slug: { current: 'seventh-story' },
    date: '2025-11-04T00:00:00.000Z',
  },
];
