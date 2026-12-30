import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import RecipeSearch from './RecipeSearch';
import markdownService from '../services/markdownService';
import { themeConfig } from '../data/themeConfig';
import { themes as staticThemes } from '../data/themes';
import { RECIPE_FILTERS, RECIPE_THUMB_FOLDER, recipeThumbnails } from '../data/recipeThumbnails';
import './BlogPostList.css'; // the Recipes grid uses the same look as the blog list (class names blog-posts__*, blog-post-card__*)

const TEXT = {
  title: { en: 'Recipes', ko: '레시피' },
  all: { en: 'All', ko: '전체' },
  filters: { en: 'Recipe categories', ko: '레시피 카테고리' },
  soon: { en: 'Recipe coming soon', ko: '레시피 준비 중' },
};

const normalize = (value) => String(value || '').trim().toLowerCase();

// Finds the dish (with its recipe) behind a thumbnail.
// Looks first in the themes shown on the Recipes page, then in every other recipe (hidden themes, recipe files).
const findDish = (themes, extraDishes, dishName) => {
  const wanted = normalize(dishName);
  for (const theme of themes || []) {
    const dish = (theme.dishes || []).find((item) => normalize(item.name) === wanted);
    if (dish) return dish;
  }
  return (extraDishes || []).find((item) => normalize(item.name) === wanted) || null;
};

const FilterButton = React.forwardRef(({ active, onClick, children }, ref) => (
  <button
    ref={ref}
    type="button"
    className={`blog-posts__filter${active ? ' is-active' : ''}`}
    data-label={children}
    aria-pressed={active}
    onClick={onClick}
  >
    {children}
  </button>
));

// themes:     the themes loaded by the Recipes page (to find the recipe of each thumbnail)
// onOpenDish: called with the dish when a thumbnail is clicked (opens the recipe)
const RecipeThumbnails = ({ themes, onOpenDish }) => {
  const { currentLanguage } = useTranslation('common');
  const lang = currentLanguage === 'ko' ? 'ko' : 'en';
  const [category, setCategory] = useState(null); // null = All

  // All other recipes (themes that are not shown on this page), so every thumbnail can find its recipe
  const [extraDishes, setExtraDishes] = useState([]);
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const fromStatic = staticThemes.flatMap((theme) => theme.dishes || []);
            const fromFiles = await Promise.all(
        [...themeConfig.map((theme) => theme.name), 'Korean Dining Room'].map((name) =>
          markdownService.getRecipesForTheme(name).catch(() => [])
        )
      );
      if (!cancelled) setExtraDishes([...fromStatic, ...fromFiles.flat()]);
    };
    load();
    return () => { cancelled = true; };
  }, []);

  // Sliding "glass" pill behind the selected filter
  const rowRef = useRef(null);
  const buttonRefs = useRef({});
  const [pill, setPill] = useState(null); // { x, y, w, h }
  const activeKey = category || 'all';

  useLayoutEffect(() => {
    const measure = () => {
      const button = buttonRefs.current[activeKey];
      if (button) setPill({ x: button.offsetLeft, y: button.offsetTop, w: button.offsetWidth, h: button.offsetHeight });
    };
    measure();
    window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    return () => window.removeEventListener('resize', measure);
  }, [activeKey, lang]);

  const cards = useMemo(
    () =>
      recipeThumbnails
        .filter((item) => !category || item.category === category)
        .map((item) => ({ ...item, recipe: findDish(themes, extraDishes, item.dish) })),
    [category, themes, extraDishes]
  );

  return (
    <section className="blog-posts recipe-thumbs" id="recipes" aria-labelledby="recipe-thumbs-title">
      <div className="blog-posts__inner">
        <div className="recipe-thumbs__head">
          <h2 id="recipe-thumbs-title" className="blog-posts__title">
            {TEXT.title[lang]}
          </h2>
          <RecipeSearch />
        </div>

        <div className="blog-posts__filters">
          <div
            ref={rowRef}
            className="blog-posts__filter-row blog-posts__filter-row--countries recipe-thumbs__filters"
            role="group"
            aria-label={TEXT.filters[lang]}
          >
            <span
              className="recipe-thumbs__pill"
              aria-hidden="true"
              style={pill ? { width: pill.w, height: pill.h, transform: `translate(${pill.x}px, ${pill.y}px)`, opacity: 1 } : undefined}
            />
            <FilterButton ref={(el) => { buttonRefs.current.all = el; }} active={!category} onClick={() => setCategory(null)}>
              {TEXT.all[lang]}
            </FilterButton>
            {RECIPE_FILTERS.map((item) => (
              <FilterButton
                key={item.id}
                ref={(el) => { buttonRefs.current[item.id] = el; }}
                active={category === item.id}
                onClick={() => setCategory(item.id)}
              >
                {item.name[lang]}
              </FilterButton>
            ))}
          </div>
        </div>

        <ul className="blog-posts__grid">
          {cards.map((card) => {
            const title = card.name[lang] || card.name.en;
            const content = (
              <>
                <div className="blog-post-card__thumb">
                  <img
                    src={`${RECIPE_THUMB_FOLDER}${encodeURIComponent(card.image)}`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="blog-post-card__text">
                  <h3 className="blog-post-card__title">{title}</h3>
                </div>
              </>
            );

            return (
              <li key={card.image} className="blog-post-card" data-linked={card.recipe ? 'yes' : 'no'}>
                {card.recipe ? (
                  <button
                    type="button"
                    className="blog-post-card__link recipe-thumbs__button"
                    onClick={() => onOpenDish(card.recipe)}
                    aria-label={title}
                  >
                    {content}
                  </button>
                ) : (
                  <div className="blog-post-card__link recipe-thumbs__soon" title={TEXT.soon[lang]}>
                    {content}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default RecipeThumbnails;
