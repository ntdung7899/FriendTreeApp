/**
 * Service layer for friend tree operations
 * Future: Connect to real API here
 */

import { UserNode } from '../models/UserNode';
import { mockTreeData } from '../data/mockTree';

/**
 * Get the full friend tree
 * TODO: Replace with API call
 */
export const getFriendTree = async (): Promise<UserNode> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return mockTreeData;
};

/**
 * Get a specific user node by ID
 * TODO: Replace with API call
 */
export const getUserNode = async (userId: string): Promise<UserNode | null> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // For now, just return from mock data
  // In real implementation, this would call: GET /api/users/{userId}/tree
  return null; // Will be implemented with real API
};
