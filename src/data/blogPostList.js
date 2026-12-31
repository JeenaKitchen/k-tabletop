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
    image: "hk-Australia Daily Company.jpg",
    country: "china",
    city: "hong-kong",
    title: {
      en: "Australia Daily Company",
      ko: "Australia Daily Company",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-02",
    image: "hk-Cheung Hing Tea Hong.jpg",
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
    image: "hk-Samsen.jpg",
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
    image: "hk-Shi Shang House.jpg",
    country: "china",
    city: "hong-kong",
    title: {
      en: "Shi Shang House",
      ko: "Shi Shang House",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-05",
    image: "hk-The Astor.jpeg",
    country: "china",
    city: "hong-kong",
    title: {
      en: "The Astor",
      ko: "The Astor",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-06",
    image: "hk-Waso.jpg",
    country: "china",
    city: "hong-kong",
    title: {
      en: "Waso Cafe",
      ko: "Waso Cafe",
    },
    body: {
      en: "A modern Hong Kong cha chaan teng (Hong Kong-style cafe) that started in Yuen Long’s Ping Shan village and grew into one of the city’s best-known comfort-food stops.",
      ko: "위엔롱 핑산 마을에서 시작해 홍콩에서 손꼽히는 컴포트 푸드 맛집으로 성장한 현대식 홍콩 차찬텡(홍콩식 카페)이에요.",
    },
    slug: "hong-kong/waso-cafe",
  },
  {
    id: "post-07",
    image: "macau-Egg Tart.jpg",
    country: "china",
    city: "macau",
    title: {
      en: "Lord Stow’s Bakery (Cotai Shop) & Jim Sai Bakery",
      ko: "Lord Stow’s Bakery (Cotai Shop) & Jim Sai Bakery",
    },
    body: {
      en: "While travelling in Macau, we tried Portuguese-style egg tarts at two famous bakeries: Lord Stow’s Bakery and Jim Sai Bakery.",
      ko: "마카오를 여행하며 유명한 두 베이커리, 로드 스토우스 베이커리와 짐사이 베이커리에서 포르투갈식 에그타르트를 먹어 봤어요.",
    },
    slug: "macau/egg-tart",
  },
  {
    id: "post-08",
    image: "macau-Leng Kei.jpg",
    country: "china",
    city: "macau",
    title: {
      en: "Leng Kei (Cantonese BBQ)",
      ko: "Leng Kei (Cantonese BBQ)",
    },
    body: {
      en: "A Cantonese roast meats restaurant near Senado Square, known for roast goose, crispy roast pork belly and suckling pig in generous, budget-friendly portions.",
      ko: "세나도 광장 근처의 광둥식 로스트 미트 식당이에요. 거위구이, 바삭한 삼겹살구이, 새끼돼지구이로 유명하고 양이 푸짐하면서 가격도 부담 없어요.",
    },
    slug: "macau/leng-kei",
  },
  {
    id: "post-09",
    image: "macau-Man Lay Hong Kei.jpg",
    country: "china",
    city: "macau",
    title: {
      en: "Man Lay Hong Kei",
      ko: "Man Lay Hong Kei",
    },
    body: {
      en: "This noodle shop is great for a quick lunch or a light meal while looking around the busiest tourist area near Senado Square.",
      ko: "세나도 광장 근처, 관광객으로 가장 붐비는 지역을 둘러보다가 간단히 점심이나 가벼운 식사를 하기 좋은 국숫집이에요.",
    },
    slug: "macau/man-lay-hong-kei",
  },
  {
    id: "post-10",
    image: "macau-Portucau.jpeg",
    country: "china",
    city: "macau",
    title: {
      en: "Portucau",
      ko: "Portucau",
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
      en: "Friends of Carmela",
      ko: "Friends of Carmela",
    },
    body: {
      en: "A classic Italian-American deli in Pike Place for a quick breakfast or lunch, focused on fresh ingredients and well-fermented sourdough.",
      ko: "파이크 플레이스에 있는 클래식한 이탈리안 아메리칸식 델리&샌드위치 가게예요. 신선한 재료와 잘 발효된 사워도우로 간단한 아침이나 점심을 먹기 좋아요.",
    },
    slug: "seattle/friend-of-carmela",
  },
  {
    id: "post-12",
    image: "seattle-La llorona Taqueria Mexicana.jpeg",
    country: "usa",
    city: "seattle",
    title: {
      en: "La llorona Taqueria Mexicana",
      ko: "La llorona Taqueria Mexicana",
    },
    body: {
      en: "Authentic Mexican food in generous portions at friendly prices, a casual spot for a late dinner near our Seattle hotel.",
      ko: "푸짐한 양의 정통 멕시칸 음식을 합리적인 가격에 먹을 수 있는 곳이에요. 시애틀 호텔 근처에서 늦은 저녁을 먹기 좋아요.",
    },
    slug: "seattle/la-llorona-taqueria-mexicana",
  },
  {
    id: "post-13",
    image: "seattle-Nana Greantea.jpeg",
    country: "usa",
    city: "seattle",
    title: {
      en: "Nana Greantea",
      ko: "Nana Greantea",
    },
    body: {
      en: "Nana’s Green Tea",
      ko: "Nana’s Green Tea",
    },
    body: {
      en: "An authentic Japanese matcha dessert café from Tokyo with savoury Japanese dishes too, so it works for sweet and non-sweet eaters alike.",
      ko: "도쿄에서 시작한 정통 일본식 말차 디저트 카페예요. 짭짤한 일본 음식도 있어서 단 것을 좋아하지 않는 사람과도 함께 가기 좋아요.",
    },
    slug: "seattle/nana-green-tea",
  },
  {
    id: "post-14",
    image: "seattle-Pike Place Clam Chowder.jpg",
    country: "usa",
    city: "seattle",
    title: {
      en: "Pike Place Chowder",
      ko: "Pike Place Chowder",
    },
    body: {
      en: "Are you still waiting in a long queue to try Pike Place Chowder? I recommend trying this deep, rich clam chowder at one of its other Seattle branches.",
      ko: "아직도 Pike Place Chowder 앞에서 긴 줄을 서고 계신가요? 시애틀의 다른 지점에서 이 진하고 풍부한 클램 차우더를 드셔 보시길 추천해요.",
    },
    slug: "seattle/pike-place-chowder",
  },
  {
    id: "post-15",
    image: "sf-Great Eastern Restaurant.jpeg",
    country: "usa",
    city: "san-francisco",
    title: {
      en: "Great Eastern Restaurant",
      ko: "Great Eastern Restaurant",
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
    image: "sh-Diandude.jpeg",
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
    image: "sh-Huma.jpeg",
    country: "china",
    city: "shenzhen",
    title: {
      en: "Huma (Shenzhen Bay MixC)",
      ko: "Huma (Shenzhen Bay MixC)",
    },
    body: {
      en: "A contemporary Yunnan-inspired bistro from the Shanghai-based BLOOM team. From the front door to the table, the service and overall experience felt welcoming and comfortable.",
      ko: "상하이 BLOOM 팀이 만든 현대적인 윈난풍 비스트로예요. 입구부터 테이블까지 서비스와 전반적인 경험이 편안하고 따뜻했어요.",
    },
    slug: "shenzhen/huma",
  },
  {
    id: "post-19",
    image: "sh-Robot Food Delivery.jpeg",
    country: "china",
    city: "shenzhen",
    title: {
      en: "Food Delivery Robot",
      ko: "Food Delivery Robot",
    },
    body: {
      en: "Dummy text. Replace this with a short description of the place or the item. It is long enough to run onto a third line, so you can check the two-line limit.",
      ko: "더미 텍스트예요. 이 자리에 장소나 아이템에 대한 짧은 설명을 넣어 주세요. 세 줄이 넘어가는 길이라서 두 줄 제한이 잘 적용되는지 볼 수 있어요.",
    },
    slug: null,
  },
  {
    id: "post-20",
    image: "sh-Yuan Gu Yun Jing.jpeg",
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
