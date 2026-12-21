// Pure helpers for the blog hero magnets. Rectangles are { x, y, w, h } in pixels.

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// True when two rectangles overlap or are closer than `gap` pixels.
export const overlaps = (a, b, gap = 0) =>
  a.x < b.x + b.w + gap &&
  b.x < a.x + a.w + gap &&
  a.y < b.y + b.h + gap &&
  b.y < a.y + a.h + gap;

// Keeps the whole rectangle inside the zone.
export const clampToZone = (rect, zone) => ({
  ...rect,
  x: clamp(rect.x, zone.x, Math.max(zone.x, zone.x + zone.w - rect.w)),
  y: clamp(rect.y, zone.y, Math.max(zone.y, zone.y + zone.h - rect.h)),
});

// Space between two rectangles (negative while they overlap).
const clearance = (a, b) =>
  Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w), b.y - (a.y + a.h), a.y - (b.y + b.h));

const minClearance = (rect, others) =>
  others.length ? Math.min(...others.map((other) => clearance(rect, other))) : Infinity;

// A step is fine when it keeps the required gap, or at least does not get closer
// (so a magnet that starts out too close to another one can still move away).
const canStep = (from, to, others, gap) => {
  const next = minClearance(to, others);
  return next >= gap || next >= minClearance(from, others) - 1e-9;
};

// Moves `current` toward `target` in small steps. A magnet stops when it touches another one
// and slides along it, so it can never jump over or through a neighbour.
export const moveWithCollisions = (current, target, others, zone, gap = 0, stepSize = 4) => {
  const goal = clampToZone({ ...current, x: target.x, y: target.y }, zone);
  const dx = goal.x - current.x;
  const dy = goal.y - current.y;
  const distance = Math.hypot(dx, dy);
  if (distance === 0) return current;

  const steps = Math.max(1, Math.ceil(distance / stepSize));
  const sx = dx / steps;
  const sy = dy / steps;
  let position = { ...current };

  for (let i = 0; i < steps; i += 1) {
    const both = { ...position, x: position.x + sx, y: position.y + sy };
    const xOnly = { ...position, x: position.x + sx };
    const yOnly = { ...position, y: position.y + sy };

    if (canStep(position, both, others, gap)) position = both;
    else if (sx !== 0 && canStep(position, xOnly, others, gap)) position = xOnly;
    else if (sy !== 0 && canStep(position, yOnly, others, gap)) position = yOnly;
  }

  return position;
};

// Pairs of ids whose rectangles overlap (used to warn about a bad starting layout).
export const findOverlaps = (items, gap = 0) => {
  const pairs = [];
  for (let i = 0; i < items.length; i += 1) {
    for (let j = i + 1; j < items.length; j += 1) {
      if (overlaps(items[i], items[j], gap)) pairs.push([items[i].id, items[j].id]);
    }
  }
  return pairs;
};

// Finds the visible part of an image from its alpha channel (RGBA bytes).
// Returns the transparent margins as fractions of the image size, or null when nothing is visible.
export const boundsFromAlpha = (data, width, height, threshold = 24) => {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (data[(y * width + x) * 4 + 3] > threshold) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return null;
  return {
    l: minX / width,
    t: minY / height,
    r: 1 - (maxX + 1) / width,
    b: 1 - (maxY + 1) / height,
  };
};
