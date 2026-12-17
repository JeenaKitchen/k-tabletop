import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from '../hooks/useTranslation';
import BlogPartnershipSection from './BlogPartnershipSection';
import './BlogPage.css';

// Hero background images live in public/hero-image/.
// To change the picture: replace the file (keep the same name) or edit the path below.
// File names are case-sensitive.
const HERO_LANDSCAPE = '/hero-image/Blog-hero-fidge.jpg';

// Phone version (portrait, about 4:5), used on screens up to 700px wide.
// Set this to null to use the landscape image on every screen.
const HERO_PORTRAIT = '/hero-image/mobile/Blog-hero-fidge-mobile.jpg';

const BlogPage = () => {
  const { t, currentLanguage } = useTranslation('common');

  return (
    <>
      <Helmet>
        <title>{t('navigation.blog')} | Jeena&apos;s Kitchen</title>
        <meta name="description" content="Blog - Jeena's Kitchen" />
      </Helmet>
      <div className="blog-page">
        <section className={`blog-hero${HERO_PORTRAIT ? ' blog-hero--has-portrait' : ''}`}>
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

          <div className="blog-hero-inner">
            <header className="blog-page-header">
              <h1 className="blog-page-title">{t('navigation.blog')}</h1>
              <p className="blog-page-description">
                {currentLanguage === 'ko'
                  ? '지나의 즐겨찾기 컬렉션과 레시피 이야기를 만나보세요.'
                  : "Jeena's favourites collections, and kitchen stories."}
              </p>
            </header>
          </div>
        </section>

        <BlogPartnershipSection />
      </div>
    </>
  );
};

export default BlogPage;
