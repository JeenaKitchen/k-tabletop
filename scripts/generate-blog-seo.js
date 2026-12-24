// Runs after `npm run build` (see "postbuild" in package.json).
//
// 1. For every guide post that has a text file, writes a ready-made page into the build folder
//    (English: build/blog/<city>/<post>/index.html, Korean: build/kr/blog/<city>/<post>/index.html).
//    The page has the right title, description, canonical address, language links (hreflang),
//    share-preview tags (Open Graph), structured data (JSON-LD) AND the text of the post,
//    so search engines and the link previews of KakaoTalk, Facebook, Slack... can read it
//    without running JavaScript. The app takes over as soon as the page has loaded.
// 2. Writes build/sitemap.xml.
// 3. Writes build/robots.txt with the sitemap address.
//
// The site address comes from src/data/siteConfig.json (change it there, or run scripts/change-domain.js).

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const buildDir = path.join(root, 'build');

// ---- load the project files that are written as ES modules (export const ...) ----
const loadModule = (relativePath) => {
  const code = fs.readFileSync(path.join(root, relativePath), 'utf8');
  const names = [];
  const plain = code.replace(/export const (\w+)/g, (match, name) => {
    names.push(name);
    return `const ${name}`;
  });
  const exports = {};
  new Function('exports', `${plain}\n${names.map((name) => `exports.${name} = ${name};`).join('\n')}`)(exports);
  return exports;
};

const { blogPostList } = loadModule('src/data/blogPostList.js');
const { blogRegions } = loadModule('src/data/blogRegions.js');
const { parseFrontmatter, parseBlocks, parseInline } = loadModule('src/utils/blogMarkdown.js');
const { buildPostSeo, postPath, trimSlash } = require('../src/utils/blogSeo');
const siteConfig = require('../src/data/siteConfig.json');

const base = trimSlash(siteConfig.siteUrl);

if (!fs.existsSync(path.join(buildDir, 'index.html'))) {
  console.log('generate-blog-seo: build/index.html not found, nothing to do');
  process.exit(0);
}
const template = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf8');

const esc = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// ---- text of a post as plain HTML (for crawlers; the app replaces it) ----
const inlineHtml = (text) =>
  parseInline(text)
    .map((token) => {
      if (token.type === 'strong') return `<strong>${esc(token.text)}</strong>`;
      if (token.type === 'em') return `<em>${esc(token.text)}</em>`;
      if (token.type === 'link') return `<a href="${esc(token.href)}">${esc(token.text)}</a>`;
      return esc(token.text);
    })
    .join('');

const blockHtml = (block) => {
  switch (block.type) {
    case 'heading':
      return `<h${block.level}>${inlineHtml(block.text)}</h${block.level}>`;
    case 'paragraph':
      return `<p>${inlineHtml(block.text)}</p>`;
    case 'list': {
      const tag = block.ordered ? 'ol' : 'ul';
      return `<${tag}>${block.items.map((item) => `<li>${inlineHtml(item)}</li>`).join('')}</${tag}>`;
    }
    case 'quote':
      return `<blockquote>${inlineHtml(block.text)}</blockquote>`;
    case 'divider':
      return '<hr />';
    case 'images':
      return block.items
        .map(
          (item) =>
            `<figure><img src="${esc(item.src)}" alt="${esc(item.alt)}" loading="lazy" />${
              item.caption ? `<figcaption>${esc(item.caption)}</figcaption>` : ''
            }</figure>`
        )
        .join('');
    default:
      return '';
  }
};

const LABELS = {
  address: { en: 'Address', ko: '주소' },
  price: { en: 'Price', ko: '가격대' },
  website: { en: 'Website', ko: '웹사이트' },
  instagram: { en: 'Instagram', ko: '인스타그램' },
};

const prerenderHtml = ({ lang, seo, meta, blocks }) => {
  const label = (key) => LABELS[key][lang];
  const facts = [];
  if (meta.address) facts.push(`<li><strong>${label('address')}:</strong> ${esc(meta.address)}</li>`);
  if (meta.price) facts.push(`<li><strong>${label('price')}:</strong> ${esc(meta.price)}</li>`);
  if (meta.website) facts.push(`<li><a href="${esc(meta.website)}">${label('website')}</a></li>`);
  if (meta.instagram) facts.push(`<li><a href="${esc(meta.instagram)}">${label('instagram')}</a></li>`);

  const crumbs = seo.crumbs.map((crumb) => `<a href="${esc(crumb.url)}">${esc(crumb.name)}</a>`).join(' › ');
  const style =
    'max-width:720px;margin:0 auto;padding:100px 16px 48px;font-family:system-ui,sans-serif;line-height:1.7;color:#222';

  return (
    `<div id="seo-prerender" style="${style}">` +
    `<nav>${crumbs}</nav>` +
    `<article><h1>${esc(seo.postTitle)}</h1>` +
    `<p>${esc(seo.description)}</p>` +
    `<img src="${esc(seo.image)}" alt="${esc(seo.postTitle)}" width="440" />` +
    (facts.length ? `<ul>${facts.join('')}</ul>` : '') +
    blocks.map(blockHtml).join('') +
    `</article></div>`
  );
};

