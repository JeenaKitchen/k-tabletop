// Magnets on the blog hero fridge.
//
// All positions and sizes are percentages of the hero picture, so the magnets stay on the same
// spot of the fridge door at every screen size.
//   x, y   : top-left corner, as % of the picture width / height
//   width  : magnet width, as % of the picture width (keep it at 11 or less)
//   aspect : width / height of the PNG (only used until the real image has loaded)

// Pictures live in public/hero-image/magnets/ (file names are case-sensitive).
export const MAGNET_FOLDER = '/hero-image/magnets/';

// Where magnets may be dragged: the flat part of the fridge door (% of the picture).
export const MAGNET_ZONE = { left: 54, top: 10, right: 98, bottom: 82 };

// Minimum space kept between two magnets (% of the picture width).
export const MAGNET_GAP = 0.6;

export const blogMagnets = [
  {
    id: 'hong-kong',
    file: 'HK-magnet.png',
    label: { en: 'Hong Kong', ko: '홍콩' },
    postSlug: null, // set to a blog post slug when the post exists
    x: 69,
    y: 15,
    width: 10,
    aspect: 0.85,
  },
  {
    id: 'san-francisco',
    file: 'SF-magnet.png',
    label: { en: 'San Francisco', ko: '샌프란시스코' },
    postSlug: null,
    x: 82,
    y: 25,
    width: 8.5,
    aspect: 0.77,
  },
  {
    id: 'seattle',
    file: 'Seattle-magnet.png',
    label: { en: 'Seattle', ko: '시애틀' },
    postSlug: null,
    x: 60,
    y: 36,
    width: 10.6,
    aspect: 0.9,
  },
  {
    id: 'macau',
    file: 'Macau-magnet.png',
    label: { en: 'Macau', ko: '마카오' },
    postSlug: null,
    x: 72,
    y: 45,
    width: 10.6,
    aspect: 1,
  },
  {
    id: 'shenzhen',
    file: 'Shenzhen-magnet.png',
    label: { en: 'Shenzhen', ko: '선전' },
    postSlug: null,
    x: 60,
    y: 63,
    width: 10.5,
    aspect: 1.02,
  },
  {
    // Decoration: can be moved, but has no link and no speech bubble
    id: 'jeenas-kitchen',
    file: 'jk-ml-magnet.png',
    label: { en: "Jeena's Kitchen", ko: '지나키친' },
    decoration: true,
    x: 81,
    y: 64.5,
    width: 10,
    aspect: 1.12,
  },
];
