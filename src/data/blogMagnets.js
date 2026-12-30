// Magnets on the blog hero fridge.
//
// Positions and sizes are percentages of the hero picture, so the magnets stay on the same spot of
// the fridge door at every screen size. Sizes are the VISIBLE magnet (transparent edges of the
// PNG are detected automatically).
//   country, city : the list of guides this magnet opens (ids from blogRegions.js)
//   x, y   : top-left corner, as % of the picture width / height
//   width  : magnet width, as % of the picture width
//   aspect : visible width / height (only used until the real image has loaded)
//
// "desktop" is used with the landscape picture, "mobile" with the portrait picture (screens up to
// 700px wide, the same breakpoint as the <picture> in BlogPage.js).

// Pictures live in public/hero-image/magnets/ (file names are case-sensitive).
export const MAGNET_FOLDER = '/hero-image/magnets/';

export const MOBILE_QUERY = '(max-width: 700px)';

export const MAGNET_LAYOUTS = {
  desktop: {
    // Where magnets may be dragged: the flat part of the fridge door (% of the picture).
    // In the current picture the top edge of the fridge is at about 21.5% and the handle ends at 51.5%.
    // If the landscape picture changes, adjust these four numbers (use ?magnets=debug to see them).
    zone: { left: 54, top: 25, right: 98, bottom: 94 },
    gap: 0.6, // minimum space between magnets (% of the picture width)
    navClearance: 64, // px at the top of the picture hidden behind the nav bar
  },
  mobile: {
    // Door area to the right of the handle, between the top of the fridge and the freezer line
    zone: { left: 29, top: 22, right: 97, bottom: 67 },
    gap: 1.2,
    navClearance: 8,
  },
};

export const blogMagnets = [
  {
    id: 'hong-kong',
    file: 'HK-magnet.png',
    label: { en: 'Hong Kong', ko: '홍콩' },
    country: 'china', // opens the list of guides for this city (ids from blogRegions.js)
    city: 'hong-kong',
    aspect: 0.83,
    desktop: { x: 70, y: 27, width: 10 },
    mobile: { x: 33.3, y: 22.6, width: 15 },
  },
  {
    id: 'san-francisco',
    file: 'SF-magnet.png',
    label: { en: 'San Francisco', ko: '샌프란시스코' },
    country: 'usa', // opens the list of guides for this city (ids from blogRegions.js)
    city: 'san-francisco',
    aspect: 0.78,
    desktop: { x: 85, y: 28, width: 10 },
    mobile: { x: 54.7, y: 22.7, width: 14.5 },
  },
  {
    id: 'seattle',
    file: 'Seattle-magnet.png',
    label: { en: 'Seattle', ko: '시애틀' },
    country: 'usa', // opens the list of guides for this city (ids from blogRegions.js)
    city: 'seattle',
    aspect: 0.81,
    desktop: { x: 55, y: 36, width: 10.6 },
    mobile: { x: 46.2, y: 35.4, width: 15 },
  },
  {
    id: 'macau',
    file: 'Macau-magnet.png',
    label: { en: 'Macau', ko: '마카오' },
    country: 'china', // opens the list of guides for this city (ids from blogRegions.js)
    city: 'macau',
    aspect: 1,
    desktop: { x: 71, y: 52, width: 10.6 },
    mobile: { x: 64.5, y: 35.1, width: 15 },
  },
  {
    id: 'shenzhen',
    file: 'Shenzhen-magnet.png',
    label: { en: 'Shenzhen', ko: '선전' },
    country: 'china', // opens the list of guides for this city (ids from blogRegions.js)
    city: 'shenzhen',
    aspect: 1,
    desktop: { x: 56, y: 64, width: 10.5 },
    mobile: { x: 29.7, y: 41.7, width: 15 },
  },
  {
    // Decoration: can be moved, but has no link and no speech bubble
    id: 'jeenas-kitchen',
    file: 'jk-ml-magnet.png',
    label: { en: "Jeena's Kitchen", ko: '지나키친' },
    decoration: true,
    aspect: 0.85,
    desktop: { x: 86, y: 62, width: 10 },
    mobile: { x: 53, y: 48.5, width: 15 },
  },
];
