import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { articlePlainText, articles, getArticle } from "data/articles";
import {
  BLOG_DESCRIPTION,
  HOME_DESCRIPTION,
  HOME_TITLE,
  LEGAL_NAME,
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SITE_NAME,
  SITE_URL,
  X_HANDLE,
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

function removeMeta(attribute, key) {
  const element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (element) element.remove();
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

function breadcrumbList(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function blogPosting(article, url) {
  return {
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    articleBody: articlePlainText(article),
    datePublished: article.isoDate,
    dateModified: article.isoDate,
    inLanguage: "en",
    articleSection: article.category,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: {
      "@type": "Organization",
      name: LEGAL_NAME,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: OG_IMAGE,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
      },
    },
    image: {
      "@type": "ImageObject",
      url: OG_IMAGE,
      width: OG_IMAGE_WIDTH,
      height: OG_IMAGE_HEIGHT,
    },
    isPartOf: { "@id": `${SITE_URL}/blog#blog` },
  };
}

function articleStructuredData(article, url) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([
        { name: "Home", url: `${SITE_URL}/` },
        { name: "Blog", url: absoluteUrl("/blog") },
        { name: article.title, url },
      ]),
      blogPosting(article, url),
    ],
  };
}

function blogStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([
        { name: "Home", url: `${SITE_URL}/` },
        { name: "Blog", url: absoluteUrl("/blog") },
      ]),
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        name: "Right Angle Insights",
        description: BLOG_DESCRIPTION,
        url: absoluteUrl("/blog"),
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#organization` },
        blogPost: articles.map((article) => ({
          "@type": "BlogPosting",
          headline: article.title,
          description: article.description,
          datePublished: article.isoDate,
          url: absoluteUrl(`/blog/${article.id}`),
          author: { "@id": `${SITE_URL}/#organization` },
        })),
      },
    ],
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
      publishedTime: article.isoDate,
      section: article.category,
      jsonLd: baseStructuredData(),
      pageJsonLd: articleStructuredData(article, url),
    };
  }

  if (path === "/blog") {
    return {
      title: `Insights | ${SITE_NAME}`,
      description: BLOG_DESCRIPTION,
      canonical: absoluteUrl("/blog"),
      robots: "index, follow",
      type: "website",
      jsonLd: baseStructuredData(),
      pageJsonLd: blogStructuredData(),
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
    upsertMeta("property", "og:locale", "en_US");
    upsertMeta("property", "og:image:alt", OG_IMAGE_ALT);
    upsertMeta("property", "og:image:width", String(OG_IMAGE_WIDTH));
    upsertMeta("property", "og:image:height", String(OG_IMAGE_HEIGHT));
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:site", X_HANDLE);
    upsertMeta("name", "twitter:creator", X_HANDLE);
    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);
    upsertMeta("name", "twitter:image", OG_IMAGE);
    upsertMeta("name", "twitter:image:alt", OG_IMAGE_ALT);
    if (meta.publishedTime) {
      upsertMeta("property", "article:published_time", meta.publishedTime);
      upsertMeta("property", "article:modified_time", meta.publishedTime);
      upsertMeta("property", "article:section", meta.section || "");
    } else {
      removeMeta("property", "article:published_time");
      removeMeta("property", "article:modified_time");
      removeMeta("property", "article:section");
    }
    upsertJsonLd("rat-jsonld", meta.jsonLd);
    upsertJsonLd("rat-jsonld-page", meta.pageJsonLd);
  }, [pathname]);

  return null;
}
