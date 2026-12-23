// Countries and cities used by the filter above the blog post list.
// `id` is what the posts in blogPostList.js refer to, and what appears in the address
// (for example /blog?country=china&city=macau).
//
// To add a country or a city, copy a block and give it a new unique id.
// The fourth country is not decided yet: add it here when it is.

export const blogRegions = [
  {
    id: 'usa',
    name: { en: 'United States', ko: '미국' },
    cities: [
      { id: 'seattle', name: { en: 'Seattle', ko: '시애틀' } },
      { id: 'san-francisco', name: { en: 'San Francisco', ko: '샌프란시스코' } },
    ],
  },
  {
    id: 'korea',
    name: { en: 'Korea', ko: '한국' },
    cities: [
      { id: 'seoul', name: { en: 'Seoul', ko: '서울' } },
      { id: 'busan', name: { en: 'Busan', ko: '부산' } },
      { id: 'jeju', name: { en: 'Jeju', ko: '제주' } },
    ],
  },
  {
    id: 'china',
    name: { en: 'China', ko: '중국' },
    cities: [
      { id: 'shanghai', name: { en: 'Shanghai', ko: '상하이' } },
      { id: 'shenzhen', name: { en: 'Shenzhen', ko: '선전' } },
      { id: 'hong-kong', name: { en: 'Hong Kong', ko: '홍콩' } },
      { id: 'macau', name: { en: 'Macau', ko: '마카오' } },
    ],
  },
];
