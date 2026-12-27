import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import siteConfig from '../data/siteConfig.json';
import { useTranslation } from '../hooks/useTranslation';
import BlogPartnershipSection from './BlogPartnershipSection';
import BlogPostList from './BlogPostList';
import BlogHero from './BlogHero';
import './BlogPage.css';

const scrollToPosts = () => {
  const list = document.getElementById('blog-posts');
  if (!list) return;
  const reduceMotion =
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  list.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
};

const BlogPage = () => {
  const { t } = useTranslation('common');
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
        <BlogHero onCta={scrollToPosts} />

        <BlogPostList />

        <BlogPartnershipSection />
      </div>
    </>
  );
};

export default BlogPage;
