// Copyright © Todd Agriscience, Inc. All rights reserved.

import type { ContentCardGridProps } from './types/content-card-grid';

/** Responsive card list. Keep headings and vertical spacing outside this grid. */
export function ContentCardGrid({ children }: ContentCardGridProps) {
  return (
    <div className="w-full px-6">
      <ul className="mx-auto grid max-w-[1349px] grid-cols-1 items-start gap-x-[25px] gap-y-10 md:grid-cols-2 md:gap-y-11 lg:grid-cols-3">
        {children}
      </ul>
    </div>
  );
}
