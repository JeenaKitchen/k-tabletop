import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BlogMagnets.css';
import { useTranslation } from '../hooks/useTranslation';
import { blogPostList } from '../data/blogPostList';
import { blogMagnets, MAGNET_FOLDER, MAGNET_LAYOUTS, MOBILE_QUERY } from '../data/blogMagnets';
import { boundsFromAlpha, clamp, clampToZone, findOverlaps, moveWithCollisions } from '../utils/magnetLayout';

const DRAG_THRESHOLD = 5; // px of movement before a press turns into a drag
const BUBBLE_GAP = 14;

const COMING_SOON = { en: 'Coming soon', ko: '곧 만나요' };
const TAP_AGAIN = { en: 'Tap again to see the guides', ko: '한 번 더 누르면 가이드로 이동해요' };

const guideCount = (count, lang) =>
  lang === 'ko' ? `${count}개의 글` : `${count} ${count === 1 ? 'guide' : 'guides'}`;
const GROUP_LABEL = { en: 'Travel souvenir magnets', ko: '여행 기념 자석' };

const getInitialPositions = (layoutKey) =>
  Object.fromEntries(blogMagnets.map((magnet) => [magnet.id, { x: magnet[layoutKey].x, y: magnet[layoutKey].y }]));

// true while the phone layout (portrait picture) is in use
const useIsMobile = () => {
  const getMatches = () =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(MOBILE_QUERY).matches
      : false;
  const [isMobile, setIsMobile] = useState(getMatches);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    const query = window.matchMedia(MOBILE_QUERY);
    const onChange = (event) => setIsMobile(event.matches);
    setIsMobile(query.matches);
    if (query.addEventListener) {
      query.addEventListener('change', onChange);
      return () => query.removeEventListener('change', onChange);
    }
    query.addListener(onChange);
    return () => query.removeListener(onChange);
  }, []);

  return isMobile;
};

