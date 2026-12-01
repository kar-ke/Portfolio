export const OTHER_WORLD_COPY = {
  leftLine1: 'Welcome',
  leftLine2: 'other',
  rightLine1: 'to my',
  rightLine2: 'world',
  leftSubtitle: 'Off the screen,',
  rightSubtitle: 'still very much me',
} as const;

export const PHOTO_WALL_CONFIG = {
  tileSizePx: 100,
  gapPx: 12,
  placeholderColor: '#D4D4D8',
  /** Alternating smooth horizontal marquee cycle durations (seconds) per row */
  rowDurationsSec: [42, 48, 39, 46, 43, 50, 40, 45, 44, 47, 41, 49] as readonly number[],
} as const;
