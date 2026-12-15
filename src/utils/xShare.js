import { X_HANDLE, absoluteUrl } from "data/site";

const TWEET_LIMIT = 280;
const URL_LENGTH = 23;

export function articleShareText(article) {
  const title = String(article.title || "").trim();
  const excerpt = String(article.excerpt || article.description || "")
    .replace(/\s+/g, " ")
    .trim();
  const full = excerpt ? `${title}\n\n${excerpt}` : title;
  const max = TWEET_LIMIT - URL_LENGTH - 1;
  if (full.length <= max) return full;
  return `${full.slice(0, max - 1).trim()}…`;
}

export function xShareUrl(article) {
  const params = new URLSearchParams({
    text: articleShareText(article),
    url: absoluteUrl(`/blog/${article.id}`),
    via: X_HANDLE.replace(/^@/, ""),
  });
  return `https://x.com/intent/tweet?${params.toString()}`;
}
