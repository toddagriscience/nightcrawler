// Copyright © Todd Agriscience, Inc. All rights reserved.

/**
 * BCP 47 locale used to present Sanity article timestamps when the site `[locale]` route segment
 * is missing or unrecognised.
 */
export const ARTICLE_DISPLAY_DATE_LOCALE = 'en-GB';

/**
 * BCP 47 locale used to present Sanity article timestamps (news cards, careers listings, article
 * hero, etc.) for each supported site locale.
 *
 * English stays on `en-GB` so the day-first ordering already shipped on article surfaces
 * ("1 June 2026") is unchanged.
 *
 * Values are `string | undefined` on purpose: the lookup key is a raw `[locale]` route segment,
 * which can be any string a visitor types. `noUncheckedIndexedAccess` is off in this project, so
 * spelling the absence out here is what makes the fallback in
 * {@link resolveArticleDisplayDateLocale} type-checked rather than merely correct at runtime.
 */
const ARTICLE_DISPLAY_DATE_LOCALES: Record<string, string | undefined> = {
  en: 'en-GB',
  es: 'es-ES',
};

/**
 * Resolves a site `[locale]` route segment to the BCP 47 locale used to present article dates.
 *
 * @param locale - Site locale segment (`en`, `es`) when known
 * @returns Matching BCP 47 locale, or {@link ARTICLE_DISPLAY_DATE_LOCALE} for unknown input
 */
export function resolveArticleDisplayDateLocale(locale?: string): string {
  return (
    (locale !== undefined ? ARTICLE_DISPLAY_DATE_LOCALES[locale] : undefined) ??
    ARTICLE_DISPLAY_DATE_LOCALE
  );
}

/** Formats the calendar day written in an ISO publication date, independent of reader timezone. */
export function formatContentCardDate(
  dateValue?: string,
  locale?: string,
  month: 'short' | 'long' = 'short'
): string {
  if (
    !dateValue ||
    !/^\d{4}-\d{2}-\d{2}(?:T|$)/.test(dateValue) ||
    Number.isNaN(Date.parse(dateValue))
  )
    return '';
  const day = dateValue.slice(0, 10);
  const date = new Date(day);
  if (date.toISOString().slice(0, 10) !== day) return '';
  const language = resolveArticleDisplayDateLocale(locale);
  return date.toLocaleDateString(language === 'en-GB' ? 'en-US' : language, {
    timeZone: 'UTC',
    month,
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Formats a Sanity article ISO date for list rows and cards (long month, presented in the reader's
 * locale).
 *
 * @param dateValue - ISO date string when present
 * @param locale - Site locale segment; falls back to English when omitted
 * @returns Formatted date or empty string when missing
 */
export function formatArticleListDate(
  dateValue: string | undefined,
  locale?: string
): string {
  const safe = dateValue !== undefined && dateValue.length > 0 ? dateValue : '';
  if (safe.length === 0) return '';
  return new Date(safe).toLocaleDateString(
    resolveArticleDisplayDateLocale(locale),
    {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }
  );
}