// ---- the tags in <head> ----
const headTags = (seo) => {
  const m = (attrs) => `<meta data-rh="true" ${attrs} />`;
  const tags = [
    `<title data-rh="true">${esc(seo.title)}</title>`,
    m(`name="description" content="${esc(seo.description)}"`),
    `<link data-rh="true" rel="canonical" href="${esc(seo.canonical)}" />`,
    ...seo.alternates.map((alt) => `<link rel="alternate" hreflang="${alt.hreflang}" href="${esc(alt.href)}" />`),
    m(`property="og:type" content="article"`),
    m(`property="og:site_name" content="${esc(seo.siteName)}"`),
    m(`property="og:title" content="${esc(seo.title)}"`),
    m(`property="og:description" content="${esc(seo.description)}"`),
    m(`property="og:url" content="${esc(seo.canonical)}"`),
    m(`property="og:image" content="${esc(seo.image)}"`),
    m(`property="og:locale" content="${seo.locale}"`),
    m(`name="twitter:card" content="summary_large_image"`),
    m(`name="twitter:title" content="${esc(seo.title)}"`),
    m(`name="twitter:description" content="${esc(seo.description)}"`),
    m(`name="twitter:image" content="${esc(seo.image)}"`),
    ...seo.jsonLd.map(
      (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
    ),
  ];
  return tags.join('\n    ');
};

// remove the general tags of the home page shell that this page replaces
const stripGeneralTags = (html) =>
  html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>/i, '')
    .replace(/<meta\s+property="og:(?:title|description|image|url|type)"[\s\S]*?\/>/gi, '')
    .replace(/<meta\s+name="twitter:card"[\s\S]*?\/>/i, '');

const writePage = (relativeDir, html) => {
  const dir = path.join(buildDir, relativeDir);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
};

// ---- the posts ----
const readPost = (post, lang) => {
  const file = path.join(root, 'public', 'blog-posts', `${post.slug}.${lang}.md`);
  if (!fs.existsSync(file)) return null;
  const { meta, body } = parseFrontmatter(fs.readFileSync(file, 'utf8'));
  // "draft: true" at the top of a text file = not finished: no ready-made page, not in the sitemap
  if (/^(true|yes)$/i.test(meta.draft || '')) return null;
  return { meta, blocks: parseBlocks(body) };
};

const published = [];
blogPostList
  .filter((post) => post.slug)
  .forEach((post) => {
    const docs = { en: readPost(post, 'en'), ko: readPost(post, 'ko') };
    const languages = ['en', 'ko'].filter((lang) => docs[lang]);
    if (!languages.length) {
      console.log(`generate-blog-seo: skipped ${post.slug} (no text file yet, or marked draft)`);
      return;
    }
    languages.forEach((lang) => {
      const { meta, blocks } = docs[lang];
      const seo = buildPostSeo({ post, lang, meta, regions: blogRegions, languages });
      let html = stripGeneralTags(template);
      html = html.replace(/<html lang="[^"]*"/i, `<html lang="${lang}"`);
      html = html.replace('</head>', `    ${headTags(seo)}\n  </head>`);
      html = html.replace('<div id="root"></div>', `<div id="root"></div>\n    ${prerenderHtml({ lang, seo, meta, blocks })}`);
      writePage(postPath(post.slug, lang).replace(/^\//, ''), html);
    });
    published.push({ post, languages, meta: (docs.en || docs.ko).meta });
    console.log(`generate-blog-seo: ${post.slug} -> ${languages.join(', ')}`);
  });

// ---- sitemap ----
const urlEntry = ({ loc, lastmod, alternates }) =>
  [
    '  <url>',
    `    <loc>${esc(loc)}</loc>`,
    lastmod ? `    <lastmod>${esc(lastmod)}</lastmod>` : '',
    ...(alternates || []).map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${esc(alt.href)}" />`),
    '  </url>',
  ]
    .filter(Boolean)
    .join('\n');

const entries = [];
const pair = (enPath, koPath, lastmod) => {
  const en = base + enPath;
  const ko = base + koPath;
  const alternates = [
    { hreflang: 'en', href: en },
    { hreflang: 'ko', href: ko },
    { hreflang: 'x-default', href: en },
  ];
  entries.push(urlEntry({ loc: en, lastmod, alternates }));
  entries.push(urlEntry({ loc: ko, lastmod, alternates }));
};

pair('/', '/kr');
['/about', '/k-tabletop', '/items', '/blog', '/contact'].forEach((page) => pair(page, `/kr${page}`));

// the recipe post that already exists
try {
  const recipes = fs.readFileSync(path.join(root, 'src/data/favouritesCollectionData.js'), 'utf8');
  const match = recipes.match(/FEATURED_COLLECTION_SLUG\s*=\s*'([^']+)'/);
  if (match) pair(`/blog/${match[1]}`, `/kr/blog/${match[1]}`);
} catch (error) {
  console.log('generate-blog-seo: recipe post not added to the sitemap:', error.message);
}

published.forEach(({ post, languages, meta }) => {
  const lastmod = meta.updated || meta.date || '';
  const alternates = [];
  if (languages.includes('en')) alternates.push({ hreflang: 'en', href: base + postPath(post.slug, 'en') });
  if (languages.includes('ko')) alternates.push({ hreflang: 'ko', href: base + postPath(post.slug, 'ko') });
  if (languages.includes('en')) alternates.push({ hreflang: 'x-default', href: base + postPath(post.slug, 'en') });
  languages.forEach((lang) => entries.push(urlEntry({ loc: base + postPath(post.slug, lang), lastmod, alternates })));
});

fs.writeFileSync(
  path.join(buildDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`
);

// ---- robots.txt ----
const robotsSource = path.join(root, 'public', 'robots.txt');
let robots = fs.existsSync(robotsSource) ? fs.readFileSync(robotsSource, 'utf8') : 'User-agent: *\nAllow: /\n';
robots = /^Sitemap:.*$/im.test(robots)
  ? robots.replace(/^Sitemap:.*$/im, `Sitemap: ${base}/sitemap.xml`)
  : `${robots.trimEnd()}\n\nSitemap: ${base}/sitemap.xml\n`;
fs.writeFileSync(path.join(buildDir, 'robots.txt'), robots);

console.log(`generate-blog-seo: sitemap with ${entries.length} addresses written for ${base}`);
