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
  { image: 'Scorched Rice(Nurungji).jpeg', name: { en: 'Scorched Rice', ko: '누룽지' }, category: 'rice-noodles', dish: 'Scorched Rice' },
  { image: 'buldak-rabokki.jpg', name: { en: 'Buldak Rabokki', ko: '불닭 라볶이' }, category: 'rice-noodles', dish: 'Buldak Rabokki' },

  { image: 'samgyetang.jpg', name: { en: 'Samgyetang', ko: '삼계탕' }, category: 'stews-soups', dish: 'Samgyetang' },
  { image: 'sundubu.jpg', name: { en: 'Sundubu Jjigae', ko: '순두부찌개' }, category: 'stews-soups', dish: 'Sundubu Stew' },
  { image: 'gandoenjang.jpg', name: { en: 'Gandoenjang', ko: '간된장' }, category: 'stews-soups', dish: 'Gandoenjang' },
  { image: 'mandu-soup.jpg', name: { en: 'Mandu Soup', ko: '만두국' }, category: 'stews-soups', dish: 'Mandu Soup' },
  { image: 'doenjang-stew.jpg', name: { en: 'Doenjang Stew', ko: '된장찌개' }, category: 'stews-soups', dish: 'Doenjang Stew' },
  { image: 'kimchi-stew.jpg', name: { en: 'Kimchi Stew', ko: '김치찌개' }, category: 'stews-soups', dish: 'Kimchi Stew' },
  { image: 'Soybean Sprout Soup(Kongnamul-guk).jpeg', name: { en: 'Soybean Sprout Soup', ko: '콩나물국' }, category: 'stews-soups', dish: 'Soybean Sprout Soup' },

  { image: 'jeyukbokgem.jpg', name: { en: 'Jeyuk Bokkeum', ko: '제육볶음' }, category: 'meat-chicken', dish: 'Jeyuk-bokkem' },
  { image: 'fried-chicken.jpg', name: { en: 'Korean Fried Chicken', ko: '치킨' }, category: 'meat-chicken', dish: 'Korean Fried Chicken' },
  { image: 'lemon-soysauce-chicken.jpg', name: { en: 'Lemon Soy Sauce Chicken', ko: '레몬 간장 치킨' }, category: 'meat-chicken', dish: 'Lemon Soy Sauce Chicken' },
  { image: 'bulgogi.jpg', name: { en: 'Bulgogi', ko: '불고기' }, category: 'meat-chicken', dish: 'Bulgogi' },
  { image: 'andong-jjimdak.jpg', name: { en: 'Andong Jjimdak', ko: '안동찜닭' }, category: 'meat-chicken', dish: 'Andong Jjimdak' },

  { image: 'kimchi.jpg', name: { en: 'Kimchi', ko: '김치' }, category: 'kimchi-banchan', dish: 'Kimchi' },
  { image: 'Braised Tofu(Dubu-jorim).jpeg', name: { en: 'Braised Tofu', ko: '두부조림' }, category: 'kimchi-banchan', dish: 'Tofu Jorim' },
  { image: 'nabakkimchi.jpg', name: { en: 'Nabak Kimchi', ko: '나박김치' }, category: 'kimchi-banchan', dish: 'Nabak Kimchi' },
  { image: 'gujeolpan.jpg', name: { en: 'Gujeolpan', ko: '구절판' }, category: 'kimchi-banchan', dish: 'Gujeolpan' },
  { image: 'salad-jar.jpg', name: { en: 'Salad Jar', ko: '샐러드 자' }, category: 'kimchi-banchan', dish: 'Salad Jar' },
  { image: 'Korean Marinated Eggs.jpeg', name: { en: 'Korean Marinated Eggs', ko: '계란장조림' }, category: 'kimchi-banchan', dish: 'Korean Marinated Eggs' },
  { image: 'Braised Lotus Root(Yeongeun-jorim).jpeg', name: { en: 'Braised Lotus Root', ko: '연근조림' }, category: 'kimchi-banchan', dish: 'Yeon-gun Jorim' },
  { image: 'Seasoned Soybean Sprouts(Kongnamul-muchim).jpeg', name: { en: 'Seasoned Soybean Sprouts', ko: '콩나물무침' }, category: 'kimchi-banchan', dish: 'Seasoned Soybean Sprouts' },
  { image: 'Seasoned Spinach.jpeg', name: { en: 'Seasoned Spinach', ko: '시금치나물' }, category: 'kimchi-banchan', dish: 'Seasoned Spinach' },

  { image: 'tteokbokki.jpg', name: { en: 'Tteokbokki', ko: '떡볶이' }, category: 'street-snacks', dish: 'Tteokbokki' },
  { image: 'fired-mandu.jpg', name: { en: 'Fried Mandu', ko: '군만두' }, category: 'street-snacks', dish: 'Mandu' },
  { image: 'Steamed Dumplings(Steamed Mandu).jpeg', name: { en: 'Steamed Mandu', ko: '찐만두' }, category: 'street-snacks', dish: 'Mandu' },
  { image: 'twigim.jpg', name: { en: 'Twigim', ko: '튀김' }, category: 'street-snacks', dish: 'Twigim' },
  { image: 'gimari.jpg', name: { en: 'Gimari', ko: '김말이' }, category: 'street-snacks', dish: 'Gimari' },
  { image: 'japchae-hotteok.jpg', name: { en: 'Japchae Hotteok', ko: '잡채 호떡' }, category: 'street-snacks', dish: 'Hotteok' },
  { image: 'potato-sarada-sandwich.jpg', name: { en: 'Potato Salad Sandwich', ko: '감자 사라다 샌드위치' }, category: 'street-snacks', dish: 'Potato Salad Sandwich' },
  { image: 'korean-street-toast.jpg', name: { en: 'Korean Street Toast', ko: '길거리 토스트' }, category: 'street-snacks', dish: 'Korean Street Toast' },
  { image: 'eggplant-chip.jpg', name: { en: 'Eggplant Chips', ko: '가지칩' }, category: 'street-snacks', dish: 'Eggplant Chip' },

  { image: 'strawberry-chapsaltteok.jpg', name: { en: 'Strawberry Chapsaltteok', ko: '딸기 찹쌀떡' }, category: 'sweets-drinks', dish: 'Strawberry Chapsaltteok' },
  { image: 'strawberry-sandwich.jpg', name: { en: 'Strawberry Sandwich', ko: '딸기 샌드위치' }, category: 'sweets-drinks', dish: 'Strawberry Sandwich' },
  { image: 'strawberry-milk.jpg', name: { en: 'Strawberry Milk', ko: '딸기우유' }, category: 'sweets-drinks', dish: 'Strawberry Milk' },
  { image: 'tofu-inseolmi.jpg', name: { en: 'Tofu Inseolmi', ko: '두부 인절미' }, category: 'sweets-drinks', dish: 'Tofu Inseolmi' },
  { image: 'lemon-pound-cake.jpg', name: { en: 'Lemon Pound Cake', ko: '레몬 파운드케이크' }, category: 'sweets-drinks', dish: 'Lemon Pound Cake' },
  { image: 'lemon-cheong-soda.jpg', name: { en: 'Lemon Cheong Soda', ko: '레몬청 소다' }, category: 'sweets-drinks', dish: 'Lemon Cheong Soda' },
  { image: 'matcha-latte.jpg', name: { en: 'Matcha Latte', ko: '말차 라떼' }, category: 'sweets-drinks', dish: 'Matcha Latte' },
];
