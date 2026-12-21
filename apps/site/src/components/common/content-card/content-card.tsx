// Copyright © Todd Agriscience, Inc. All rights reserved.

'use client';

import { Link } from '@/i18n/config';
import { isOutboundHref, toSafeHref } from '@/lib/sanity/safe-href';
import { cn } from '@/lib/utils';
import { isSafeImageSrc } from '@/lib/utils/is-safe-image-src';
import Image from 'next/image';
import { useState } from 'react';
import type { ContentCardProps } from './types/content-card';

const LINK_STYLE =
  'block text-left transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring';

/** A single linked or static card. Its parent controls width and supplies localized copy. */
export function ContentCard({
  title,
  href,
  headingLevel,
  thumbnail,
  date,
  category,
  truncateTitle,
  sizes = '(min-width: 1397px) 433px, (min-width: 1024px) calc((100vw - 98px) / 3), (min-width: 768px) calc((100vw - 73px) / 2), calc(100vw - 48px)',
}: ContentCardProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const src = thumbnail?.src.trim();
  const image =
    src && src !== failedSrc && isSafeImageSrc(src)
      ? { src, alt: thumbnail?.alt ?? '' }
      : undefined;
  const safeHref = toSafeHref(href);
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const label = category?.trim();
  const publication =
    date?.formattedDate.trim() && date.dateTime ? date : undefined;

  const body = (
    <>
      <div className="relative aspect-square w-full overflow-hidden rounded-[5px] bg-neutral-200">
        <Image
          fill
          alt={image?.alt ?? ''}
          className="object-cover"
          onError={image ? () => setFailedSrc(image.src) : undefined}
          sizes={sizes}
          src={image?.src ?? '/article-placeholder.webp'}
        />
      </div>
      <Heading
        className={cn(
          'mt-3 text-[18px]/[32px] font-normal text-foreground [overflow-wrap:anywhere]',
          truncateTitle && 'line-clamp-2'
        )}
      >
        {title}
      </Heading>
      {(label || publication) && (
        <p className="mt-0.5 flex flex-wrap gap-x-3 text-[14px]/[32px] font-normal text-foreground [overflow-wrap:anywhere]">
          {label && <span>{label}</span>}
          {publication && (
            <time className="text-[#666666]" dateTime={publication.dateTime}>
              {publication.formattedDate}
            </time>
          )}
        </p>
      )}
    </>
  );

  if (!safeHref) return <div className="text-left">{body}</div>;
  if (isOutboundHref(safeHref)) {
    return (
      <a
        className={LINK_STYLE}
        href={safeHref}
        rel="noopener noreferrer"
        target="_blank"
      >
        {body}
      </a>
    );
  }
  return (
    <Link className={LINK_STYLE} href={safeHref}>
      {body}
    </Link>
  );
}
