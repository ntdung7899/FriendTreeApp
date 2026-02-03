import React, { useCallback } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlashList } from '@shopify/flash-list';
import { AppText } from '../../components/common/AppText';
import { UserCard } from '../../components/friendTree/UserCard';
import { Breadcrumb } from '../../components/friendTree/Breadcrumb';
import { SequentialTree } from '../../components/friendTree/SequentialTree';
import { ModeSwitch } from '../../components/friendTree/ModeSwitch';
import { useFriendTree } from './useFriendTree';
import { VIEW_MODES } from '../../utils/constants';
import { UserNode } from '../../models/UserNode';
import { styles } from './styles';
import { colors } from '../../theme/colors';

/**
 * FriendTreeScreen - Main screen with two view modes:
 *
 * MODE 1 (Card):
 * - Breadcrumb navigation
 * - Focus card (current node)
 * - Scrollable list of children
 * - Tap child to navigate deeper
 *
 * MODE 2 (Sequential Tree):
 * - Vertical timeline layout
 * - Main branch with connecting lines
 * - Side friends displayed to the right
 * - No interaction, pure visualization
 */

export const FriendTreeScreen: React.FC = () => {
  const {
    currentNode,
    viewMode,
    navigateToNode,
    navigateToChild,
    getBreadcrumbs,
    toggleViewMode,
    deleteNode,
  } = useFriendTree();

  const breadcrumbs = getBreadcrumbs();

  // Stable callback references for list performance
  const handleChildPress = useCallback(
    (child: UserNode) => {
      navigateToChild(child);
    },
    [navigateToChild]
  );

  const renderItem = useCallback(
    ({ item }: { item: UserNode }) => (
      <UserCard user={item} onPress={() => handleChildPress(item)} />
    ),
    [handleChildPress]
  );

  const keyExtractor = useCallback((item: UserNode) => item.id, []);

  const ListHeaderComponent = useCallback(
    () => (
      <AppText variant="h3" style={styles.childrenTitle}>
        Bạn trực tiếp ({currentNode.children.length})
      </AppText>
    ),
    [currentNode.children.length]
  );

  const ListEmptyComponent = useCallback(
    () => (
      <View style={styles.emptyContainer}>
        <AppText variant="h2" style={styles.emptyIcon}>
          🌳
        </AppText>
        <AppText variant="h3" color={colors.textSecondary}>
          Chưa có bạn trực tiếp
        </AppText>
        <AppText
          variant="caption"
          color={colors.textLight}
          style={styles.emptyDescription}
        >
          Người này chưa giới thiệu bạn bè nào
        </AppText>
      </View>
    ),
    []
  );

  /**
   * Render MODE 1: Card + Breadcrumb with FlashList for performance
   */
  const renderCardMode = () => (
    <View style={styles.cardModeContainer}>
      {/* Breadcrumb */}
      <Breadcrumb items={breadcrumbs} onItemPress={navigateToNode} />

      {/* Focused Card */}
      <View style={styles.focusedCardContainer}>
        <UserCard user={currentNode} isFocused />
      </View>

      {/* Children List with FlashList */}
      <View style={styles.childrenContainer}>
        <FlashList
          data={currentNode.children}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.childrenList}
          ListHeaderComponent={ListHeaderComponent}
          ListEmptyComponent={ListEmptyComponent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );

  /**
   * Render MODE 2: Sequential Tree
   */
  const renderSequentialMode = () => (
    <SequentialTree 
      rootNode={currentNode} 
      onDeleteNode={deleteNode} 
    />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.title}>
            <AppText variant="h2" weight="bold">
              Cây bạn bè
            </AppText>
          </View>

          {/* Mode Switch */}
          <ModeSwitch mode={viewMode} onModeChange={toggleViewMode} />
        </View>
      </View>

      {/* Content based on view mode */}
      {viewMode === VIEW_MODES.CARD ? renderCardMode() : renderSequentialMode()}
    </SafeAreaView>
  );
};
