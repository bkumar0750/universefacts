import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { buildStructuredDataGraph, resolveRouteSeo } from '../lib/seo/seoConfig';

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

/**
 * Synchronizes route-specific document title, canonical URL, robots directive,
 * Open Graph, Twitter Card tags, and Schema.org JSON-LD graph on navigation.
 */
export const SeoHead: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = resolveRouteSeo(pathname);
    document.title = seo.title;

    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('name', 'robots', seo.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    upsertLinkTag('canonical', seo.canonicalUrl);

    upsertMetaTag('property', 'og:type', seo.ogType);
    upsertMetaTag('property', 'og:site_name', 'Universe Facts');
    upsertMetaTag('property', 'og:url', seo.canonicalUrl);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:image', seo.image);
    upsertMetaTag('property', 'og:image:alt', seo.imageAlt);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:url', seo.canonicalUrl);
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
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
  }, [pathname]);

  return null;
};
