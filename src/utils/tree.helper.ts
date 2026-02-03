import { UserNode } from '../models/UserNode';

/**
 * Flatten tree to get all nodes in sequential order (depth-first)
 * Used for sequential tree view
 */
export const flattenTree = (node: UserNode): UserNode[] => {
  const result: UserNode[] = [node];
  
  node.children.forEach((child) => {
    result.push(...flattenTree(child));
  });
  
  return result;
};

/**
 * Find a node by ID in the tree
 */
export const findNodeById = (tree: UserNode, id: string): UserNode | null => {
  if (tree.id === id) {
    return tree;
  }
  
  for (const child of tree.children) {
    const found = findNodeById(child, id);
    if (found) return found;
  }
  
  return null;
};

/**
 * Get breadcrumb path from root to target node
 */
export const getBreadcrumbPath = (tree: UserNode, targetId: string, path: UserNode[] = []): UserNode[] | null => {
  const currentPath = [...path, tree];
  
  if (tree.id === targetId) {
    return currentPath;
  }
  
  for (const child of tree.children) {
    const found = getBreadcrumbPath(child, targetId, currentPath);
    if (found) return found;
  }
  
  return null;
};

/**
 * Count total descendants of a node
 */
export const countDescendants = (node: UserNode): number => {
  let count = node.children.length;
  
  node.children.forEach((child) => {
    count += countDescendants(child);
  });
  
  return count;
};

/**
 * Remove a node by ID from the tree
 * Returns a new tree object (immutability)
 */
export const removeNodeFromTree = (tree: UserNode, nodeId: string): UserNode => {
  // If the node to delete is root, we can't remove it from parent (no parent), so return as is or handle upstream
  if (tree.id === nodeId) return tree;

  return {
    ...tree,
    // Recursively filter from children
    children: tree.children
      .filter((child) => child.id !== nodeId)
      .map((child) => removeNodeFromTree(child, nodeId)),
    // Remove from sideFriends if present
    sideFriends: tree.sideFriends
      ? tree.sideFriends.filter((friend) => friend.id !== nodeId)
      : undefined,
  };
};
