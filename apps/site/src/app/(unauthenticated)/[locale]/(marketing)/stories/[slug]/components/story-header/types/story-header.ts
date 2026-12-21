// Copyright © Todd Agriscience, Inc. All rights reserved.

/** Props for StoryHeader. */
export interface StoryHeaderProps {
  /** Story headline, rendered as the page `h1` */
  title: string;
  /** Optional deck line */
  subtitle?: string;
  /** ISO date for `<time datetime>` when present */
  dateTime?: string;
  /** Already localized date presentation */
  formattedDate?: string;
  /** Localized share button label */
  shareLabel: string;
  /** Localized copied confirmation */
  copiedLabel: string;
  /** Localized clipboard failure */
  copyFailedLabel: string;
}
