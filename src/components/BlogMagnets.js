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
      ?
    
