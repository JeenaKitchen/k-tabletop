// What search engines and link previews need to know about a guide post.
// Used by the page itself (src/components/BlogGuidePost.js) and by the build script
// (scripts/generate-blog-seo.js), so both always say the same thing.
// The site address is NOT written here: it comes from src/data/siteConfig.json.

const siteConfig = require('../data/siteConfig.json');

const TYPE_LABEL = {
  food: { en: 'Food Guide', ko: '맛집 가이드' },
  gift: { en: 'Gift Guide', ko: '선물 가이드' },
  shopping: { en: 'Shopping Guide', ko: '쇼핑 가이드' },
  hotel: { en: 'Hotel Guide', ko: '호텔 가이드' },
};

const WORDS = { blog: { en: 'Blog', ko: '블로그' } };
const THUMB_FOLDER = '/images/blog/thumbnail-images/';

const trimSlash = (value) => String(value || '').replace(/\/+$/, '');

// English pages live at /blog/..., Korean pages at /kr/blog/...
const postPath = (slug, lang) => `${lang === 'ko' ? '/kr/blog/' : '/blog/'}${slug}`;
const blogPath = (lang) => (lang === 'ko' ? '/kr/blog' : '/blog');

const buildPostSeo = ({ post, lang, meta = {}, regions = [], languages = ['en'], config = siteConfig }) => {
  const base = trimSlash(config.siteUrl);
  const siteName = config.siteName;
  const region = regions.find((item) => item.id === post.country);
  const city = region && region.cities.find((item) => item.id === post.city);
  const typeLabel = meta.type && TYPE_LABEL[meta.type] ? TYPE_LABEL[meta.type][lang] : '';

  const postTitle = post.title[lang] || post.title.en;
  const description = post.body[lang] || post.body.en;
  const place = [city ? city.name[lang] : '', typeLabel].filter(Boolean).join(' ');
  const title = place ? `${postTitle} – ${place} | ${siteName}` : `${postTitle} | ${siteName}`;

  const canonical = base + postPath(post.slug, lang);
  const alternates = [];
  if (languages.includes('en')) alternates.push({ hreflang: 'en', href: base + postPath(post.slug, 'en') });
  if (languages.includes('ko')) alternates.push({ hreflang: 'ko', href: base + postPath(post.slug, 'ko') });
  if (languages.includes('en')) alternates.push({ hreflang: 'x-default', href: base + postPath(post.slug, 'en') });

  const image = `${base}${THUMB_FOLDER}${encodeURIComponent(post.image)}`;

  const crumbs = [{ name: WORDS.blog[lang], url: base + blogPath(lang) }];
  if (region) crumbs.push({ name: region.name[lang], url: `${base}${blogPath(lang)}?country=${region.id}` });
  if (region && city) {
    crumbs.push({ name: city.name[lang], url: `${base}${blogPath(lang)}?country=${region.id}&city=${city.id}` });
  }
  crumbs.push({ name: postTitle, url: canonical });

  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: postTitle,
    description,
    image: [image],
    inLanguage: lang,
    mainEntityOfPage: canonical,
    author: { '@type': 'Person', name: 'Jeena', url: `${base}/about` },
    publisher: { '@type': 'Organization', name: siteName, logo: { '@type': 'ImageObject', url: `${base}/logo.png` } },
  };
  if (meta.date) article.datePublished = meta.date;
  if (meta.updated || meta.date) article.dateModified = meta.updated || meta.date;

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };

  return {
    title,
    description,
    canonical,
    alternates,
    image,
    siteName,
    postTitle,
    locale: lang === 'ko' ? 'ko_KR' : 'en_US',
    crumbs,
    jsonLd: [article, breadcrumbs],
  };
};

module.exports = { TYPE_LABEL, buildPostSeo, postPath, blogPath, trimSlash };
