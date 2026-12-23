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

// ![alt](file name.jpg "landscape")  - file names may contain spaces
const IMAGE_LINE = /^!\[([^\]]*)\]\(\s*(.+?)(?:\s+"([^"]*)")?\s*\)\s*$/;
const HINTS = ['landscape', 'portrait'];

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
      const items = [];
      while (i < lines.length) {
        if (blank(lines[i])) {
          i += 1;
          continue;
        }
        const image = lines[i].trim().match(IMAGE_LINE);
        if (!image) break;
        const title = image[3] || '';
        const hint = HINTS.includes(title.toLowerCase()) ? title.toLowerCase() : '';
        const file = image[2].trim().replace(/^<(.*)>$/, '$1');
        items.push({ alt: image[1], src: resolveImage(file), hint, caption: hint ? '' : title });
        i += 1;
      }
      blocks.push({ type: 'images', items });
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

// Pictures next to each other become rows:
//  - a landscape picture gets a row of its own (1 column)
//  - portrait pictures share a row of up to 2 pictures (3 pictures are shown 2 + 1, 4 pictures 2 + 2)
export const groupImageRuns = (items, orientationOf) => {
  const groups = [];
  let run = [];
  const flush = () => {
    if (!run.length) return;
    const count = run.length;
    const columns = Math.min(count, 2);
    groups.push({ type: 'portrait', columns, items: run });
    run = [];
  };

  items.forEach((item) => {
    if (orientationOf(item) === 'landscape') {
      flush();
      groups.push({ type: 'landscape', items: [item] });
    } else {
      run.push(item);
    }
  });
  flush();
  return groups;
};
