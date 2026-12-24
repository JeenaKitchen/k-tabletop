import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import siteConfig from '../data/siteConfig.json';
import { useTranslation } from '../hooks/useTranslation';
import BlogPartnershipSection from './BlogPartnershipSection';
import BlogPostList from './BlogPostList';
import BlogMagnets from './BlogMagnets';
import './LandingPage.css'; // the .cta-button style comes from the landing page
import './BlogPage.css';

// Hero images live in public/hero-image/ (file names are case-sensitive).
// To change a picture: replace the file (keep the same name) or edit the path here.
const HERO_LANDSCAPE = '/hero-image/Blog-hero-fidge.jpg';

// Phone version (portrait), used on screens up to 700px wide.
// Set this to null to use the landscape image on every screen.
const HERO_PORTRAIT = '/hero-image/mobile/Blog-hero-fidge-mobile.jpg';

// The "Blog" heading is a picture (transparent PNG/WebP).
// If the file is missing, the page shows the plain text heading instead.
const TITLE_IMAGE = '/hero-image/image-text-blog.png';

// Text of the button in the description card. It scrolls down to the list of guides.
const CTA_TEXT = { en: 'Explore the guides', ko: '가이드 둘러보기' };

const scrollToPosts = () => {
  const list = document.getElementById('blog-posts');
  if (!list) return;
  const reduceMotion =
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  list.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
};

const BlogPage = () => {
  const { t, currentLanguage } = useTranslation('common');
  const [titleImageFailed, setTitleImageFailed] = useState(false);
  const { pathname } = useLocation();
  const isKoreanRoute = pathname.startsWith('/kr');

  return (
    <>
      <Helmet>
        <title>{t('navigation.blog')} | Jeena&apos;s Kitchen</title>
        <meta name="description" content="Blog - Jeena's Kitchen" />
        {/* The filter addresses (?country=china&city=macau) all count as the plain blog page */}
        <link rel="canonical" href={`${siteConfig.siteUrl.replace(/\/+$/, '')}${isKoreanRoute ? '/kr/blog' : '/blog'}`} />
      </Helmet>
      <div className="blog-page">
        <section className="blog-hero">
          {/* Desktop: sits on top of the picture. Phone: sits above the picture. */}
          <div className="blog-hero-inner">
            <header className="blog-page-header">
              <h1 className="blog-page-title">
                {titleImageFailed ? (
                  t('navigation.blog')
                ) : (
                  <img
                    className="blog-page-title-image"
                    src={TITLE_IMAGE}
                    alt="Blog"
                    onError={() => setTitleImageFailed(true)}
                  />
                )}
              </h1>
              <div className="blog-page-description">
                <p className="blog-page-description__text">
                  {currentLanguage === 'ko'
                    ? '여행 다이어리에 오신 걸 환영해요! 숨은 맛집부터 마음이 담긴 기념품까지, 지나키친이 우리가 다녀온 모든 여행지의 푸드, 쇼핑, 선물 가이드를 엄선해서 소개해요.'
                    : 'Welcome to our travel diary! From hidden food gems to thoughtful souvenirs, Jeena’s Kitchen brings you handpicked food, shopping, and gift guides from every destination we visit.'}
                </p>
                <button className="cta-button" type="button" onClick={scrollToPosts}>
                  <span>{currentLanguage === 'ko' ? CTA_TEXT.ko : CTA_TEXT.en}</span>
                  <span className="button-shine" />
                </button>
              </div>
            </header>
          </div>

          {/* The stage is the picture itself; the magnets are placed on top of it */}
          <div className="blog-hero-stage">
            <picture className="blog-hero-media">
              {HERO_PORTRAIT && <source media="(max-width: 700px)" srcSet={HERO_PORTRAIT} />}
              <img
                className="blog-hero-image"
                src={HERO_LANDSCAPE}
                alt=""
                fetchpriority="high"
                decoding="async"
              />
            </picture>
            <BlogMagnets />
          </div>
        </section>

        <BlogPostList />

        <BlogPartnershipSection />
      </div>
    </>
  );
};

export default BlogPage;
