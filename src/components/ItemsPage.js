import React, { useState, useEffect, useRef } from 'react';
import './ItemsPage.css';
import { itemsData, categories } from '../data/itemsData';
import { useTranslation } from '../hooks/useTranslation';
import ItemsFeaturedCollection from './ItemsFeaturedCollection';
import ScrollReveal from './landing/ScrollReveal';

// 이미지는 public 폴더에 있어요 (대소문자 정확히!)
const BASKET_IMAGE = '/item-basket.png';

const ItemsPage = () => {
  const { currentLanguage } = useTranslation();
  const [items] = useState(itemsData);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isStuck, setIsStuck] = useState(false);
  const [arePillsVisible, setArePillsVisible] = useState(true);
  const filterSectionRef = useRef(null);
  const itemsGridRef = useRef(null);
  const lastScrollYRef = useRef(0);

  const SCROLL_THRESHOLD = 8;
  const TOP_SCROLL_OFFSET = 10;

  useEffect(() => {
    const filterSection = filterSectionRef.current;
    if (!filterSection) return;

    const handleScroll = () => {
      const stickyTop = parseFloat(getComputedStyle(filterSection).top) || 60;
      const { top } = filterSection.getBoundingClientRect();
      const stuck = top <= stickyTop + 1;
      setIsStuck(stuck);

      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollYRef.current;

      if (currentScrollY <= TOP_SCROLL_OFFSET || !stuck) {
        setArePillsVisible(true);
      } else if (delta > SCROLL_THRESHOLD) {
        setArePillsVisible(false);
      } else if (delta < -SCROLL_THRESHOLD) {
        setArePillsVisible(true);
      }

      lastScrollYRef.current = currentScrollY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollToItems = () => {
    const grid = itemsGridRef.current;
    if (!grid) return;
    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    grid.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  // Filter items by category
  const filteredItems = items.filter(item => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  return (
    <div className="items-page">
      <ItemsFeaturedCollection
        currentLanguage={currentLanguage}
        variant="preview"
      />
      {/* What's in Our Basket */}
      <section className="items-basket-section">
        <div className="items-basket-inner">
          <ScrollReveal className="items-basket-media" delay={0}>
            <img
              src={BASKET_IMAGE}
              alt={currentLanguage === 'ko' ? '지나키친의 주방 아이템이 담긴 바구니' : "What's in our basket"}
              className="items-basket-image"
            />
          </ScrollReveal>
          <ScrollReveal className="items-basket-text" delay={100}>
            <h2 className="items-basket-title">
              {currentLanguage === 'ko' ? '우리 바구니 속에는' : "What\u2019s in Our Basket"}
            </h2>
            <p className="items-basket-description">
              {currentLanguage === 'ko'
                ? '지나키친은 시간과 수고는 줄이고, 나만의 시간은 더 즐길 수 있는 쉽고 효율적인 요리 레시피를 소개해요.'
                : "Jeena\u2019s Kitchen offers easy and efficient way of cooking recipes to save your time and effort but enjoy your own time"}
            </p>
            <button className="items-basket-button" type="button" onClick={scrollToItems}>
              {currentLanguage === 'ko' ? '추천 아이템' : 'Featured Items'}
            </button>
          </ScrollReveal>
        </div>
      </section>

      {/* Category Filter — sticky, full-width */}
      <div
        ref={filterSectionRef}
        className={`filter-section${isStuck ? ' is-stuck' : ''}${isStuck && !arePillsVisible ? ' is-pills-hidden' : ''}`}
      >
        <div className="filter-section-inner">
          <h4 className="filter-label">
            {currentLanguage === 'ko' ? '카테고리' : 'Category'}
          </h4>
          <div className="filter-pills-container">
            {categories.map((category) => (
              <button
                key={category.value}
                className={`filter-pill ${selectedCategory === category.value ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.value)}
              >
                {currentLanguage === 'ko' && category.koreanLabel ? category.koreanLabel : category.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="items-page-content">
        {/* Items Grid - 4 columns × dynamic rows */}
        <div className="items-grid" ref={itemsGridRef}>
          {filteredItems.map((item) => {
            // If item has a link, wrap in <a> tag, otherwise use <div>
            const ItemWrapper = item.link ? 'a' : 'div';
            const wrapperProps = item.link 
              ? { href: item.link, target: '_blank', rel: 'noopener noreferrer' }
              : {};

            return (
              <ItemWrapper 
                key={item.id} 
                className="item-card"
                {...wrapperProps}
              >
                <div className="item-image-container">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="item-image"
                  />
                </div>
                <div className="item-info">
                  <h3 className="item-name">
                    {currentLanguage === 'ko' && item.koreanName ? item.koreanName : item.name}
                  </h3>
                </div>
              </ItemWrapper>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ItemsPage;
