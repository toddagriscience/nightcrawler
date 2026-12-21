// Copyright © Todd Agriscience, Inc. All rights reserved.

/** Presentation data for a standalone content card. */
export interface ContentCardProps {
  /** Full title, retained for assistive technology even when clamped. */
  title: string;
  /** Locale-relative route or outbound URL. Unsafe or absent links render as text. */
  href?: string | null;
  /** Use 2 under a page title, 3 under a section heading. */
  headingLevel: 2 | 3;
  /** Resolved Next Image source and its alternative text. */
  thumbnail?: { src: string; alt: string };
  /** Already localized category label. */
  category?: string;
  /** Machine-readable publication date and localized display text. */
  date?: { dateTime: string; formattedDate: string };
  /** Limit the visible title to two lines instead of wrapping naturally. */
  truncateTitle?: boolean;
  /** Override the responsive image hint for layouts other than ContentCardGrid. */
  sizes?: string;
}
