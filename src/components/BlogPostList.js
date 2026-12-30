import React, { useEffect, useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import './BlogPostList.css';
import { useTranslation } from '../hooks/useTranslation';
import { blogRegions } from '../data/blogRegions';
import { blogPostList } from '../data/blogPostList';

// Thumbnails live in public/images/blog/thumbnail-images/ (file names are case-sensitive).
const THUMB_FOLDER = '/images/blog/thumbnail-images/';

// Dummy text: edit freely.
const SECTION_TITLE = { en: 'Guides from our trips', ko: '여행에서 만난 이야기' };

const TEXT = {
  all: { en: 'All', ko: '전체' },
  country: { en: 'Country', ko: '나라' },
  city: { en: 'City', ko: '도시' },
  empty: { en: 'No guides here yet. Check back soon!', ko: '아직 이 지역의 글이 없어요. 곧 만나요!' },
};

const resultsText = (count, lang) =>
  lang === 'ko' ? `${count}개의 글` : `${count} ${count === 1 ? 'guide' : 'guides'}`;

// state: 'off', 'on' (selected: bold, green, underlined) or 'parent' (a city below it is selected: bold, green)
const FilterButton = ({ state = 'off', onClick, children }) => (
  <button
    type="button"
    className={`blog-posts__filter${state === 'on' ? ' is-active' : ''}${state === 'parent' ? ' is-parent' : ''}`}
    data-label={children}
    aria-pressed={state === 'parent' ? 'mixed' : state === 'on'}
    onClick={onClick}
  >
    {children}
  </button>
);

export const PostCard = ({ post, lang, blogBase }) => {
  const title = post.title[lang] || post.title.en;
  const body = post.body[lang] || post.body.en;

  const content = (
    <>
      <div className="blog-post-card__thumb">
        <img
          src={`${THUMB_FOLDER}${encodeURIComponent(post.image)}`}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="blog-post-card__text">
        <h3 className="blog-post-card__title">{title}</h3>
        <p className="blog-post-card__body">{body}</p>
      </div>
    </>
  );

  return (
    <li className="blog-post-card">
      {post.slug ? (
        <Link className="blog-post-card__link" to={`${blogBase}/${post.slug}`}>
          {content}
        </Link>
      ) : (
        <div className="blog-post-card__link">{content}</div>
      )}
    </li>
  );
};

const BlogPostList = () => {
  const { currentLanguage } = useTranslation('common');
  const lang = currentLanguage === 'ko' ? 'ko' : 'en';
  const blogBase = lang === 'ko' ? '/kr/blog' : '/blog';
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  // Unknown or mismatched values in the address are ignored
  const region = blogRegions.find((item) => item.id === searchParams.get('country')) || null;
  const city = region ? region.cities.find((item) => item.id === searchParams.get('city')) || null : null;

  const posts = useMemo(
    () =>
      blogPostList.filter(
        (post) => (!region || post.country === region.id) && (!city || post.city === city.id)
      ),
    [region, city]
  );

  // Coming back from a post (…/blog?country=china#blog-posts), or after a click on a magnet in the hero:
  // go to the list. (The filter buttons clear the "#", so they do not scroll.)
  useEffect(() => {
    if (location.hash !== '#blog-posts') return;
    const section = document.getElementById('blog-posts');
    if (!section) return;
    const smooth = Boolean(location.state && location.state.scrollToList);
    const reduceMotion =
      typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.scrollIntoView(smooth && !reduceMotion ? { behavior: 'smooth', block: 'start' } : undefined);
  }, [location.key, location.hash, location.state]);
  const select = (countryId, cityId) => {
    const next = new URLSearchParams(searchParams); // keeps any other values in the address
    if (countryId) next.set('country', countryId);
    else next.delete('country');
    if (cityId) next.set('city', cityId);
    else next.delete('city');
    setSearchParams(next);
  };

  return (
    <section className="blog-posts" id="blog-posts" aria-labelledby="blog-posts-title">
      <div className="blog-posts__inner">
        <h1 id="blog-posts-title" className="blog-posts__title blog-posts__title--page">
          {SECTION_TITLE[lang]}
        </h1>

        <div className="blog-posts__filters">
          <div className="blog-posts__filter-row blog-posts__filter-row--countries" role="group" aria-label={TEXT.country[lang]}>
            <FilterButton state={region ? 'off' : 'on'} onClick={() => select(null, null)}>
              {TEXT.all[lang]}
            </FilterButton>
            {blogRegions.map((item) => {
              const selected = Boolean(region) && region.id === item.id;
              return (
                <FilterButton
                  key={item.id}
                  state={selected ? (city ? 'parent' : 'on') : 'off'}
                  onClick={() => select(item.id, null)}
                >
                  {item.name[lang]}
                </FilterButton>
              );
            })}
          </div>

          {/* Cities: no "All" here, an empty slot (like an index) sits under the top "All" instead.
              The row is always there so the page does not jump when a country is chosen. */}
          <div
            className="blog-posts__filter-row"
            role={region ? 'group' : undefined}
            aria-label={region ? TEXT.city[lang] : undefined}
            aria-hidden={region ? undefined : true}
          >
            <span className="blog-posts__filter-indent" aria-hidden="true">
              {TEXT.all[lang]}
            </span>
            {region &&
              region.cities.map((item) => {
                const selected = Boolean(city) && city.id === item.id;
                return (
                  <FilterButton
                    key={item.id}
                    state={selected ? 'on' : 'off'}
                    onClick={() => select(region.id, selected ? null : item.id)} // tap again to unselect
                  >
                    {item.name[lang]}
                  </FilterButton>
                );
              })}
          </div>
        </div>

        <p className="blog-posts__sr" aria-live="polite">
          {resultsText(posts.length, lang)}
        </p>

        {posts.length > 0 ? (
          <ul className="blog-posts__grid">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} lang={lang} blogBase={blogBase} />
            ))}
          </ul>
        ) : (
          <p className="blog-posts__empty">{TEXT.empty[lang]}</p>
        )}
      </div>
    </section>
  );
};

export default BlogPostList;
