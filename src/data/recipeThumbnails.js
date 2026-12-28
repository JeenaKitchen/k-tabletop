// Recipe thumbnails for the Recipes page (the grid under the theme picture).
//
// image:    file name inside public/recipes/recipe-page/ (4:5 pictures, file names are case-sensitive)
// name:     title under the thumbnail  { en, ko }
// category: id of a filter in RECIPE_FILTERS below
// dish:     the dish name used in the recipe pages (src/data/themes.js or the recipe markdown files).
//           When a dish with this name exists, clicking the thumbnail opens its recipe.
//           If there is none yet, the thumbnail is shown without a link.
//
// To add a recipe: add a line here and upload the picture. The order here is the order on the page.

// Thumbnails live in public/recipes/recipe-page/
export const RECIPE_THUMB_FOLDER = '/recipes/recipe-page/';

// Filter buttons (first one is "All")
export const RECIPE_FILTERS = [
  { id: 'rice-noodles', name: { en: 'Rice & Noodles', ko: '밥 & 면' } },
  { id: 'stews-soups', name: { en: 'Stews & Soups', ko: '찌개 & 국' } },
  { id: 'meat-chicken', name: { en: 'Meat & Chicken', ko: '고기 & 치킨' } },
  { id: 'kimchi-banchan', name: { en: 'Kimchi & Banchan', ko: '김치 & 반찬' } },
  { id: 'street-snacks', name: { en: 'Street Food & Snacks', ko: '길거리 음식 & 간식' } },
  { id: 'sweets-drinks', name: { en: 'Sweets & Drinks', ko: '디저트 & 음료' } },
];

export const recipeThumbnails = [
  { image: 'bibimbap.jpg', name: { en: 'Bibimbap', ko: '비빔밥' }, category: 'rice-noodles', dish: 'Bibimbap' },
  { image: 'eggplant-rice-bowl.jpg', name: { en: 'Eggplant Rice Bowl', ko: '가지덮밥' }, category: 'rice-noodles', dish: 'Eggplant Rice Bowl' },
  { image: 'gimbap.jpg', name: { en: 'Gimbap', ko: '김밥' }, category: 'rice-noodles', dish: 'Gimbap' },
  { image: 'traiangle-gimbap.jpg', name: { en: 'Triangle Gimbap', ko: '삼각김밥' }, category: 'rice-noodles', dish: 'Samgak Gimbap' },
  { image: 'japchae.jpg', name: { en: 'Japchae', ko: '잡채' }, category: 'rice-noodles', dish: 'Japchae' },

  { image: 'samgyetang.jpg', name: { en: 'Samgyetang', ko: '삼계탕' }, category: 'stews-soups', dish: 'Samgyetang' },
  { image: 'sundubu.jpg', name: { en: 'Sundubu Jjigae', ko: '순두부찌개' }, category: 'stews-soups', dish: 'Sundubu Stew' },
  { image: 'gandoenjang.jpg', name: { en: 'Gandoenjang', ko: '간된장' }, category: 'stews-soups', dish: 'Gandoenjang' },
  { image: 'mandu-soup.jpg', name: { en: 'Mandu Soup', ko: '만두국' }, category: 'stews-soups', dish: 'Mandu Soup' },

  { image: 'jeyukbokgem.jpg', name: { en: 'Jeyuk Bokkeum', ko: '제육볶음' }, category: 'meat-chicken', dish: 'Jeyuk Bokkem' },
  { image: 'fried-chicken.jpg', name: { en: 'Korean Fried Chicken', ko: '치킨' }, category: 'meat-chicken', dish: 'Korean Fried Chicken' },
  { image: 'lemon-soysauce-chicken.jpg', name: { en: 'Lemon Soy Sauce Chicken', ko: '레몬 간장 치킨' }, category: 'meat-chicken', dish: 'Lemon Soy Sauce Chicken' },

  { image: 'kimchi.jpg', name: { en: 'Kimchi', ko: '김치' }, category: 'kimchi-banchan', dish: 'Kimchi' },
  { image: 'dubu-jorim.jpg', name: { en: 'Dubu Jorim', ko: '두부조림' }, category: 'kimchi-banchan', dish: 'Tofu Jorim' },

  { image: 'tteokbokki.jpg', name: { en: 'Tteokbokki', ko: '떡볶이' }, category: 'street-snacks', dish: 'Tteokbokki' },
  { image: 'fired-mandu.jpg', name: { en: 'Fried Mandu', ko: '군만두' }, category: 'street-snacks', dish: 'Mandu' },
  { image: 'twigim.jpg', name: { en: 'Twigim', ko: '튀김' }, category: 'street-snacks', dish: 'Twigim' },
  { image: 'gimari.jpg', name: { en: 'Gimari', ko: '김말이' }, category: 'street-snacks', dish: 'Gimari' },
  { image: 'japchae-hotteok.jpg', name: { en: 'Japchae Hotteok', ko: '잡채 호떡' }, category: 'street-snacks', dish: 'Hotteok' },
  { image: 'potato-sarada-sandwich.jpg', name: { en: 'Potato Salad Sandwich', ko: '감자 사라다 샌드위치' }, category: 'street-snacks', dish: 'Potato Salad Sandwich' },

  { image: 'strawberry-chapsaltteok.jpg', name: { en: 'Strawberry Chapsaltteok', ko: '딸기 찹쌀떡' }, category: 'sweets-drinks', dish: 'Strawberry Chapsaltteok' },
  { image: 'strawberry-sandwich.jpg', name: { en: 'Strawberry Sandwich', ko: '딸기 샌드위치' }, category: 'sweets-drinks', dish: 'Strawberry Sandwich' },
  { image: 'strawberry-milk.jpg', name: { en: 'Strawberry Milk', ko: '딸기우유' }, category: 'sweets-drinks', dish: 'Strawberry Milk' },
  { image: 'tofu-inseolmi.jpg', name: { en: 'Tofu Inseolmi', ko: '두부 인절미' }, category: 'sweets-drinks', dish: 'Tofu Inseolmi' },
];
