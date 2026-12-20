import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { buildStructuredDataGraph, resolveRouteSeo } from '../lib/seo/seoConfig';
import { SUPPORTED_LANGUAGES, getLanguageMeta, normalizeLanguageCode } from '../i18n/languages';

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string): void {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertAlternateLink(hreflang: string, href: string): void {
  let el = document.head.querySelector(
    `link[rel="alternate"][hreflang="${hreflang}"]`,
  ) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'alternate');
    el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Synchronizes route-specific document title, canonical URL, hreflang alternates,
 * Open Graph locale, Twitter Card tags, and Schema.org JSON-LD graph on navigation
 * and active language changes.
 */
export const SeoHead: React.FC = () => {
  const { pathname } = useLocation();
  const { i18n, t } = useTranslation([
    'common',
    'homepage',
    'earth',
    'planets',
    'solar-system',
    'species',
    'deep-space',
    'black-holes',
    'missions',
    'evolution',
    'facts',
    'about',
    'contact',
  ]);
  const activeLang = normalizeLanguageCode(i18n.resolvedLanguage || i18n.language);

  useEffect(() => {
    const seo = resolveRouteSeo(pathname);
    const meta = getLanguageMeta(activeLang);

    let localizedTitle = seo.title;
    let localizedDescription = seo.description;

    if (activeLang !== 'en') {
      const routeTitleMap: Record<string, { titleKey: string; descKey: string }> = {
        '/': { titleKey: 'homepage:hero.title', descKey: 'homepage:hero.subtitle' },
        '/earth': { titleKey: 'earth:title', descKey: 'earth:subtitle' },
        '/planets': { titleKey: 'planets:title', descKey: 'planets:subtitle' },
        '/solar-system': { titleKey: 'solar-system:title', descKey: 'solar-system:subtitle' },
        '/species': { titleKey: 'species:title', descKey: 'species:subtitle' },
        '/universe': { titleKey: 'deep-space:universe.title', descKey: 'deep-space:universe.subtitle' },
        '/galaxies': { titleKey: 'deep-space:galaxies.title', descKey: 'deep-space:galaxies.subtitle' },
        '/stars': { titleKey: 'deep-space:stars.title', descKey: 'deep-space:stars.subtitle' },
        '/nebulae': { titleKey: 'deep-space:nebulae.title', descKey: 'deep-space:nebulae.subtitle' },
        '/exoplanets': { titleKey: 'deep-space:exoplanets.title', descKey: 'deep-space:exoplanets.subtitle' },
        '/moons': { titleKey: 'deep-space:moons.title', descKey: 'deep-space:moons.subtitle' },
        '/multiverse': { titleKey: 'deep-space:multiverse.title', descKey: 'deep-space:multiverse.subtitle' },
        '/timeline': { titleKey: 'deep-space:timeline.title', descKey: 'deep-space:timeline.subtitle' },
        '/black-holes': { titleKey: 'black-holes:title', descKey: 'black-holes:subtitle' },
        '/missions': { titleKey: 'missions:title', descKey: 'missions:subtitle' },
        '/evolution': { titleKey: 'evolution:title', descKey: 'evolution:subtitle' },
        '/evolution-of-everything': { titleKey: 'evolution:story.title', descKey: 'evolution:story.subtitle' },
        '/facts': { titleKey: 'facts:title', descKey: 'facts:subtitle' },
        '/planet-compare': { titleKey: 'planets:compare.title', descKey: 'planets:compare.subtitle' },
        '/about': { titleKey: 'about:title', descKey: 'about:subtitle' },
        '/contact': { titleKey: 'contact:title', descKey: 'contact:subtitle' },
      };

      const entry = routeTitleMap[pathname];
      if (entry) {
        const translatedTitle = t(entry.titleKey, { defaultValue: '' });
        const translatedDesc = t(entry.descKey, { defaultValue: '' });
        if (translatedTitle) {
          localizedTitle = `${translatedTitle} | UniverseFacts`;
        }
        if (translatedDesc) {
          localizedDescription = translatedDesc;
        }
      }
    }

    document.title = localizedTitle;

    upsertMetaTag('name', 'description', localizedDescription);
    upsertMetaTag('name', 'robots', seo.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    upsertLinkTag('canonical', seo.canonicalUrl);

    if (!seo.noindex) {
      for (const lang of SUPPORTED_LANGUAGES) {
        const href = lang.code === 'en' ? seo.canonicalUrl : `${seo.canonicalUrl}?lng=${lang.code}`;
        upsertAlternateLink(lang.hreflang, href);
      }
      upsertAlternateLink('x-default', seo.canonicalUrl);
    }

    upsertMetaTag('property', 'og:type', seo.ogType);
    upsertMetaTag('property', 'og:locale', meta.ogLocale);
    upsertMetaTag('property', 'og:site_name', 'Universe Facts');
    upsertMetaTag('property', 'og:url', seo.canonicalUrl);
    upsertMetaTag('property', 'og:title', localizedTitle);
    upsertMetaTag('property', 'og:description', localizedDescription);
    upsertMetaTag('property', 'og:image', seo.image);
    upsertMetaTag('property', 'og:image:alt', seo.imageAlt);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:url', seo.canonicalUrl);
    upsertMetaTag('name', 'twitter:title', localizedTitle);
    upsertMetaTag('name', 'twitter:description', localizedDescription);
    upsertMetaTag('name', 'twitter:image', seo.image);

    const verificationToken = (import.meta.env.VITE_GSC_VERIFICATION as string | undefined)?.trim();
    if (verificationToken) {
      upsertMetaTag('name', 'google-site-verification', verificationToken);
    }

    const scriptId = 'uf-structured-data';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(buildStructuredDataGraph(seo));
  }, [pathname, activeLang, t]);

  return null;
};
