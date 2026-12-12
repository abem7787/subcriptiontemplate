import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { getArticle } from "data/articles";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  LEGAL_NAME,
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  baseStructuredData,
  faqStructuredData,
} from "data/site";

const PRIVATE_PREFIXES = [
  "/admin",
  "/login-page",
  "/register-page",
  "/profile-page",
  "/dashboard",
  "/billing-setup",
  "/subscriptionplan",
  "/subscriptionconfirmation",
  "/checkoutpage",
  "/thankyou",
  "/paymentinfo",
  "/subscription-edits",
];

function upsertMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

function upsertJsonLd(id, data) {
  let element = document.getElementById(id);
  if (!data) {
    if (element) element.remove();
    return;
  }
  if (!element) {
    element = document.createElement("script");
    element.type = "application/ld+json";
    element.id = id;
    document.head.appendChild(element);
  }
  element.textContent = JSON.stringify(data);
}

function articleStructuredData(article, url) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.isoDate,
    dateModified: article.isoDate,
    articleSection: article.category,
    mainEntityOfPage: url,
    author: {
      "@type": "Organization",
      name: LEGAL_NAME,
      url: `${SITE_URL}/`,
    },
    publisher: {
      "@type": "Organization",
      name: LEGAL_NAME,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: OG_IMAGE,
      },
    },
    image: OG_IMAGE,
  };
}

function resolveMeta(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const lowered = path.toLowerCase();
  const isPrivate = PRIVATE_PREFIXES.some(
    (prefix) => lowered === prefix || lowered.startsWith(`${prefix}/`)
  );

  if (isPrivate) {
    return {
      title: SITE_NAME,
      description: HOME_DESCRIPTION,
      canonical: absoluteUrl(path),
      robots: "noindex, nofollow",
      type: "website",
      jsonLd: baseStructuredData(),
      pageJsonLd: null,
    };
  }

  const articleMatch = path.match(/^\/blog\/(\d+)$/);
  if (articleMatch) {
    const article = getArticle(articleMatch[1]);
    if (!article) {
      return {
        title: `Article not found | ${SITE_NAME}`,
        description: "This Right Angle Tech article is not available.",
        canonical: absoluteUrl(path),
        robots: "noindex, follow",
        type: "website",
        jsonLd: baseStructuredData(),
        pageJsonLd: null,
      };
    }
    const url = absoluteUrl(`/blog/${article.id}`);
    return {
      title: `${article.title} | ${SITE_NAME}`,
      description: article.description,
      canonical: url,
      robots: "index, follow",
      type: "article",
      jsonLd: baseStructuredData(),
      pageJsonLd: articleStructuredData(article, url),
    };
  }

  if (path === "/blog") {
    return {
      title: `Insights | ${SITE_NAME}`,
      description:
        "Articles from Right Angle Tech LLC on software, applied machine learning, and practical technology decisions for businesses.",
      canonical: absoluteUrl("/blog"),
      robots: "index, follow",
      type: "website",
      jsonLd: baseStructuredData(),
      pageJsonLd: null,
    };
  }

  return {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    canonical: absoluteUrl("/"),
    robots: "index, follow",
    type: "website",
    jsonLd: baseStructuredData(),
    pageJsonLd: path === "/" ? faqStructuredData() : null,
  };
}

export default function DocumentHead() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const meta = resolveMeta(pathname);
    document.title = meta.title;
    upsertMeta("name", "description", meta.description);
    upsertMeta("name", "robots", meta.robots);
    upsertCanonical(meta.canonical);
    upsertMeta("property", "og:type", meta.type);
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:url", meta.canonical);
    upsertMeta("property", "og:image", OG_IMAGE);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);
    upsertMeta("name", "twitter:image", OG_IMAGE);
    upsertJsonLd("rat-jsonld", meta.jsonLd);
    upsertJsonLd("rat-jsonld-page", meta.pageJsonLd);
  }, [pathname]);

  return null;
}
