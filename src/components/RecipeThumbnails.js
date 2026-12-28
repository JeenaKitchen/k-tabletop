import React, { useMemo, useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { RECIPE_FILTERS, RECIPE_THUMB_FOLDER, recipeThumbnails } from '../data/recipeThumbnails';
import './BlogPostList.css'; // the Recipes grid uses the same look as the blog list (class names blog-posts__*, blog-post-card__*)

const TEXT = {
  title: { en: 'Recipes', ko: '레시피' },
  all: { en: 'All', ko: '전체' },
  filters: { en: 'Recipe categories', ko: '레시피 카테고리' },
  soon: { en: 'Recipe coming soon', ko: '레시피 준비 중' },
};

const normalize = (value) => String(value || '').trim().toLowerCase();

// Finds the dish (with its recipe) behind a thumbnail in the themes that are loaded on the Recipes page
const findDish = (themes, dishName) => {
  const wanted = normalize(dishName);
  for (const theme of themes || []) {
    const dish = (theme.dishes || []).find((item) => normalize(item.name) === wanted);
    if (dish) return dish;
  }
  return null;
};

const FilterButton = ({ active, onClick, children }) => (
  <button
    type="button"
    className={`blog-posts__filter${active ? ' is-active' : ''}`}
    data-label={children}
    aria-pressed={active}
    onClick={onClick}
  >
    {children}
  </button>
);

// themes:     the themes loaded by the Recipes page (to find the recipe of each thumbnail)
// onOpenDish: called with the dish when a thumbnail is clicked (opens the recipe)
const RecipeThumbnails = ({ themes, onOpenDish }) => {
  const { currentLanguage } = useTranslation('common');
  const lang = currentLanguage === 'ko' ? 'ko' : 'en';
  const [category, setCategory] = useState(null); // null = All

  const cards = useMemo(
    () =>
      recipeThumbnails
        .filter((item) => !category || item.category === category)
        .map((item) => ({ ...item, recipe: findDish(themes, item.dish) })),
    [category, themes]
  );

  return (
    <section className="blog-posts recipe-thumbs" id="recipes" aria-labelledby="recipe-thumbs-title">
      <div className="blog-posts__inner">
        <h2 id="recipe-thumbs-title" className="blog-posts__title">
          {TEXT.title[lang]}
        </h2>

        <div className="blog-posts__filters">
          <div className="blog-posts__filter-row blog-posts__filter-row--countries" role="group" aria-label={TEXT.filters[lang]}>
            <FilterButton active={!category} onClick={() => setCategory(null)}>
              {TEXT.all[lang]}
            </FilterButton>
            {RECIPE_FILTERS.map((item) => (
              <FilterButton key={item.id} active={category === item.id} onClick={() => setCategory(item.id)}>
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
