// A small, safe markdown reader for the blog guide posts.
// It turns the text into plain objects (never raw HTML), and React draws them.

// The dev server and some hosts answer a missing file with the home page: treat that as "not found".
export const looksLikeHtml = (text) => /^\s*<(!doctype|html)/i.test(text || '');

// Splits the "--- key: value ---" block at the top of a file from the text below it.
export const parseFrontmatter = (source) => {
  const text = String(source || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const match = text.match(/^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)/);
  if (!match) return { meta: {}, body: text };

  const meta = {};
  match[1].split('\n').forEach((line) => {
    const pair = line.match(/^([A-Za-z][\w-]*)\s*:\s*(.*)$/);
    if (!pair) return;
    let value = pair[2].trim();
    if (
      value.length > 1 &&
      ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'")))
    ) {
      value = value.slice(1, -1);
    }
    meta[pair[1].toLowerCase()] = value;
  });
  return { meta, body: text.slice(match[0].length) };
};

// Only these kinds of links are allowed.
export const safeUrl = (href) => {
  const value = String(href || '').trim();
  return /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(value) ? value : null;
};

// "photo.jpg" lives in public/images/blog/post-images/. A full address or a path starting with / is used as it is.
export const POST_IMAGE_FOLDER = '/images/blog/post-images/';
export const resolveImage = (src) => {
  const value = String(src || '').trim();
  if (/^(https?:)?\/\//i.test(value) || value.startsWith('/')) return value;
  return POST_IMAGE_FOLDER + value.split('/').map(encodeURIComponent).join('/');
};

// **bold**, *italic* and [text](link)
export const parseInline = (text) => {
  const tokens = [];
  const pattern = /\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*|\[([^\]]+)\]\(([^)\s]+)\)/;
  let rest = String(text || '');

  while (rest) {
    const match = pattern.exec(rest);
    if (!match) {
      tokens.push({ type: 'text', text: rest });
      break;
    }
    if (match.index > 0) tokens.push({ type: 'text', text: rest.slice(0, match.index) });
    if (match[1] !== undefined) tokens.push({ type: 'strong', text: match[1] });
    else if (match[2] !== undefined) tokens.push({ type: 'em', text: match[2] });
    else {
      const href = safeUrl(match[4]);
      tokens.push(href ? { type: 'link', text: match[3], href } : { type: 'text', text: match[3] });
    }
    rest = rest.slice(match.index + match[0].length);
  }
  return tokens;
};

// ![alt](file name.jpg "landscape")  - file names may contain spaces; the text in the quotes is a caption or an instruction
const IMAGE_LINE = /^!\[([^\]]*)\]\(\s*(.+?)(?:\s+"([^"]*)")?\s*\)\s*$/;
// Words in the quotes after a picture that are instructions, not a caption:
//   "landscape" / "portrait"  tells the shape in advance, "nocaption" hides the caption
const KEYWORDS = ['landscape', 'portrait', 'nocaption'];

// The caption under a picture is made from its file name:
//   macau-Jim Sai Bakery Store-1.jpeg  ->  Jim Sai Bakery Store
//   waso-table-sharing culture in HK.jpg  ->  Table sharing culture in HK
// (a first word written in lower case and followed by "-" is a tag for the file, not a caption: macau-, waso-, hk-.
//  The extension and a number at the end are taken away, - and _ become spaces, the first letter gets a capital)
export const captionFromFile = (file) => {
  let name = String(file || '').split('/').pop();
  try {
    name = decodeURIComponent(name);
  } catch (error) {
    /* keep the name as it is */
  }
  name = name.replace(/\.[A-Za-z0-9]+$/, '');
  if (/^[a-z]+-./.test(name)) name = name.slice(name.indexOf('-') + 1);
  name = name.replace(/[-_\s]*\d+$/, '');
  name = name.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').replace(/'/g, '’').trim();
  return name.charAt(0).toUpperCase() + name.slice(1);
};

