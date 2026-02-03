import React, { memo } from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { AppCard } from '../common/AppCard';
import { AppText } from '../common/AppText';
import { UserNode } from '../../models/UserNode';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { LEVEL_LABELS } from '../../utils/constants';

/**
 * UserCard - Displays user information in card format
 * Used in both Card Mode (main + children) and as base for tree nodes
 * Memoized for optimal list performance
 */

interface UserCardProps {
  user: UserNode;
  isFocused?: boolean;
  onPress?: () => void;
  compact?: boolean;
}

const UserCardComponent: React.FC<UserCardProps> = ({
  user,
  isFocused = false,
  onPress,
  compact = false,
}) => {
  const CardWrapper = onPress ? TouchableOpacity : View;
  
  return (
    <CardWrapper
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.container,
        isFocused && styles.focused,
        compact && styles.compact,
      ]}
    >
      <AppCard elevated={!compact}>
        <View style={styles.content}>
          {/* Avatar */}
          <View style={[styles.avatarContainer, compact && styles.avatarCompact]}>
            {user.avatar ? (
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <AppText weight="bold" color={colors.textWhite}>
                  {user.name.charAt(0)}
                </AppText>
              </View>
            )}
          </View>

          {/* User Info */}
          <View style={styles.info}>
            <AppText
              variant={compact ? 'body' : 'h3'}
              weight="bold"
              numberOfLines={1}
            >
              {user.name}
            </AppText>
            
            <View style={styles.metadata}>
              <View style={styles.levelBadge}>
                <AppText variant="small" color={colors.textWhite} weight="semibold">
                  {LEVEL_LABELS[user.level] || `F${user.level}`}
                </AppText>
              </View>
              
              {user.directFriendsCount !== undefined && user.directFriendsCount > 0 && (
                <AppText variant="caption" color={colors.textSecondary}>
                  {user.directFriendsCount} bạn trực tiếp
                </AppText>
              )}
            </View>
            
            {!compact && user.joinDate && (
              <AppText variant="caption" color={colors.textLight}>
                Tham gia: {user.joinDate}
              </AppText>
            )}
          </View>
        </View>
      </AppCard>
    </CardWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xs,
  },
  compact: {
    marginVertical: 4,
  },
  focused: {
    transform: [{ scale: 1.0 }],
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    marginRight: spacing.md,
  },
  avatarCompact: {
    marginRight: spacing.sm,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: spacing.radiusLarge,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  avatarPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: spacing.radiusLarge,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
    gap: spacing.sm,
  },
  levelBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: spacing.radiusSmall,
  },
});

// Memoize component for list performance
export const UserCard = memo(UserCardComponent);
