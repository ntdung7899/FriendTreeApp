/**
 * App-wide constants
 */

export const APP_NAME = 'FriendTree';

export const SCREEN_NAMES = {
  FRIEND_TREE: 'FriendTreeScreen',
} as const;

export const VIEW_MODES = {
  CARD: 'card',
  SEQUENTIAL: 'sequential',
} as const;

export type ViewMode = typeof VIEW_MODES[keyof typeof VIEW_MODES];

export const LEVEL_LABELS: Record<number, string> = {
  0: 'Bạn',
  1: 'F1',
  2: 'F2',
  3: 'F3',
  4: 'F4',
  5: 'F5',
};

export const ANIMATION_DURATION = 300;