// Turns the text below the "---" block into a list of blocks:
// heading, paragraph, list, quote (a tip box), divider and images (one block for pictures next to each other).
export const parseBlocks = (body) => {
  const lines = String(body || '').replace(/\r\n?/g, '\n').split('\n');
  const blocks = [];
  const blank = (line) => line.trim() === '';
  const startsBlock = (line) =>
    /^#{1,3}\s/.test(line) || /^[-*]\s+/.test(line) || /^\d+[.)]\s+/.test(line) || /^>/.test(line) ||
    IMAGE_LINE.test(line.trim()) || /^(-{3,}|\*{3,})\s*$/.test(line.trim());

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (blank(line)) {
      i += 1;
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.+?)\s*#*\s*$/);
    if (heading) {
      blocks.push({ type: 'heading', level: heading[1].length >= 3 ? 3 : 2, text: heading[2] });
      i += 1;
      continue;
    }

    if (/^(-{3,}|\*{3,})\s*$/.test(line.trim())) {
      blocks.push({ type: 'divider' });
      i += 1;
      continue;
    }

    if (IMAGE_LINE.test(line.trim())) {
      // Pictures on lines right under each other are ONE ROW. A blank line starts the next row.
      const rows = [];
      let row = [];
      while (i < lines.length) {
        if (blank(lines[i])) {
          let next = i;
          while (next < lines.length && blank(lines[next])) next += 1;
          if (next < lines.length && IMAGE_LINE.test(lines[next].trim())) {
            if (row.length) rows.push(row);
            row = [];
            i = next;
            continue;
          }
          break; // text follows: the pictures end here
        }
        const image = lines[i].trim().match(IMAGE_LINE);
        if (!image) break;
        const title = (image[3] || '').trim();
        const words = title.toLowerCase().split(/\s+/).filter(Boolean);
        const onlyKeywords = words.length > 0 && words.every((word) => KEYWORDS.includes(word));
        const hint = onlyKeywords ? words.find((word) => word === 'landscape' || word === 'portrait') || '' : '';
        const file = image[2].trim().replace(/^<(.*)>$/, '$1');
        const fromName = captionFromFile(file);
        // caption: the text in the quotes if there is one, otherwise the file name ("nocaption" = none)
        const caption = onlyKeywords ? (words.includes('nocaption') ? '' : fromName) : title || fromName;
        row.push({ alt: image[1] || fromName, src: resolveImage(file), hint, caption });
        i += 1;
      }
      if (row.length) rows.push(row);
      blocks.push({ type: 'images', rows, items: [].concat(...rows) });
      continue;
    }

    if (/^>/.test(line)) {
      const quote = [];
      while (i < lines.length && /^>/.test(lines[i])) {
        quote.push(lines[i].replace(/^>\s?/, ''));
        i += 1;
      }
      blocks.push({ type: 'quote', text: quote.join(' ').trim() });
      continue;
    }

    const bullet = /^[-*]\s+/.test(line);
    const numbered = /^\d+[.)]\s+/.test(line);
    if (bullet || numbered) {
      const marker = bullet ? /^[-*]\s+/ : /^\d+[.)]\s+/;
      const items = [];
      while (i < lines.length && marker.test(lines[i])) {
        items.push(lines[i].replace(marker, '').trim());
        i += 1;
      }
      blocks.push({ type: 'list', ordered: numbered, items });
      continue;
    }

    const paragraph = [];
    while (i < lines.length && !blank(lines[i]) && (paragraph.length === 0 || !startsBlock(lines[i]))) {
      paragraph.push(lines[i].trim());
      i += 1;
    }
    blocks.push({ type: 'paragraph', text: paragraph.join(' ') });
  }
  return blocks;
};

// The picture templates. A row of pictures (pictures on lines right under each other) is laid out by the
// shapes of its pictures: P = portrait, L = landscape.
//   P      one portrait picture            PP   two portraits            PPP  three portraits
//   L      one landscape, full width       LL   two landscapes side by side
//   PL/LP  a portrait and a landscape side by side, both the same height
// Any other mix is cut into the templates above (portraits up to 3 in a row, landscapes up to 2).
const TEMPLATES = ['P', 'PP', 'PPP', 'L', 'LL', 'PL', 'LP'];

const chunk = (list, sizes) => {
  const out = [];
  let index = 0;
  sizes.forEach((size) => {
    out.push(list.slice(index, index + size));
    index += size;
  });
  return out;
};

export const layoutRows = (rows, shapeOf) => {
  const result = [];
  const push = (items) => {
    const key = items.map((item) => (shapeOf(item) === 'landscape' ? 'L' : 'P')).join('');
    const kind = key.includes('P') && key.includes('L') ? 'mixed' : key.includes('L') ? 'landscapes' : 'portraits';
    result.push({ key, kind, items });
  };

  rows.forEach((row) => {
    const key = row.map((item) => (shapeOf(item) === 'landscape' ? 'L' : 'P')).join('');
    if (TEMPLATES.includes(key)) {
      push(row);
      return;
    }
    // cut the row into runs of the same shape, then into rows that fit a template
    const runs = [];
    row.forEach((item) => {
      const shape = shapeOf(item) === 'landscape' ? 'L' : 'P';
      const last = runs[runs.length - 1];
      if (last && last.shape === shape) last.items.push(item);
      else runs.push({ shape, items: [item] });
    });
    runs.forEach((run) => {
      const count = run.items.length;
      const sizes = [];
      if (run.shape === 'P') {
        if (count === 4) sizes.push(2, 2);
        else for (let left = count; left > 0; left -= 3) sizes.push(Math.min(3, left));
      } else {
        for (let left = count; left > 0; left -= 2) sizes.push(Math.min(2, left));
      }
      chunk(run.items, sizes).forEach(push);
    });
  });
  return result;
};

// A post can be about one place or about several (two bakeries, three shops...).
// The first place uses the plain names (address, price...), the next ones add -2, -3 ...
// (address-2, price-2 ...). "name" is the name of the place, shown when there is more than one.
const PLACE_FIELDS = ['name', 'address', 'map', 'price', 'hours', 'visited', 'website', 'instagram'];

export const getPlaces = (meta) => {
  const places = [];
  for (let number = 1; number <= 6; number += 1) {
    const suffix = number === 1 ? '' : `-${number}`;
    const place = {};
    let found = false;
    PLACE_FIELDS.forEach((field) => {
      const value = meta[field + suffix];
      if (value) {
        place[field] = value;
        found = true;
      }
    });
    if (found) places.push(place);
  }
  return places;
};