// Looks at the PNG's transparency to find how much of the file is empty margin
const measureTrim = (image) => {
  try {
    const scale = 160 / Math.max(image.naturalWidth, image.naturalHeight);
    const width = Math.max(1, Math.round(image.naturalWidth * scale));
    const height = Math.max(1, Math.round(image.naturalHeight * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) return null;
    context.drawImage(image, 0, 0, width, height);
    return boundsFromAlpha(context.getImageData(0, 0, width, height).data, width, height);
  } catch (error) {
    return null;
  }
};

const ZERO_TRIM = { l: 0, t: 0, r: 0, b: 0 };

const BlogMagnets = () => {
  const { currentLanguage } = useTranslation('common');
  const navigate = useNavigate();
  const lang = currentLanguage === 'ko' ? 'ko' : 'en';
  const blogBase = lang === 'ko' ? '/kr/blog' : '/blog';
  const debug = useMemo(
    () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('magnets') === 'debug',
    []
  );

  const isMobile = useIsMobile();
  const layoutKey = isMobile ? 'mobile' : 'desktop';
  const layout = MAGNET_LAYOUTS[layoutKey];

  const stageRef = useRef(null);
  const bubbleRef = useRef(null);
  const dragRef = useRef(null);
  const movedRef = useRef(false);
  const pointerTypeRef = useRef('mouse');
  const previousLayoutRef = useRef(layoutKey);

  const [stage, setStage] = useState({ w: 0, h: 0 });
  const [savedPositions, setPositions] = useState(() => getInitialPositions(layoutKey)); // % of the picture (where each magnet was placed)
  const [shapes, setShapes] = useState({}); // visible aspect + transparent margins, measured on load
  const [order, setOrder] = useState(() => blogMagnets.map((magnet) => magnet.id)); // last = on top
  const [draggingId, setDraggingId] = useState(null);
  const [hoverId, setHoverId] = useState(null);
  const [focusId, setFocusId] = useState(null);
  const [touchId, setTouchId] = useState(null); // magnet whose bubble was opened by a first tap
  const [bubble, setBubble] = useState({ id: null, w: 0, h: 0 });

  // Switching between the landscape and portrait picture starts that layout from its own positions
  useEffect(() => {
    if (previousLayoutRef.current === layoutKey) return;
    previousLayoutRef.current = layoutKey;
    setPositions(getInitialPositions(layoutKey));
    setHoverId(null);
    setFocusId(null);
    setTouchId(null);
  }, [layoutKey]);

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
      x: (layout.zone.left / 100) * stage.w,
      y: (layout.zone.top / 100) * stage.h,
      w: ((layout.zone.right - layout.zone.left) / 100) * stage.w,
      h: ((layout.zone.bottom - layout.zone.top) / 100) * stage.h,
    }),
    [layout, stage]
  );
  const gapPx = (layout.gap / 100) * stage.w;

  const rectFor = useCallback(
    (magnet, position) => {
      const w = (magnet[layoutKey].width / 100) * stage.w;
      const aspect = (shapes[magnet.id] && shapes[magnet.id].aspect) || magnet.aspect;
      return { x: (position.x / 100) * stage.w, y: (position.y / 100) * stage.h, w, h: w / aspect };
    },
    [layoutKey, stage, shapes]
  );

  // The positions shown on screen: the saved positions, kept inside the zone.
  // The saved positions are never changed by this, so a picture that is still loading (its size is
  // small for a moment) cannot push the magnets to the wrong place for good.
  const positions = useMemo(() => {
    if (!stage.w || !stage.h) return savedPositions;
    const shown = {};
    blogMagnets.forEach((magnet) => {
      const current = savedPositions[magnet.id] || { x: magnet[layoutKey].x, y: magnet[layoutKey].y };
      const clamped = clampToZone(rectFor(magnet, current), zonePx);
      shown[magnet.id] = { x: (clamped.x / stage.w) * 100, y: (clamped.y / stage.h) * 100 };
    });
    return shown;
  }, [savedPositions, layoutKey, stage, zonePx, rectFor]);

  // Development only: warn when the starting layout has magnets on top of each other
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' || !stage.w) return;
    const start = getInitialPositions(layoutKey);
    const rects = blogMagnets.map((magnet) => ({ id: magnet.id, ...rectFor(magnet, start[magnet.id]) }));
    const pairs = findOverlaps(rects, gapPx);
    if (pairs.length) {
      // eslint-disable-next-line no-console
      console.warn(`[magnets] (${layoutKey}) These magnets start on top of each other:`, pairs);
    }
  }, [layoutKey, stage, rectFor, gapPx]);

  /* ---------- touch: a tap outside the magnets closes the open bubble ---------- */
  useEffect(() => {
    if (!touchId) return undefined;
    const onPointerDown = (event) => {
      if (!event.target.closest || !event.target.closest('[data-magnet]')) setTouchId(null);
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => document.removeEventListener('pointerdown', onPointerDown, true);
  }, [touchId]);

  /* ---------- dragging ---------- */
  const pointerInStage = (event) => {
    const rect = stageRef.current.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const handlePointerDown = (event, magnet) => {
    if (event.button !== undefined && event.button !== 0) return;
    pointerTypeRef.current = event.pointerType || 'mouse';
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
      setTouchId(null);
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
        console.log(`[magnets] ${layoutKey} positions`, JSON.stringify(rounded));
      }
    }
  };

  const handleClick = (event, magnet, url) => {
    if (movedRef.current) {
      event.preventDefault();
      return;
    }

    // Touch: the first tap opens the speech bubble, the second tap opens the post.
    // (event.detail is 0 for clicks made by screen readers and the keyboard, which open directly.)
    if (pointerTypeRef.current === 'touch' && event.detail > 0) {
      if (touchId !== magnet.id) {
        event.preventDefault();
        setTouchId(magnet.id);
        return;
      }
    }

    if (!url) return;
    // let the browser handle ctrl/cmd/shift-click (open in a new tab or window)
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
    event.preventDefault();
    // state.scrollToList makes the blog page scroll down to the list of guides
    navigate(url, { state: { scrollToList: true } });
  };

  /* ---------- speech bubble ---------- */
  const activeId = draggingId ? null : hoverId || focusId || touchId;
  const activeMagnet = blogMagnets.find((magnet) => magnet.id === activeId) || null;
  const activeCount = activeMagnet ? blogPostList.filter((post) => post.city === activeMagnet.city).length : 0;
  const bubbleTitle = activeMagnet ? activeMagnet.label[lang] : '';
  let bubbleNote = '';
  if (activeMagnet) {
    if (activeCount === 0) bubbleNote = COMING_SOON[lang];
    else if (activeId === touchId && !hoverId && !focusId) bubbleNote = TAP_AGAIN[lang];
    else bubbleNote = guideCount(activeCount, lang);
  }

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
    bubbleBelow = rect.y - height - BUBBLE_GAP < layout.navClearance;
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

  const handleImageLoad = (event, magnet) => {
    const image = event.currentTarget;
    if (!image.naturalWidth || !image.naturalHeight) return;
    const trim = measureTrim(image) || ZERO_TRIM;
    const aspect =
      ((1 - trim.l - trim.r) * image.naturalWidth) / ((1 - trim.t - trim.b) * image.naturalHeight);
    setShapes((prev) => {
      const old = prev[magnet.id];
      const same =
        old &&
        Math.abs(old.aspect - aspect) < 0.001 &&
        ['l', 't', 'r', 'b'].every((side) => Math.abs(old.trim[side] - trim[side]) < 0.001);
      return same ? prev : { ...prev, [magnet.id]: { aspect, trim } };
    });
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
            left: `${layout.zone.left}%`,
            top: `${layout.zone.top}%`,
            width: `${layout.zone.right - layout.zone.left}%`,
            height: `${layout.zone.bottom - layout.zone.top}%`,
          }}
        />
      )}

      {blogMagnets.map((magnet) => {
        const position = positions[magnet.id] || { x: magnet[layoutKey].x, y: magnet[layoutKey].y };
        // The magnet opens the list of guides of its city (the filter below the hero)
        const url = `${blogBase}?country=${magnet.country}&city=${magnet.city}#blog-posts`;
        const label = magnet.label[lang];
        const shape = shapes[magnet.id];
        const aspect = (shape && shape.aspect) || magnet.aspect;
        const trim = (shape && shape.trim) || ZERO_TRIM;
        const visibleW = 1 - trim.l - trim.r;
        const visibleH = 1 - trim.t - trim.b;
        const isDragging = draggingId === magnet.id;

        const common = {
          className: `blog-magnet${isDragging ? ' is-dragging' : ''}${magnet.decoration ? ' is-decoration' : ''}`,
          style: {
            left: `${position.x}%`,
            top: `${position.y}%`,
            width: `${magnet[layoutKey].width}%`,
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

        // The magnet box is the visible part; the picture is shifted so the empty margins hang outside it
        const image = (
          <img
            src={`${MAGNET_FOLDER}${magnet.file}`}
            alt={magnet.decoration ? '' : label}
            draggable={false}
            style={{
              width: `${100 / visibleW}%`,
              height: `${100 / visibleH}%`,
              left: `${-(trim.l / visibleW) * 100}%`,
              top: `${-(trim.t / visibleH) * 100}%`,
            }}
            onLoad={(event) => handleImageLoad(event, magnet)}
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

        return (
          <a
            key={magnet.id}
            href={url}
            {...common}
            {...hoverProps}
            aria-label={`${label}, ${guideCount(blogPostList.filter((post) => post.city === magnet.city).length, lang)}`}
            onClick={(event) => handleClick(event, magnet, url)}
          >
            {image}
          </a>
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
