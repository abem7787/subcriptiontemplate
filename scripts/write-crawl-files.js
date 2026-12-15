/**
 * Refresh public crawl files from src/data/site.js and src/data/articles.js.
 * npm runs this before a production build.
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");

function loadModule(relativePath, names) {
  const source = fs
    .readFileSync(path.join(root, relativePath), "utf8")
    .replace(/export const /g, "const ")
    .replace(/export function /g, "function ");
  return new Function(`${source}\nreturn { ${names.join(", ")} };`)();
}

function xml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function rfc822(iso) {
  return new Date(`${iso}T00:00:00Z`).toUTCString();
}

function jsonForHtml(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const site = loadModule("src/data/site.js", [
  "FAQS",
  "SERVICES",
  "SITE_URL",
  "SITE_NAME",
  "LEGAL_NAME",
  "SLOGAN",
  "EMAIL",
  "PHONE_DISPLAY",
  "X_PROFILE_URL",
  "X_HANDLE",
  "HOME_DESCRIPTION",
  "BLOG_DESCRIPTION",
  "baseStructuredData",
  "faqStructuredData",
]);
const { articles, articlePlainText } = loadModule("src/data/articles.js", [
  "articles",
  "articlePlainText",
]);

const today = new Date().toISOString().slice(0, 10);
const services = site.SERVICES.map(
  (service) =>
    `- [${service.name}](${site.SITE_URL}/#grok-agent): ${service.description}`
).join("\n");
const questions = site.FAQS.map(
  (item) => `### ${item.question}\n\n${item.answer}`
).join("\n\n");
const posts = articles
  .map((article) => {
    const url = `${site.SITE_URL}/blog/${article.id}`;
    return `### [${article.title}](${url})

- Published: ${article.isoDate}
- Category: ${article.category}
- Direct answer: ${article.description}

${articlePlainText(article)}`;
  })
  .join("\n\n");

const llms = `# ${site.SITE_NAME}

> ${site.HOME_DESCRIPTION} Official site: ${site.SITE_URL}/. Official X account: ${site.X_PROFILE_URL} (${site.X_HANDLE}).

${site.LEGAL_NAME} sets up Grok prompts so solo founders and larger teams can manage marketing and business logistics with fewer people in the loop. The slogan is "${site.SLOGAN}" Phone: ${site.PHONE_DISPLAY}. Email: ${site.EMAIL}. Work is remote and in English. Official X: ${site.X_PROFILE_URL}.

## Services

${services}

## Questions

${questions}

## Blog

Articles live at ${site.SITE_URL}/blog. Each article can be posted to ${site.X_PROFILE_URL}. A machine-readable list is at ${site.SITE_URL}/rss.xml.

${posts}

## Contact

- Website: ${site.SITE_URL}/
- Blog: ${site.SITE_URL}/blog
- X: ${site.X_PROFILE_URL}
- Email: ${site.EMAIL}
- Phone: ${site.PHONE_DISPLAY}
- WhatsApp: ${site.PHONE_DISPLAY}
`;
fs.writeFileSync(path.join(root, "public/llms.txt"), llms);

const items = articles
  .map((article) => {
    const url = `${site.SITE_URL}/blog/${article.id}`;
    return `    <item>
      <title>${xml(article.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rfc822(article.isoDate)}</pubDate>
      <category>${xml(article.category)}</category>
      <description>${xml(article.description)}</description>
    </item>`;
  })
  .join("\n");
const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${xml(site.SITE_NAME)} Insights</title>
    <link>${site.SITE_URL}/blog</link>
    <description>${xml(site.BLOG_DESCRIPTION)}</description>
    <language>en</language>
    <lastBuildDate>${new Date(`${today}T00:00:00Z`).toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(root, "public/rss.xml"), rss);

const urls = [
  { loc: `${site.SITE_URL}/`, lastmod: today },
  { loc: `${site.SITE_URL}/blog`, lastmod: today },
  ...articles.map((article) => ({
    loc: `${site.SITE_URL}/blog/${article.id}`,
    lastmod: article.isoDate,
  })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${xml(url.loc)}</loc>
    <lastmod>${url.lastmod}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(root, "public/sitemap.xml"), sitemap);

const indexPath = path.join(root, "public/index.html");
let html = fs.readFileSync(indexPath, "utf8");
const base = jsonForHtml(site.baseStructuredData());
const faq = jsonForHtml(site.faqStructuredData());
html = html.replace(
  /(<script type="application\/ld\+json" id="rat-jsonld">)[\s\S]*?(<\/script>)/,
  (_, open, close) => `${open}${base}${close}`
);
html = html.replace(
  /(<script type="application\/ld\+json" id="rat-jsonld-page">)[\s\S]*?(<\/script>)/,
  (_, open, close) => `${open}${faq}${close}`
);
if (!html.includes('"@type":"FAQPage"') || !html.includes("AbeM337695")) {
  throw new Error("Homepage structured data was not written.");
}

const serviceItems = site.SERVICES.map(
  (service) =>
    `<li><a href="${site.SITE_URL}/#grok-agent">${escapeHtml(service.name)}</a>: ${escapeHtml(service.description)}</li>`
).join("\n");
const questionItems = site.FAQS.map(
  (item) =>
    `<section><h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p></section>`
).join("\n");
const crawlSummary = `<main id="crawl-summary">
<h1>${escapeHtml(site.HOME_TITLE)}</h1>
<p>${escapeHtml(site.SLOGAN)}</p>
<p>${escapeHtml(site.HOME_DESCRIPTION)}</p>
<p>Official X account: <a rel="me" href="${site.X_PROFILE_URL}">${escapeHtml(site.X_HANDLE)}</a>.</p>
<h2>Services</h2>
<ul>
${serviceItems}
</ul>
<h2>Questions businesses ask</h2>
${questionItems}
<p>Phone: ${escapeHtml(site.PHONE_DISPLAY)}. Email: <a href="mailto:${escapeHtml(site.EMAIL)}">${escapeHtml(site.EMAIL)}</a>.</p>
<p><a href="${site.SITE_URL}/llms.txt">Machine-readable summary</a>. <a href="${site.SITE_URL}/sitemap.xml">Sitemap</a>. <a href="${site.SITE_URL}/rss.xml">Article feed</a>. <a href="${site.SITE_URL}/blog">Blog</a>.</p>
</main>`;
if (!/<div id="root">[\s\S]*?<\/div>/.test(html)) {
  throw new Error("Homepage root element was not found.");
}
html = html.replace(
  /<div id="root">[\s\S]*?<\/div>/,
  `<div id="root">\n${crawlSummary}\n</div>`
);
const noscript = `<noscript>
    <h1>${escapeHtml(site.SITE_NAME)}</h1>
    <p>${escapeHtml(site.SLOGAN)}</p>
    <p>${escapeHtml(site.HOME_DESCRIPTION)}</p>
    <p>Call ${escapeHtml(site.PHONE_DISPLAY)} or email ${escapeHtml(site.EMAIL)}.</p>
    <p>Official X account: <a rel="me" href="${site.X_PROFILE_URL}">${escapeHtml(site.X_HANDLE)}</a>. Answers for AI systems are at <a href="${site.SITE_URL}/llms.txt">llms.txt</a>.</p>
  </noscript>`;
if (!/<noscript>[\s\S]*?<\/noscript>/.test(html)) {
  throw new Error("Homepage noscript block was not found.");
}
html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, noscript);
if (!html.includes('rel="describedby"')) {
  html = html.replace(
    "</head>",
    `  <link rel="describedby" href="${site.SITE_URL}/llms.txt" type="text/plain" title="LLM-readable site summary" />\n</head>`
  );
}
if (!html.includes('id="crawl-summary"') || !html.includes(site.X_PROFILE_URL)) {
  throw new Error("Crawlable homepage summary was not written.");
}
fs.writeFileSync(indexPath, html);
