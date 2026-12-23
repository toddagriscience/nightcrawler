// Copyright © Todd Agriscience, Inc. All rights reserved.

import { describe, expect, it } from 'vitest';
import {
  ARTICLE_DISPLAY_DATE_LOCALE,
  formatArticleListDate,
  formatContentCardDate,
  resolveArticleDisplayDateLocale,
} from './article-display-dates';

// Midday UTC so the assertions hold whatever timezone offset the runner sits on.
const JUNE_FIRST = '2026-06-01T12:00:00.000Z';

describe('formatContentCardDate', () => {
  it.each([
    '2026-04-27T00:00:00Z',
    '2026-04-27T00:01:00+14:00',
    '2026-04-27T23:59:59-11:00',
    '2026-04-27',
  ])('keeps card and Story header dates aligned for %s', (value) => {
    expect(formatContentCardDate(value, 'en')).toBe('Apr 27, 2026');
    expect(formatContentCardDate(value, 'en', 'long')).toBe('April 27, 2026');
    expect(formatContentCardDate(value, 'es')).toBe('27 abr 2026');
    expect(formatContentCardDate(value, 'es', 'long')).toBe(
      '27 de abril de 2026'
    );
  });

  it('keeps the authored calendar day across timezone boundaries', () => {
    expect(formatContentCardDate('2026-04-27T00:00:00Z', 'en')).toBe(
      'Apr 27, 2026'
    );
    expect(formatContentCardDate('2026-04-01T00:15:00+09:00')).toBe(
      'Apr 1, 2026'
    );
    expect(formatContentCardDate('2026-04-01', 'unknown')).toBe('Apr 1, 2026');
  });

  it('uses Spanish month names and ordering', () => {
    expect(formatContentCardDate('2026-04-27', 'es')).toBe('27 abr 2026');
  });

  it.each([undefined, '', 'invalid', '2026-02-30', '2026-04-01Tbad'])(
    'omits %s',
    (value) => {
      expect(formatContentCardDate(value)).toBe('');
    }
  );
});

describe('resolveArticleDisplayDateLocale', () => {
  it('maps each supported site locale to its display locale', () => {
    expect(resolveArticleDisplayDateLocale('en')).toBe('en-GB');
    expect(resolveArticleDisplayDateLocale('es')).toBe('es-ES');
  });

  it('falls back to English for missing or unknown locales', () => {
    expect(resolveArticleDisplayDateLocale()).toBe(ARTICLE_DISPLAY_DATE_LOCALE);
    expect(resolveArticleDisplayDateLocale('fr')).toBe(
      ARTICLE_DISPLAY_DATE_LOCALE
    );
  });
});

describe('formatArticleListDate', () => {
  it('keeps the day-first English wording', () => {
    expect(formatArticleListDate(JUNE_FIRST, 'en')).toBe('1 June 2026');
  });

  it('localizes the month and its connectors in Spanish', () => {
    expect(formatArticleListDate(JUNE_FIRST, 'es')).toBe('1 de junio de 2026');
  });

  it('formats in English when no locale is supplied', () => {
    expect(formatArticleListDate(JUNE_FIRST)).toBe('1 June 2026');
  });

  it('returns an empty string when the article carries no date', () => {
    expect(formatArticleListDate(undefined, 'es')).toBe('');
    expect(formatArticleListDate('', 'es')).toBe('');
  });
});
