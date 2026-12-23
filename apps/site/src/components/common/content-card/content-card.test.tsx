// Copyright © Todd Agriscience, Inc. All rights reserved.

import { renderWithNextIntl, screen } from '@/test/test-utils';
import '@testing-library/jest-dom';
import { fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ContentCard } from './content-card';

const card = {
  title: 'Life on the farm',
  headingLevel: 2,
  thumbnail: { src: '/marketing/farmer.webp', alt: 'Farmer at work' },
} as const;

describe('ContentCard', () => {
  it('wraps naturally and renders one focusable internal link without empty metadata', () => {
    const { container } = renderWithNextIntl(
      <ContentCard {...card} href="/stories/farm" />
    );
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/stories/farm');
    expect(link).toHaveClass('focus-visible:outline');
    expect(screen.getByRole('heading', { level: 2 })).not.toHaveClass(
      'line-clamp-2'
    );
    expect(container.querySelector('p')).toBeNull();
    expect(
      screen.getByRole('img', { name: card.thumbnail.alt }).parentElement
    ).toHaveClass('aspect-square', 'rounded-[5px]');
  });

  it('keeps the accessible title and semantic date on a truncated outbound card', () => {
    renderWithNextIntl(
      <ContentCard
        {...card}
        headingLevel={3}
        href="https://example.org/read"
        category="Company"
        truncateTitle
        date={{ dateTime: '2026-04-27', formattedDate: 'Apr 27, 2026' }}
      />
    );
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(
      screen.getByRole('heading', { level: 3, name: card.title })
    ).toHaveClass('line-clamp-2');
    expect(screen.getByText('Company')).toBeVisible();
    expect(screen.getByText('Apr 27, 2026').closest('time')).toHaveAttribute(
      'datetime',
      '2026-04-27'
    );
  });

  it.each([null, undefined, '//example.org', 'javascript:alert(1)'])(
    'retains content without linking %s',
    (href) => {
      renderWithNextIntl(
        <ContentCard {...card} href={href} category="Company" />
      );
      expect(screen.queryByRole('link')).toBeNull();
      expect(screen.getByText('Company')).toBeVisible();
    }
  );

  it('replaces a failed request with decorative artwork', () => {
    renderWithNextIntl(<ContentCard {...card} />);
    fireEvent.error(screen.getByRole('img'));
    expect(screen.getByRole('presentation').getAttribute('src')).toContain(
      'article-placeholder.webp'
    );
  });

  it('rejects malformed image paths before rendering Next Image', () => {
    renderWithNextIntl(
      <ContentCard
        {...card}
        thumbnail={{ src: 'invalid', alt: 'Unavailable' }}
      />
    );
    expect(screen.getByRole('presentation').getAttribute('src')).toContain(
      'article-placeholder.webp'
    );
  });
});
