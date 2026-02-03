import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { UserNode } from '../../models/UserNode';
import { UserCard } from './UserCard';
import { SideBranchCard } from './SideBranchCard';
import { UserInfoModal } from '../common/UserInfoModal';
import { flattenTree } from '../../utils/tree.helper';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

/**
 * SequentialTree - MODE 2
 * Displays tree as a vertical timeline with main branch and side branches
 * - Main branch: vertical line connecting nodes
 * - Side friends: displayed to the right of their parent node
 */

interface SequentialTreeProps {
  rootNode: UserNode;
  onDeleteNode?: (userId: string) => void;
}

export const SequentialTree: React.FC<SequentialTreeProps> = ({ rootNode, onDeleteNode }) => {
  const [selectedUser, setSelectedUser] = useState<UserNode | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleUserPress = (user: UserNode) => {
    setSelectedUser(user);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setTimeout(() => setSelectedUser(null), 300);
  };

  // Flatten tree to get all nodes in sequential order (first child path)
  const getSequentialNodes = (node: UserNode): UserNode[] => {
    const nodes: UserNode[] = [node];
    if (node.children.length > 0) {
      // Follow first child as main branch
      nodes.push(...getSequentialNodes(node.children[0]));
    }
    return nodes;
  };

  const sequentialNodes = getSequentialNodes(rootNode);

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {sequentialNodes.map((node, index) => (
          <View key={node.id} style={styles.nodeContainer}>
            {/* Main branch line (before node, except for first) */}
            {index > 0 && <View style={styles.branchLineTop} />}

            <View style={styles.nodeRow}>
              {/* Left side: Main node with branch connector */}
              <View style={styles.mainBranch}>
                {/* Branch connector dot */}
                {index > 0 && <View style={styles.branchDot} />}
                
                {/* User Card */}
                <View style={styles.mainCard}>
                  <UserCard 
                    user={node} 
                    compact 
                    onPress={() => handleUserPress(node)}
                  />
                </View>
              </View>

              {/* Right side: Side friends (if any) */}
              {node.sideFriends && node.sideFriends.length > 0 && (
                <View style={styles.sideBranch}>
                  {/* Horizontal connector line */}
                  <View style={styles.sideBranchLine} />
                  
                  {/* Side friend cards */}
                  <View style={styles.sideFriendsContainer}>
                    {node.sideFriends.map((sideFriend) => (
                      <SideBranchCard 
                        key={sideFriend.id} 
                        user={sideFriend}
                        onPress={() => handleUserPress(sideFriend)}
                      />
                    ))}
                  </View>
                </View>
              )}
            </View>

            {/* Main branch line (after node, except for last) */}
            {index < sequentialNodes.length - 1 && (
              <View style={styles.branchLineBottom} />
            )}
          </View>
        ))}
      </ScrollView>

      {/* User Info Modal */}
      <UserInfoModal
        visible={modalVisible}
        user={selectedUser}
        onClose={handleCloseModal}
        onDelete={onDeleteNode}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    padding: spacing.md,
  },
  nodeContainer: {
    position: 'relative',
  },
  nodeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  
  // Main branch (left side)
  mainBranch: {
    flex: 1,
    position: 'relative',
  },
  mainCard: {
    paddingLeft: spacing.md,
  },
  branchDot: {
    position: 'absolute',
    left: 6,
    top: 30,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.surface,
    zIndex: 10,
  },
  branchLineTop: {
    position: 'absolute',
    left: 12,
    top: 0,
    width: 2,
    height: 30,
    backgroundColor: colors.branchLine,
  },
  branchLineBottom: {
    position: 'absolute',
    left: 12,
    bottom: 0,
    width: 2,
    height: 30,
    backgroundColor: colors.branchLine,
  },
  
  // Side branch (right side)
  sideBranch: {
    width: 140,
    marginLeft: spacing.sm,
    position: 'relative',
  },
  sideBranchLine: {
    position: 'absolute',
    left: -spacing.sm,
    top: 30,
    width: spacing.sm,
    height: 2,
    backgroundColor: colors.branchLine,
  },
  sideFriendsContainer: {
    paddingTop: spacing.xs,
  },
});
