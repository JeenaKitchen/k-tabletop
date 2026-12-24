import React, { useState } from 'react';
import { layoutRows, parseInline } from '../utils/blogMarkdown';

// Draws text with **bold**, *italic* and [links](...)
const Inline = ({ text }) =>
  parseInline(text).map((token, index) => {
    if (token.type === 'strong') return <strong key={index}>{token.text}</strong>;
    if (token.type === 'em') return <em key={index}>{token.text}</em>;
    if (token.type === 'link') {
      const external = /^https?:\/\//i.test(token.href);
      return (
        <a
          key={index}
          href={token.href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {token.text}
        </a>
      );
    }
    return <React.Fragment key={index}>{token.text}</React.Fragment>;
  });

// A lightbulb (stroke style) in front of a tip
const LightbulbIcon = () => (
  <svg className="guide-tip__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </svg>
);

// Pictures are laid out by templates (see layoutRows in utils/blogMarkdown.js):
// P, PP, PPP (portraits), L, LL (landscapes) and PL / LP (a portrait and a landscape at the same height).
// The shape of a picture is read from the picture once it has loaded, or from a "landscape" / "portrait"
// hint in the text file (a hint avoids the page moving while the pictures load).
const Images = ({ rows }) => {
  const [shapes, setShapes] = useState({});

  const shapeOf = (item) => item.hint || shapes[item.src] || 'portrait';
  const handleLoad = (item) => (event) => {
    const { naturalWidth, naturalHeight } = event.currentTarget;
    if (!naturalWidth || !naturalHeight) return;
    const shape = naturalWidth / naturalHeight > 1.15 ? 'landscape' : 'portrait';
    setShapes((prev) => (prev[item.src] === shape ? prev : { ...prev, [item.src]: shape }));
  };

  return layoutRows(rows, shapeOf).map((row, rowIndex) => (
    <div className={`guide-row guide-row--${row.kind} guide-row--${row.key}`} key={rowIndex}>
      {row.items.map((item) => {
        const shape = shapeOf(item);
        return (
          <figure className={`guide-figure guide-figure--${shape}`} key={item.src}>
            <img src={item.src} alt={item.alt} loading="lazy" decoding="async" onLoad={handleLoad(item)} />
            {item.caption && <figcaption>{item.caption}</figcaption>}
          </figure>
        );
      })}
    </div>
  ));
};

const BlogMarkdown = ({ blocks }) =>
  blocks.map((block, index) => {
    switch (block.type) {
      case 'heading':
        return block.level === 3 ? (
          <h3 className="guide-h3" key={index}>
            <Inline text={block.text} />
          </h3>
        ) : (
          <h2 className="guide-h2" key={index}>
            <Inline text={block.text} />
          </h2>
        );
      case 'paragraph':
        return (
          <p className="guide-p" key={index}>
            <Inline text={block.text} />
          </p>
        );
      case 'list': {
        const Tag = block.ordered ? 'ol' : 'ul';
        return (
          <Tag className="guide-list" key={index}>
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>
                <Inline text={item} />
              </li>
            ))}
          </Tag>
        );
      }
      case 'quote':
        return (
          <aside className="guide-tip" key={index}>
            <LightbulbIcon />
            <span>
              <Inline text={block.text} />
            </span>
          </aside>
        );
      case 'divider':
        return <hr className="guide-divider" key={index} />;
      case 'images':
        return <Images rows={block.rows} key={index} />;
      default:
        return null;
    }
  });

export default BlogMarkdown;
