import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BlogMagnets.css';
import { useTranslation } from '../hooks/useTranslation';
import { getBlogPosts } from '../data/favouritesCollectionData';
import { blogMagnets, MAGNET_FOLDER, MAGNET_GAP, MAGNET_ZONE } from '../data/blogMagnets';
import { clamp, clampToZone, findOverlaps, moveWithCollisions } from '../utils/magnetLayout';

const DRAG_THRESHOLD = 5; // px of movement before a press turns into a drag
const NAV_CLEARANCE = 64; // the bubble flips below a magnet when it would run under the nav bar
const BUBBLE_GAP = 14;

const COMING_SOON = { en: 'Coming soon', ko: '곧 만나요' };
const GROUP_LABEL = { en: 'Travel souvenir magnets', ko: '여행 기념 자석' };

const getInitialPositions = () =>
  Object.fromEntries(blogMagnets.map((magnet) => [magnet.id, { x: magnet.x, y: magnet.y }]));

const BlogMagnets = () => {
  const { currentLanguage } = useTranslation('common');
  const navigate = useNavigate();
  const lang = currentLanguage === 'ko' ? 'ko' : 'en';
  const blogBase = lang === 'ko' ? '/kr/blog' : '/blog';
  const posts = useMemo(() => getBlogPosts(currentLanguage), [currentLanguage]);
  const debug = useMemo(
    () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('magnets') === 'debug',
    []
  );

  const stageRef = useRef(null);
  const bubbleRef = useRef(null);
  const dragRef = useRef(null);
  const movedRef = useRef(false);

  const [stage, setStage] = useState({ w: 0, h: 0 });
  const [positions, setPositions] = useState(getInitialPositions); // % of the picture
  const [aspects, setAspects] = useState({}); // real image ratios, filled in on load
  const [order, setOrder] = useState(() => blogMagnets.map((magnet) => magnet.id)); // last = on top
  const [draggingId, setDraggingId] = useState(null);
  const [hoverId, setHoverId] = useState(null);
  const [focusId, setFocusId] = useState(null);
  const [bubble, setBubble] = useState({ id: null, w: 0, h: 0 });

  /* ---------- size of the picture (the "stage") ---------- */
  useEffect(() => {
    const element = stageRef.current;
    if (!element) return undefined;

    const read = () => {
      const rect = element.getBoundingClientRect();
      setStage((prev) => (prev.w === rect.width && prev.h === rect.height ? prev : { w: rect.width, h: rect.height }));
    };
    read();

    if (typeof ResizeObserver === 'function') {
      const observer = new ResizeObserver(read);
      observer.observe(element);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, []);

  /* ---------- geometry (everything below works in pixels of the stage) ---------- */
  const zonePx = useMemo(
    () => ({
      x: (MAGNET_ZONE.left / 100) * stage.w,
      y: (MAGNET_ZONE.top / 100) * stage.h,
      w: ((MAGNET_ZONE.right - MAGNET_ZONE.left) / 100) * stage.w,
      h: ((MAGNET_ZONE.bottom - MAGNET_ZONE.top) / 100) * stage.h,
    }),
    [stage]
  );
  const gapPx = (MAGNET_GAP / 100) * stage.w;

  const rectFor = useCallback(
    (magnet, position) => {
      const w = (magnet.width / 100) * stage.w;
      const aspect = aspects[magnet.id] || magnet.aspect;
      return { x: (position.x / 100) * stage.w, y: (position.y / 100) * stage.h, w, h: w / aspect };
    },
    [stage, aspects]
  );

  // Keep every magnet inside the zone when the size or the real image ratios change
  useEffect(() => {
    if (!stage.w || !stage.h) return;
    setPositions((prev) => {
      let changed = false;
      const next = {};
      blogMagnets.forEach((magnet) => {
        const clamped = clampToZone(rectFor(magnet, prev[magnet.id]), zonePx);
        const x = (clamped.x / stage.w) * 100;
        const y = (clamped.y / stage.h) * 100;
        if (Math.abs(x - prev[magnet.id].x) > 0.001 || Math.abs(y - prev[magnet.id].y) > 0.001) changed = true;
        next[magnet.id] = { x, y };
      });
      return changed ? next : prev;
    });
  }, [stage, zonePx, rectFor]);

  // Development only: warn when the starting layout has magnets on top of each other
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' || !stage.w) return;
    const start = getInitialPositions();
    const rects = blogMagnets.map((magnet) => ({ id: magnet.id, ...rectFor(magnet, start[magnet.id]) }));
    const pairs = findOverlaps(rects, gapPx);
    if (pairs.length) {
      // eslint-disable-next-line no-console
      console.warn('[magnets] These magnets start on top of each other:', pairs);
    }
  }, [stage, rectFor, gapPx]);

  /* ---------- dragging ---------- */
  const pointerInStage = (event) => {
    const rect = stageRef.current.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const handlePointerDown = (event, magnet) => {
    if (event.button !== undefined && event.button !== 0) return;
    const pointer = pointerInStage(event);
    const rect = rectFor(magnet, positions[magnet.id]);
    dragRef.current = {
      id: magnet.id,
      pointerId: event.pointerId,
      offsetX: pointer.x - rect.x,
      offsetY: pointer.y - rect.y,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    };
    movedRef.current = false;
    if (event.currentTarget.setPointerCapture) {
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch (error) {
        /* the pointer is already gone */
      }
    }
    setOrder((prev) => [...prev.filter((id) => id !== magnet.id), magnet.id]);
  };

  const handlePointerMove = (event, magnet) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== magnet.id || drag.pointerId !== event.pointerId) return;

    if (!drag.moved) {
      if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < DRAG_THRESHOLD) return;
      drag.moved = true;
      movedRef.current = true;
      setDraggingId(magnet.id);
    }

    const pointer = pointerInStage(event);
    const current = rectFor(magnet, positions[magnet.id]);
    const others = blogMagnets
      .filter((other) => other.id !== magnet.id)
      .map((other) => rectFor(other, positions[other.id]));
    const next = moveWithCollisions(
      current,
      { x: pointer.x - drag.offsetX, y: pointer.y - drag.offsetY },
      others,
      zonePx,
      gapPx
    );
    setPositions((prev) => ({
      ...prev,
      [magnet.id]: { x: (next.x / stage.w) * 100, y: (next.y / stage.h) * 100 },
    }));
  };

  const endDrag = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setDraggingId(null);
    if (drag.moved) {
      // The click that follows a drag must not open the post
      setTimeout(() => {
        movedRef.current = false;
      }, 0);
      if (debug) {
        const rounded = Object.fromEntries(
          Object.entries(positions).map(([id, p]) => [id, { x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 }])
        );
        // eslint-disable-next-line no-console
        console.log('[magnets] positions', JSON.stringify(rounded));
      }
    }
  };

  const handleClick = (event, url) => {
    if (movedRef.current) {
      event.preventDefault();
      return;
    }
    if (!url) return;
    // let the browser handle ctrl/cmd/shift-click (open in a new tab or window)
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
    event.preventDefault();
    navigate(url);
  };

  /* ---------- speech bubble ---------- */
  const activeId = draggingId ? null : hoverId || focusId;
  const activeMagnet = blogMagnets.find((magnet) => magnet.id === activeId) || null;
  const activePost = activeMagnet && activeMagnet.postSlug ? posts.find((post) => post.slug === activeMagnet.postSlug) : null;
  const bubbleTitle = activeMagnet ? (activePost ? activePost.title : activeMagnet.label[lang]) : '';
  const bubbleNote = activeMagnet && !activePost ? COMING_SOON[lang] : '';

  useLayoutEffect(() => {
    if (!activeId || !bubbleRef.current) return;
    const rect = bubbleRef.current.getBoundingClientRect();
    setBubble((prev) =>
      prev.id === activeId && prev.w === rect.width && prev.h === rect.height
        ? prev
        : { id: activeId, w: rect.width, h: rect.height }
    );
  }, [activeId, bubbleTitle, bubbleNote]);

  let bubbleStyle = null;
  let bubbleBelow = false;
  const bubbleReady = Boolean(activeMagnet) && bubble.id === activeId && stage.w > 0;
  if (activeMagnet && stage.w > 0) {
    const rect = rectFor(activeMagnet, positions[activeMagnet.id]);
    const width = bubbleReady ? bubble.w : 0;
    const height = bubbleReady ? bubble.h : 0;
    const centerX = rect.x + rect.w / 2;
    const left = clamp(centerX - width / 2, 8, Math.max(8, stage.w - width - 8));
    bubbleBelow = rect.y - height - BUBBLE_GAP < NAV_CLEARANCE;
    const top = bubbleBelow ? rect.y + rect.h + BUBBLE_GAP : rect.y - height - BUBBLE_GAP;
    bubbleStyle = { left, top, '--tail-x': `${clamp(centerX - left, 18, Math.max(18, width - 18))}px` };
  }

  const isFocusVisible = (element) => {
    try {
      return element.matches(':focus-visible');
    } catch (error) {
      return true;
    }
  };

  /* ---------- render ---------- */
  return (
    <div
      className={`blog-magnets${debug ? ' blog-magnets--debug' : ''}`}
      ref={stageRef}
      role="group"
      aria-label={GROUP_LABEL[lang]}
    >
      {debug && (
        <div
          className="blog-magnets__zone"
          style={{
            left: `${MAGNET_ZONE.left}%`,
            top: `${MAGNET_ZONE.top}%`,
            width: `${MAGNET_ZONE.right - MAGNET_ZONE.left}%`,
            height: `${MAGNET_ZONE.bottom - MAGNET_ZONE.top}%`,
          }}
        />
      )}

      {blogMagnets.map((magnet) => {
        const position = positions[magnet.id];
        const post = magnet.postSlug ? posts.find((item) => item.slug === magnet.postSlug) : null;
        const url = post ? `${blogBase}/${post.slug}` : null;
        const label = magnet.label[lang];
        const aspect = aspects[magnet.id] || magnet.aspect;
        const isDragging = draggingId === magnet.id;

        const common = {
          className: `blog-magnet${isDragging ? ' is-dragging' : ''}${magnet.decoration ? ' is-decoration' : ''}`,
          style: {
            left: `${position.x}%`,
            top: `${position.y}%`,
            width: `${magnet.width}%`,
            aspectRatio: String(aspect),
            zIndex: order.indexOf(magnet.id) + 1,
          },
          'data-magnet': magnet.id,
          onPointerDown: (event) => handlePointerDown(event, magnet),
          onPointerMove: (event) => handlePointerMove(event, magnet),
          onPointerUp: endDrag,
          onPointerCancel: endDrag,
          onDragStart: (event) => event.preventDefault(),
        };

        const image = (
          <img
            src={`${MAGNET_FOLDER}${magnet.file}`}
            alt={magnet.decoration ? '' : post ? post.title : label}
            draggable={false}
            onLoad={(event) => {
              const { naturalWidth, naturalHeight } = event.currentTarget;
              if (naturalWidth && naturalHeight) {
                setAspects((prev) =>
                  Math.abs((prev[magnet.id] || 0) - naturalWidth / naturalHeight) < 0.001
                    ? prev
                    : { ...prev, [magnet.id]: naturalWidth / naturalHeight }
                );
              }
            }}
          />
        );

        if (magnet.decoration) {
          return (
            <div key={magnet.id} {...common} aria-hidden="true">
              {image}
            </div>
          );
        }

        const hoverProps = {
          onPointerEnter: (event) => {
            if (event.pointerType !== 'touch') setHoverId(magnet.id);
          },
          onPointerLeave: () => setHoverId((current) => (current === magnet.id ? null : current)),
          onFocus: (event) => {
            if (isFocusVisible(event.currentTarget)) setFocusId(magnet.id);
          },
          onBlur: () => setFocusId((current) => (current === magnet.id ? null : current)),
        };

        if (url) {
          return (
            <a key={magnet.id} href={url} {...common} {...hoverProps} onClick={(event) => handleClick(event, url)}>
              {image}
            </a>
          );
        }

        return (
          <button
            key={magnet.id}
            type="button"
            {...common}
            {...hoverProps}
            aria-label={`${label}, ${COMING_SOON[lang]}`}
            onClick={(event) => handleClick(event, null)}
          >
            {image}
          </button>
        );
      })}

      {activeMagnet && bubbleStyle && (
        <div
          ref={bubbleRef}
          className={`blog-magnet-bubble${bubbleBelow ? ' is-below' : ''}${bubbleReady ? ' is-ready' : ''}`}
          style={bubbleStyle}
          aria-hidden="true"
        >
          <span className="blog-magnet-bubble__title">{bubbleTitle}</span>
          {bubbleNote && <span className="blog-magnet-bubble__note">{bubbleNote}</span>}
        </div>
      )}
    </div>
  );
};

export default BlogMagnets;
