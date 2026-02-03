/**
 * Route names for bottom tab navigation
 */
export const ROUTES = {
  HOME: 'Home',
  FRIEND_TREE: 'FriendTree',
  PROFILE: 'Profile',
} as const;

// Bottom Tab Navigator param list
export type BottomTabParamList = {
  [ROUTES.HOME]: undefined;
  [ROUTES.FRIEND_TREE]: undefined;
  [ROUTES.PROFILE]: undefined;
};
