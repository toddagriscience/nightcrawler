// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { PortableTextBlock } from '@portabletext/types';

/** Layout key for {@link SanityStoryImage}. */
type StoryImageLayout = 'standard' | 'wide';

/** Sanity image crop rectangle. */
interface SanityStoryImageCrop {
  /** Top crop, 0–1 */
  top?: number;
  /** Bottom crop, 0–1 */
  bottom?: number;
  /** Left crop, 0–1 */
  left?: number;
  /** Right crop, 0–1 */
  right?: number;
}

/** Sanity image hotspot used for square listing crops. */
interface SanityStoryImageHotspot {
  /** Horizontal hotspot, 0–1 */
  x?: number;
  /** Vertical hotspot, 0–1 */
  y?: number;
  /** Hotspot height, 0–1 */
  height?: number;
  /** Hotspot width, 0–1 */
  width?: number;
}

/** Sanity image asset reference. */
interface SanityStoryImageAsset {
  /** Asset document reference */
  _ref?: string | null;
  /** Resolved asset id when expanded */
  _id?: string | null;
  /** Sanity asset type */
  _type?: string;
}

/** Listing thumbnail with crop, hotspot, and alt text. */
export interface SanityStoryThumbnail {
  /** Accessible description */
  alt?: string | null;
  /** Editor crop */
  crop?: SanityStoryImageCrop | null;
  /** Editor hotspot */
  hotspot?: SanityStoryImageHotspot | null;
  /** Image asset */
  asset?: SanityStoryImageAsset | null;
}

/** Narrative paragraph stored in Story Portable Text. */
export type SanityStoryParagraph = PortableTextBlock;

/** In-flow pull quote with speaker attribution. */
export interface SanityStoryPullQuote {
  /** Portable Text member type */
  _type: 'pullQuote';
  /** Array item key */
  _key?: string;
  /** Quotation text */
  quote?: string;
  /** Speaker credit */
  attribution?: string;
}

/** In-flow Story photograph. */
export interface SanityStoryImage extends SanityStoryThumbnail {
  /** Portable Text member type */
  _type: 'image';
  /** Array item key */
  _key?: string;
  /** Standard reading-column image or wide article-width image */
  layout?: StoryImageLayout | null;
}

/** One ordered Portable Text member in a Story body. */
export type SanityStoryContentItem =
  SanityStoryParagraph | SanityStoryPullQuote | SanityStoryImage;

/** Card fields for the `/stories` listing. */
export interface SanityStoryCard {
  /** Sanity document id */
  _id: string;
  /** Story title */
  title: string;
  /** Public slug */
  slug: { current: string };
  /** Publication datetime */
  date: string;
  /** Square listing thumbnail */
  thumbnail?: SanityStoryThumbnail | null;
}

/** Full published Story document for `/stories/[slug]`. */
export interface SanityStory extends SanityStoryCard {
  /** Last update timestamp */
  _updatedAt?: string;
  /** Optional deck line */
  subtitle?: string;
  /** Optional author credit */
  author?: string;
  /** Ordered Portable Text body */
  content?: SanityStoryContentItem[];
}

/** Sitemap projection for a published Story. */
export interface SanityStorySitemapEntry {
  /** Sanity document id */
  _id: string;
  /** Last update timestamp */
  _updatedAt?: string;
  /** Public slug */
  slug: { current: string };
}
