// Copyright © Todd Agriscience, Inc. All rights reserved.

import { TooltipProvider } from '@/components/ui/tooltip';
import { renderWithNextIntl, screen } from '@/test/test-utils';
import '@testing-library/jest-dom';
import { describe, expect, it, vi } from 'vitest';

import {
  COMPLETE_STORY_FIXTURE,
  FLEXIBLE_STORY_FIXTURE,
  MINIMAL_STORY_FIXTURE,
} from '../../fixtures/story-article.fixture';
import { StoryArticle } from './story-article';

vi.mock('@/lib/sanity/utils', () => ({
  urlFor: vi.fn(() => ({
    width: vi.fn().mockReturnThis(),
    height: vi.fn().mockReturnThis(),
    fit: vi.fn().mockReturnThis(),
    auto: vi.fn().mockReturnThis(),
    url: vi.fn(() => 'https://cdn.sanity.io/images/story-body.jpg'),
  })),
}));

const COPY = {
  shareLabel: 'Share',
  copiedLabel: 'Copied!',
  copyFailedLabel: 'Could not copy link.',
  authorLabel: 'Author',
};

function renderArticle(
  story: typeof MINIMAL_STORY_FIXTURE,
  locale = 'en',
  copy = COPY
) {
  return renderWithNextIntl(
    <TooltipProvider>
      <StoryArticle copy={copy} locale={locale} story={story} />
    </TooltipProvider>,
    locale
  );
}

describe('StoryArticle', () => {
  it('shows the authored day with a long month at midnight UTC', () => {
    const date = '2026-04-27T00:00:00Z';
    renderArticle({ ...MINIMAL_STORY_FIXTURE, date });
    expect(screen.getByText('April 27, 2026')).toHaveAttribute(
      'datetime',
      date
    );
  });

  it('renders date, a single h1, share, and narrative paragraphs', () => {
    renderArticle(MINIMAL_STORY_FIXTURE);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: MINIMAL_STORY_FIXTURE.title,
      })
    ).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('button', { name: 'Share' })).toBeInTheDocument();
    expect(
      screen.getByText(
        'Elena Ruiz walks the same irrigation rows her father planted, checking moisture by hand before the afternoon wind picks up.'
      )
    ).toBeInTheDocument();
    expect(screen.queryByText('Author')).not.toBeInTheDocument();
  });

  it('renders the complete editorial arrangement in order', () => {
    const { container } = renderArticle(COMPLETE_STORY_FIXTURE);
    const text = container.textContent ?? '';

    expect(text.indexOf(COMPLETE_STORY_FIXTURE.title)).toBeLessThan(
      text.indexOf(COMPLETE_STORY_FIXTURE.subtitle ?? '')
    );
    expect(text.indexOf('Share')).toBeLessThan(
      text.indexOf('We needed a partner')
    );
    expect(text.indexOf('We needed a partner')).toBeLessThan(
      text.indexOf('Lauren still starts the morning')
    );
    expect(text.indexOf('Lauren still starts the morning')).toBeLessThan(
      text.indexOf('Todd Editorial')
    );
    expect(
      screen.getByRole('img', {
        name: 'Farmer standing among rows of cabbage at the edge of the field',
      })
    ).toBeInTheDocument();
    expect(screen.getByText('Author')).toBeInTheDocument();
  });

  it('keeps quotations and photographs in editorial order', () => {
    const { container } = renderArticle(FLEXIBLE_STORY_FIXTURE);
    const text = container.textContent ?? '';

    expect(text.indexOf('You do not wait for a perfect morning')).toBeLessThan(
      text.indexOf('They changed the irrigation window')
    );
    expect(text.indexOf('They changed the irrigation window')).toBeLessThan(
      text.indexOf('If the water is late')
    );
    expect(text.indexOf('If the water is late')).toBeLessThan(
      text.indexOf('After the wide photograph')
    );

    const images = screen.getAllByRole('img');
    expect(images[0]).toHaveAttribute(
      'alt',
      'Irrigation lines running between vegetable rows at dawn'
    );
    expect(images[1]).toHaveAttribute(
      'alt',
      'Wide view of the farm at first light after the frost'
    );
    expect(images[0]?.closest('figure')).toHaveClass('max-w-[685px]');
    expect(images[1]?.closest('figure')).toHaveClass(
      'max-w-[1124px]',
      'aspect-[1124/630]'
    );
    expect(images[1]?.closest('figure')).not.toHaveClass('max-w-[685px]');
  });

  it('renders headings, lists, and links from Portable Text', () => {
    renderArticle(FLEXIBLE_STORY_FIXTURE);

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'What they wrote down before sunrise',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Walk the youngest leaves first.')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'the morning bulletin' })
    ).toHaveAttribute('href', 'https://example.com/frost-bulletin');
  });

  it('keeps Sanity narrative in English and localizes the publication date', () => {
    renderArticle(COMPLETE_STORY_FIXTURE, 'es', {
      shareLabel: 'Compartir',
      copiedLabel: '¡Copiado!',
      copyFailedLabel: 'No se pudo copiar el enlace.',
      authorLabel: 'Autor',
    });

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).not.toHaveAttribute('lang');
    expect(heading.closest('[lang="en"]')).not.toBeNull();
    expect(screen.getByText('Compartir')).toBeInTheDocument();
    expect(screen.getByText('Autor')).toBeInTheDocument();
    expect(screen.getByText(/marzo/i)).toBeInTheDocument();
  });

  it('uses semantic quotation markup', () => {
    renderArticle(COMPLETE_STORY_FIXTURE);

    expect(screen.getByRole('blockquote')).toHaveTextContent(
      'We needed a partner that was willing to invest resources in helping us try something new.'
    );
    expect(
      screen.getByText('Lauren Valentine, Owner, Forest Edge Farm')
    ).toBeInTheDocument();
  });
});
