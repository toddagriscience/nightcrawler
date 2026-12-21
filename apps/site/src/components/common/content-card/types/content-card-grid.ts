// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { ReactNode } from 'react';

/** Presentational list of cards; the caller supplies keyed list items. */
export interface ContentCardGridProps {
  /** One `li` per card, in display order. */
  children: ReactNode;
}
