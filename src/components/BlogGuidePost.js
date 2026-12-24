import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import './BlogGuidePost.css';
import { useTranslation } from '../hooks/useTranslation';
import { blogRegions } from '../data/blogRegions';
import { blogPostList } from '../data/blogPostList';
import { PostCard } from './BlogPostList';
import BlogMarkdown from './BlogMarkdown';
import BlogPartnershipSection from './BlogPartnershipSection';
import { getPlaces, looksLikeHtml, parseBlocks, parseFrontmatter } from '../utils/blogMarkdown';
import { TYPE_LABEL, buildPostSeo } from '../utils/blogSeo';

// Pictures: public/images/blog/thumbnail-images/ (the card and the big picture on the left)
const THUMB_FOLDER = '/images/blog/thumbnail-images/';
// Text: public/blog-posts/<city>/<post>.en.md and .ko.md

const TEXT = {
  blog: { en: 'Blog', ko: '블로그' },
  address: { en: 'Address', ko: '주소' },
  price: { en: 'Price', ko: '가격대' },
  hours: { en: 'Hours', ko: '영업시간' },
  visited: { en: 'Visited', ko: '방문' },
  website: { en: 'Website', ko: '웹사이트' },
  instagram: { en: 'Instagram', ko: '인스타그램' },
  openMap: { en: 'Open in Google Maps', ko: 'Google 지도에서 열기' },
  copyAddress: { en: 'Copy address', ko: '주소 복사' },
  share: { en: 'Share', ko: '공유하기' },
  linkCopied: { en: 'Link copied', ko: '링크가 복사됐어요' },
  addressCopied: { en: 'Address copied', ko: '주소가 복사됐어요' },
  loading: { en: 'Loading…', ko: '불러오는 중…' },
  soon: { en: 'More details coming soon.', ko: '자세한 이야기는 곧 올라와요.' },
  more: { en: 'More in', ko: '더 보기:' },
  infoLabel: { en: 'Details', ko: '정보' },
};

const fetchText = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    const text = await response.text();
    return looksLikeHtml(text) ? null : text;
  } catch (error) {
    return null;
  }
};

const CopyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V6a2 2 0 0 1 2-2h9" />
  </svg>
);

const ShareIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M12 3v12" />
    <path d="m7 8 5-5 5 5" />
    <path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
  </svg>
);

