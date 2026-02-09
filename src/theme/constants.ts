/**
 * Theme Constants
 * Following UPPER_SNAKE_CASE convention for constants
 */

export const DEFAULT_THEME_SCHEME = 'minimalist';
export const DEFAULT_THEME_MODE = 'light';

export const THEME_STORAGE_KEY = 'todo-app-theme-preference';

export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const;

export const BREAKPOINTS = {
  XS: 0,
  SM: 600,
  MD: 960,
  LG: 1280,
  XL: 1920,
} as const;

export const Z_INDEX = {
  MODAL: 1300,
  DRAWER: 1200,
  APP_BAR: 1100,
  SNACKBAR: 1400,
} as const;
