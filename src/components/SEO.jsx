import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

const SITE_URL = 'https://whitefiber.in';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
const jsonLdStack = [];

function syncJsonLdScript() {
  const scriptId = 'whitefiber-dynamic-jsonld';
  const activeEntry = jsonLdStack.length > 0 ? jsonLdStack[jsonLdStack.length - 1] : null;
  const latestJson = activeEntry ? activeEntry.json : '';
  let scriptEl = document.getElementById(scriptId);

  if (latestJson) {
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = latestJson;
  } else if (scriptEl) {
    scriptEl.remove();
  }
}

export function SEO({
  title,
  description,
  path = '/',
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt,
  article = null,
  jsonLd = null,
}) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const imageAlt = ogImageAlt || title;

  const schemaPayload = article
    ? {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': `${canonicalUrl}#article`,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        headline: article.headline || title,
        description,
        image: article.image ? [`${SITE_URL}${article.image}`] : [DEFAULT_OG_IMAGE],
        datePublished: article.datePublished,
        dateModified: article.dateModified || article.datePublished,
        author: {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: 'WhiteFiber Industries',
          url: `${SITE_URL}/`,
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: 'WhiteFiber Industries',
          url: `${SITE_URL}/`,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/images/whitefiber-logo.png`,
          },
        },
        articleSection: article.category,
        keywords: article.keywords ? article.keywords.join(', ') : undefined,
      }
    : jsonLd;

  const schemaJson = schemaPayload ? JSON.stringify(schemaPayload) : '';

  useEffect(() => {
    document.head
      .querySelectorAll('[data-static-seo="true"]')
      .forEach((el) => el.remove());
  }, []);

  useEffect(() => {
    if (!schemaJson) {
      syncJsonLdScript();
      return undefined;
    }

    const entry = { json: schemaJson };
    jsonLdStack.push(entry);
    syncJsonLdScript();

    return () => {
      const idx = jsonLdStack.indexOf(entry);
      if (idx !== -1) {
        jsonLdStack.splice(idx, 1);
      }
      syncJsonLdScript();
    };
  }, [schemaJson]);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="WhiteFiber Industries" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:alt" content={imageAlt} />

      {/* Twitter / X Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {article?.datePublished && (
        <meta property="article:published_time" content={article.datePublished} />
      )}
      {article?.dateModified && (
        <meta property="article:modified_time" content={article.dateModified} />
      )}
    </Helmet>
  );
}
