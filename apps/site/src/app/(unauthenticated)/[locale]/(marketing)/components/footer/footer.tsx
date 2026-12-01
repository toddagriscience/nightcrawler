// Copyright © Todd Agriscience, Inc. All rights reserved.

'use client';

import CookiePreferencesModal from '@/components/common/cookie-preferences-modal/cookie-preferences-modal';
import SocialLinks from '@/components/common/social-links/social-links';
import ToddHeader from '@/components/common/wordmark/todd-wordmark';
import { Link } from '@/i18n/config';
import { localizePathname } from '@/i18n/locale-path';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

/**
 * Footer component
 * @returns {JSX.Element} - The footer component
 */
const Footer = () => {
  const locale = useLocale();
  const t = useTranslations('footer');
  const tCookiePreferences = useTranslations('cookiePreferences');

  const footerColumns = [
    {
      groups: [
        {
          title: t('sections.research'),
          links: [
            { href: '/research', label: t('links.researchOverview') },
            { href: '/research/index', label: t('links.researchIndex') },
          ],
        },
        {
          title: t('sections.products'),
          links: [
            { href: '/index/introducing-iris', label: t('links.iris') },
            { href: '/varieties', label: t('links.genetics') },
          ],
        },
      ],
    },
    {
      groups: [
        {
          title: t('sections.company'),
          links: [
            { href: '/about', label: t('links.about') },
            { href: '/careers', label: t('links.careers') },
            { href: '/news', label: t('links.news') },
            { href: '/stories', label: t('links.stories') },
          ],
        },
      ],
    },
    {
      groups: [
        {
          title: t('sections.termsAndPolicies'),
          links: [
            { href: '/terms', label: t('links.terms') },
            { href: '/privacy', label: t('links.privacy') },
            { href: '/accessibility', label: t('links.accessibility') },
            { href: '/legal', label: t('links.legal') },
          ],
        },
      ],
    },
  ];

  const currentYear = new Date().getFullYear();

  const pathname = usePathname() || '/';
  const [langOpen, setLangOpen] = useState(false);
  const [pendingLocale, setPendingLocale] = useState<string | null>(null);
  const currentLanguageLabel = locale === 'es' ? 'Español' : 'English';

  const trimPath = (p: string) => p.replace(/\/+$/, '') || '/';

  const handleLocaleChange = (newLocale: string) => {
    setLangOpen(false);
    if (
      trimPath(localizePathname(pathname, newLocale)) === trimPath(pathname)
    ) {
      return;
    }
    setPendingLocale(newLocale);
  };

  useEffect(() => {
    if (!pendingLocale) return;
    document.cookie = `NEXT_LOCALE=${pendingLocale};path=/;max-age=31536000`;
    window.location.assign(localizePathname(pathname, pendingLocale));
  }, [pendingLocale, pathname]);

  return (
    <footer className="bg-background text-foreground font-normal mt-8 mb-8 px-4 py-10 sm:mb-0 md:px-6 lg:px-12 xl:px-18">
      <div className="flex flex-col md:flex-row">
        <div className="flex w-full flex-col justify-between md:mb-16 md:flex-row">
          <ToddHeader className="md:text-4xl lg:text-5xl" localeAware />
          <div className="grid grid-cols-1 gap-y-8 max-md:mt-8 md:ml-auto md:mr-20 md:grid-cols-3 md:gap-x-16">
            {footerColumns.map((column, index) => (
              <div
                key={column.groups[0].title}
                className={`flex flex-col gap-10${index === 0 ? ' lg:-ml-12' : ''}`}
              >
                {column.groups.map((group) => (
                  <div key={group.title} className="flex flex-col gap-4">
                    <h2 className="text-[15px] font-normal text-foreground/50">
                      {group.title}
                    </h2>
                    {group.links.map((val) => (
                      <Link
                        key={val.href}
                        href={val.href}
                        locale={locale}
                        className="text-[15px] font-normal"
                      >
                        <span className="link text-underline-left text-underline-left-black text-black">
                          {val.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="-mx-4 mt-8 flex flex-col gap-6 border-t-[1.5px] border-foreground/10 px-4 pt-6 md:-mx-6 md:flex-row md:items-center md:justify-between md:px-6 lg:-mx-12 lg:px-12 xl:-mx-18 xl:px-18">
        <div className="flex flex-col text-[15px] font-normal md:flex-row md:items-center md:gap-10">
          <p className="text-[15px] font-normal">
            Todd Agriscience © {currentYear}
          </p>
          <CookiePreferencesModal
            trigger={
              <span className="text-[15px] font-normal underline underline-offset-4">
                {tCookiePreferences('manageCookies')}
              </span>
            }
          />
        </div>
        <div className="flex flex-wrap items-center gap-8 md:justify-end">
          {/* `contents` keeps the icons as direct children of this flex row so
              they share its `gap-8` with the language switcher. */}
          <SocialLinks
            platforms={['instagram', 'linkedin', 'x', 'youtube']}
            className="contents"
          />
          <div className="relative inline-flex">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={langOpen}
              onClick={() => setLangOpen(!langOpen)}
              className="flex flex-row items-center gap-3 text-[15px] font-normal cursor-pointer focus:outline-none focus:ring-0 md:gap-6"
              aria-label="Change language"
            >
              <span className="text-[15px] font-normal">
                {currentLanguageLabel}
              </span>
              <span className="text-[15px] font-normal text-foreground/50">
                {t('location')}
              </span>
            </button>

            {langOpen && (
              <>
                <button
                  type="button"
                  aria-label="Close menu"
                  className="fixed inset-0 z-10"
                  onClick={() => setLangOpen(false)}
                />
                <div
                  role="menu"
                  className="absolute right-0 bottom-full mb-2 w-40 rounded bg-white p-1 text-black shadow-lg z-20"
                >
                  <button
                    onClick={() => handleLocaleChange('en')}
                    className="block w-full px-3 py-2 text-left text-sm font-normal cursor-pointer hover:bg-gray-100"
                    role="menuitem"
                  >
                    English
                  </button>
                  <button
                    onClick={() => handleLocaleChange('es')}
                    className="block w-full px-3 py-2 text-left text-sm font-normal cursor-pointer hover:bg-gray-100"
                    role="menuitem"
                  >
                    Español
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
