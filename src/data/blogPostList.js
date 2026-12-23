// The posts shown in the list under the blog hero.
//
// The titles come from the picture file names and the body text is DUMMY text: replace them by hand.
//   image   : file name inside public/images/blog/thumbnail-images/ (case-sensitive)
//   country : id from blogRegions.js (usa, korea, china)
//   city    : id of a city of that country, from blogRegions.js
//   title   : restaurant or item name. Longer than one line is cut with "…".
//   body    : short text. Longer than two lines is cut with "…".
//   slug    : the post page, like "collection-name/post-name" (opens /blog/collection-name/post-name).
//             Keep null while the post page does not exist: the card is then not a link.

export const blogPostList = [
  {
    id: "post-01",
    image: "hk-au-daily.jpg",
    country: "china",
    city: "hong-kong",
    title: {
      en: "Au Daily",
      ko: "Au Daily",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-02",
    image: "hk-cheung-hing-tea-hong.jpg",
    country: "china",
    city: "hong-kong",
    title: {
      en: "Cheung Hing Tea Hong",
      ko: "Cheung Hing Tea Hong",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-03",
    image: "hk-samsen.jpg",
    country: "china",
    city: "hong-kong",
    title: {
      en: "Samsen",
      ko: "Samsen",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-04",
    image: "hk-taiwan.jpg",
    country: "china",
    city: "hong-kong",
    title: {
      en: "Taiwan",
      ko: "Taiwan",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-05",
    image: "hk-the-astor-breakfast.jpeg",
    country: "china",
    city: "hong-kong",
    title: {
      en: "The Astor Breakfast",
      ko: "The Astor Breakfast",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-06",
    image: "hk-waso.jpg",
    country: "china",
    city: "hong-kong",
    title: {
      en: "Waso",
      ko: "Waso",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-07",
    image: "macau-bbq.jpg",
    country: "china",
    city: "macau",
    title: {
      en: "Bbq",
      ko: "Bbq",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-08",
    image: "macau-egg-tart.jpg",
    country: "china",
    city: "macau",
    title: {
      en: "Egg Tart",
      ko: "Egg Tart",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-09",
    image: "macau-manrihong.jpg",
    country: "china",
    city: "macau",
    title: {
      en: "Manrihong",
      ko: "Manrihong",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-10",
    image: "macau-portugese.jpeg",
    country: "china",
    city: "macau",
    title: {
      en: "Portugese",
      ko: "Portugese",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-11",
    image: "seattle-Friend of Carmela.jpeg",
    country: "usa",
    city: "seattle",
    title: {
      en: "Friend Of Carmela",
      ko: "Friend Of Carmela",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-12",
    image: "seattle-La llorona Taqueria Mexicana.jpeg",
    country: "usa",
    city: "seattle",
    title: {
      en: "La Llorona Taqueria Mexicana",
      ko: "La Llorona Taqueria Mexicana",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-13",
    image: "seattle-nana-greantea.jpeg",
    country: "usa",
    city: "seattle",
    title: {
      en: "Nana Greantea",
      ko: "Nana Greantea",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-14",
    image: "seattle-pike-place clam-chowder.jpeg",
    country: "usa",
    city: "seattle",
    title: {
      en: "Pike Place Clam Chowder",
      ko: "Pike Place Clam Chowder",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-15",
    image: "sf-great-eastern.jpeg",
    country: "usa",
    city: "san-francisco",
    title: {
      en: "Great Eastern",
      ko: "Great Eastern",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-16",
    image: "sf-Il-Casaro.jpeg",
    country: "usa",
    city: "san-francisco",
    title: {
      en: "Il Casaro",
      ko: "Il Casaro",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-17",
    image: "sh-diandude.jpeg",
    country: "china",
    city: "shenzhen",
    title: {
      en: "Diandude",
      ko: "Diandude",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-18",
    image: "sh-huma.jpeg",
    country: "china",
    city: "shenzhen",
    title: {
      en: "Huma",
      ko: "Huma",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-19",
    image: "sh-robot-food-delivery.jpeg",
    country: "china",
    city: "shenzhen",
    title: {
      en: "Robot Food Delivery",
      ko: "Robot Food Delivery",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-20",
    image: "sh-yuan-gu-yun-jing.jpeg",
    country: "china",
    city: "shenzhen",
    title: {
      en: "Yuan Gu Yun Jing",
      ko: "Yuan Gu Yun Jing",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
];