const BlogGuidePost = ({ post }) => {
  const { currentLanguage } = useTranslation('common');
  const lang = currentLanguage === 'ko' ? 'ko' : 'en';
  const blogBase = lang === 'ko' ? '/kr/blog' : '/blog';
  const location = useLocation();
  const isKoreanRoute = location.pathname.startsWith('/kr/');

  const [doc, setDoc] = useState({ status: 'loading', meta: {}, blocks: [] });
  const [toast, setToast] = useState({ text: '', visible: false });
  const noticeTimer = useRef(null);

  // Read the text file for the current language (English is the fallback)
  useEffect(() => {
    let cancelled = false;
    setDoc({ status: 'loading', meta: {}, blocks: [] });
    (async () => {
      const source =
        (await fetchText(`/blog-posts/${post.slug}.${lang}.md`)) ||
        (lang !== 'en' ? await fetchText(`/blog-posts/${post.slug}.en.md`) : null);
      if (cancelled) return;
      if (source === null) {
        setDoc({ status: 'missing', meta: {}, blocks: [] });
        return;
      }
      const { meta, body } = parseFrontmatter(source);
      setDoc({ status: 'ready', meta, blocks: parseBlocks(body) });
    })();
    return () => {
      cancelled = true;
    };
  }, [post.slug, lang]);

  useEffect(() => () => clearTimeout(noticeTimer.current), []);

  // The ready-made copy of the text that the build puts under the app (for search engines) is not needed any more
  useEffect(() => {
    const copy = document.getElementById('seo-prerender');
    if (copy) copy.remove();
  }, []);

  const region = blogRegions.find((item) => item.id === post.country);
  const city = region && region.cities.find((item) => item.id === post.city);
  const title = post.title[lang] || post.title.en;
  const summary = post.body[lang] || post.body.en;
  const { meta } = doc;
  const typeName = meta.type && TYPE_LABEL[meta.type] ? TYPE_LABEL[meta.type][lang] : '';
  // "Food Guide" or, with a "category:" line in the text file, "Food Guide · Dessert"
  const typeLabel = typeName && meta.category ? `${typeName} · ${meta.category}` : typeName;
  const places = getPlaces(meta);

  // Google Maps link: the one in the file, or a search link. Not for mainland China (Google Maps does not
  // work well there), but Hong Kong and Macau are fine. The copy-address icon stays for all of China.
  const isChina = post.country === 'china';
  const mapAllowed = !isChina || ['hong-kong', 'macau'].includes(post.city);
  const mapFor = (place) =>
    place.map ||
    (place.address && mapAllowed
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.address)}`
      : '');

  const related = useMemo(
    () => blogPostList.filter((item) => item.city === post.city && item.id !== post.id).slice(0, 4),
    [post.city, post.id]
  );

  // A small message at the bottom of the screen ("Link copied")
  const flash = (message) => {
    setToast({ text: message, visible: true });
    clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setToast((prev) => ({ ...prev, visible: false })), 2500);
  };

  const copyText = async (text, message) => {
    try {
      await navigator.clipboard.writeText(text);
      flash(message);
    } catch (error) {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        flash(message);
      } catch (copyError) {
        /* nothing else to try */
      }
      document.body.removeChild(area);
    }
  };

  const handleShare = async () => {
    const url = window.location.href.split('#')[0];
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text: summary, url });
      } catch (error) {
        /* closed without sharing */
      }
      return;
    }
    copyText(url, TEXT.linkCopied[lang]);
  };

  const image = `${THUMB_FOLDER}${encodeURIComponent(post.image)}`;

  // Title, description, canonical address and share preview (the build script writes the same into the page)
  const seo = buildPostSeo({ post, lang, meta, regions: blogRegions });
  const canonical = isKoreanRoute ? buildPostSeo({ post, lang: 'ko', meta, regions: blogRegions }).canonical : seo.canonical;

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content={seo.siteName} />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={seo.image} />
        <meta property="og:locale" content={seo.locale} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content={seo.image} />
        {(doc.status === 'missing' || /^(true|yes)$/i.test(meta.draft || '')) && <meta name="robots" content="noindex" />}
      </Helmet>

      <article className="blog-guide">
        <div className="blog-guide__inner">
          <div className="blog-guide__column">
            <nav className="blog-guide__crumbs" aria-label="Breadcrumb">
              <Link to={`${blogBase}#blog-posts`}>{TEXT.blog[lang]}</Link>
              {region && (
                <>
                  <span aria-hidden="true">›</span>
                  <Link to={`${blogBase}?country=${region.id}#blog-posts`}>{region.name[lang]}</Link>
                </>
              )}
              {region && city && (
                <>
                  <span aria-hidden="true">›</span>
                  <Link to={`${blogBase}?country=${region.id}&city=${city.id}#blog-posts`}>{city.name[lang]}</Link>
                </>
              )}
            </nav>

            <header className="blog-guide__hero">
              <div className="blog-guide__photo">
                <img src={image} alt={title} />
              </div>

              <div className="blog-guide__summary">
                {(typeLabel || doc.status === 'loading') && (
                  <span
                    className={`blog-guide__label${typeLabel ? '' : ' is-pending'}`}
                    aria-hidden={typeLabel ? undefined : true}
                  >
                    {typeLabel || '\u00A0'}
                  </span>
                )}
                <div className="blog-guide__title-row">
                  <h1 className={`blog-guide__title${title.length > 30 ? ' blog-guide__title--long' : ''}`}>{title}</h1>
                  <button
                    type="button"
                    className="blog-guide__icon-button"
                    aria-label={TEXT.share[lang]}
                    title={TEXT.share[lang]}
                    onClick={handleShare}
                  >
                    <ShareIcon />
                  </button>
                </div>
                <p className="blog-guide__lead">{summary}</p>

                <section className="blog-guide__box" aria-label={TEXT.infoLabel[lang]}>
                  {places.map((place, placeIndex) => {
                    const mapUrl = mapFor(place);
                    return (
                      <div className="blog-guide__place" key={placeIndex}>
                        {places.length > 1 && place.name && <h2 className="blog-guide__place-name">{place.name}</h2>}

                        <dl className="blog-guide__facts">
                          {place.address && (
                            <div className="blog-guide__fact">
                              <dt>{TEXT.address[lang]}</dt>
                              <dd>
                                <div className="blog-guide__address">
                                  <span>
                                    {place.address}
                                    {mapUrl && (
                                      <a className="blog-guide__map" href={mapUrl} target="_blank" rel="noopener noreferrer">
                                        {TEXT.openMap[lang]} ↗
                                      </a>
                                    )}
                                  </span>
                                  {isChina && (
                                    <button
                                      type="button"
                                      className="blog-guide__icon-button"
                                      aria-label={TEXT.copyAddress[lang]}
                                      title={TEXT.copyAddress[lang]}
                                      onClick={() => copyText(place.address, TEXT.addressCopied[lang])}
                                    >
                                      <CopyIcon />
                                    </button>
                                  )}
                                </div>
                              </dd>
                            </div>
                          )}
                          {place.price && (
                            <div className="blog-guide__fact">
                              <dt>{TEXT.price[lang]}</dt>
                              <dd>{place.price}</dd>
                            </div>
                          )}
                          {place.hours && (
                            <div className="blog-guide__fact">
                              <dt>{TEXT.hours[lang]}</dt>
                              <dd>{place.hours}</dd>
                            </div>
                          )}
                          {place.visited && (
                            <div className="blog-guide__fact">
                              <dt>{TEXT.visited[lang]}</dt>
                              <dd>{place.visited}</dd>
                            </div>
                          )}
                        </dl>

                        {(place.website || place.instagram) && (
                          <div className="blog-guide__links">
                            {place.website && (
                              <a href={place.website} target="_blank" rel="noopener noreferrer">
                                {TEXT.website[lang]}
                              </a>
                            )}
                            {place.instagram && (
                              <a href={place.instagram} target="_blank" rel="noopener noreferrer">
                                {TEXT.instagram[lang]}
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </section>
              </div>
            </header>

            <div className="blog-guide__body">
              {doc.status === 'loading' && <p className="guide-p guide-muted">{TEXT.loading[lang]}</p>}
              {doc.status === 'missing' && <p className="guide-p guide-muted">{TEXT.soon[lang]}</p>}
              {doc.status === 'ready' && <BlogMarkdown blocks={doc.blocks} />}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="blog-posts blog-guide__related" aria-labelledby="blog-guide-related-title">
            <div className="blog-posts__inner">
              <h2 id="blog-guide-related-title" className="blog-guide__related-title">
                {lang === 'ko' ? `${city ? city.name.ko : ''}의 다른 글` : `${TEXT.more.en} ${city ? city.name.en : ''}`}
              </h2>
              <ul className="blog-posts__grid">
                {related.map((item) => (
                  <PostCard key={item.id} post={item} lang={lang} blogBase={blogBase} />
                ))}
              </ul>
            </div>
          </section>
        )}
      </article>

      <div className={`blog-guide__toast${toast.visible ? ' is-visible' : ''}`} role="status" aria-live="polite">
        {toast.text}
      </div>

      <BlogPartnershipSection />
    </>
  );
};

export default BlogGuidePost;
