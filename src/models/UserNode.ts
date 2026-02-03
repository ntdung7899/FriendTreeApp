/**
 * UserNode model - Represents a user in the friend tree
 */
export interface UserNode {
  id: string;
  name: string;
  level: number; // 0 = root, 1 = F1, 2 = F2, etc.
  avatar?: string; // URL or local image path
  
  // Tree structure
  children: UserNode[]; // Direct friends (main branch)
  sideFriends?: UserNode[]; // Side friends (displayed as side cards in sequential mode)
  
  // Metadata
  directFriendsCount?: number; // Total direct friends
  joinDate?: string;
}

/**
 * Breadcrumb item for navigation
 */
export interface BreadcrumbItem {
  id: string;
  name: string;
}
