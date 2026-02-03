import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { AppCard } from '../common/AppCard';
import { AppText } from '../common/AppText';
import { UserNode } from '../../models/UserNode';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

/**
 * SideBranchCard - Compact card for side friends
 * Displayed to the right of main branch in sequential tree
 */

interface SideBranchCardProps {
  user: UserNode;
  onPress?: () => void;
}

export const SideBranchCard: React.FC<SideBranchCardProps> = ({ user, onPress }) => {
  return (
    <TouchableOpacity 
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <AppCard elevated={false}>
        <View style={styles.content}>
          <View style={styles.avatar}>
            <AppText variant="small" color={colors.textWhite} weight="bold">
              {user.name.charAt(0)}
            </AppText>
          </View>
          <View style={styles.info}>
            <AppText variant="small" weight="semibold" numberOfLines={1}>
              {user.name}
            </AppText>
            {user.directFriendsCount !== undefined && user.directFriendsCount > 0 && (
              <AppText variant="small" color={colors.textSecondary}>
                {user.directFriendsCount} bạn
              </AppText>
            )}
          </View>
        </View>
      </AppCard>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.sideBranchBg,
    borderRadius: spacing.radiusMedium,
    padding: spacing.xs,
    marginBottom: spacing.xs,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: spacing.radiusRound,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  info: {
    flex: 1,
  },
});
