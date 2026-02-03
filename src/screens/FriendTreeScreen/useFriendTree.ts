import { useState, useCallback } from 'react';
import { UserNode, BreadcrumbItem } from '../../models/UserNode';
import { mockTreeData } from '../../data/mockTree';
import { findNodeById, getBreadcrumbPath, removeNodeFromTree } from '../../utils/tree.helper';
import { ViewMode, VIEW_MODES } from '../../utils/constants';

/**
 * Custom hook for FriendTree business logic
 * Manages:
 * - Current node navigation
 * - View mode switching
 * - Breadcrumb generation
 */

export const useFriendTree = () => {
  const [treeData, setTreeData] = useState<UserNode>(mockTreeData);
  const [currentNode, setCurrentNode] = useState<UserNode>(mockTreeData);
  const [viewMode, setViewMode] = useState<ViewMode>(VIEW_MODES.CARD);

  /**
   * Navigate to a specific node by ID
   */
  const navigateToNode = useCallback((nodeId: string) => {
    const targetNode = findNodeById(treeData, nodeId);
    if (targetNode) {
      setCurrentNode(targetNode);
    }
  }, [treeData]);

  /**
   * Navigate to a child node
   */
  const navigateToChild = useCallback((child: UserNode) => {
    // Ensure we are setting the node from the current tree state
    const targetNode = findNodeById(treeData, child.id);
    if (targetNode) {
      setCurrentNode(targetNode);
    }
  }, [treeData]);

  /**
   * Navigate back to root
   */
  const navigateToRoot = useCallback(() => {
    setCurrentNode(treeData);
  }, [treeData]);

  /**
   * Get breadcrumb items for current node
   */
  const getBreadcrumbs = useCallback((): BreadcrumbItem[] => {
    const path = getBreadcrumbPath(treeData, currentNode.id);
    if (!path) return [];
    
    return path.map(node => ({
      id: node.id,
      name: node.name,
    }));
  }, [currentNode.id, treeData]);

  /**
   * Toggle view mode
   */
  const toggleViewMode = useCallback((mode: ViewMode) => {
    setViewMode(mode);
  }, []);

  /**
   * Delete a node
   */
  const deleteNode = useCallback((nodeId: string) => {
    // Update tree data
    const newTree = removeNodeFromTree(treeData, nodeId);
    setTreeData(newTree);

    // If deleted node was current node, go back to root (or parent if we could find it)
    if (currentNode.id === nodeId) {
      setCurrentNode(newTree); // Go to root
    } else {
      // Refresh current node from new tree to reflect changes (e.g. if child was deleted)
      const refreshedCurrent = findNodeById(newTree, currentNode.id);
      if (refreshedCurrent) {
        setCurrentNode(refreshedCurrent);
      } else {
        // Fallback to root if current node somehow got lost (e.g. it was a descendant of deleted node)
        setCurrentNode(newTree);
      }
    }
  }, [treeData, currentNode.id]);

  return {
    currentNode,
    viewMode,
    navigateToNode,
    navigateToChild,
    navigateToRoot,
    getBreadcrumbs,
    toggleViewMode,
    deleteNode,
  };
};
