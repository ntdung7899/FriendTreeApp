import React from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '../../components/common/AppText';
import { AppCard } from '../../components/common/AppCard';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

/**
 * ProfileScreen - Modern profile page
 * Clean summary and action list
 */

// Mock user data
const MOCK_USER = {
  name: 'Alex Nguyen',
  avatar: 'https://i.pravatar.cc/150?img=1',
  level: 'F2',
  role: 'Member',
  stats: {
    totalFriends: 125,
    totalBranches: 8,
    maxDepth: 5,
  },
};

// Profile actions list
const PROFILE_ACTIONS = [
  { id: 1, icon: '✏️', title: 'Edit Profile', danger: false },
  { id: 2, icon: '⚙️', title: 'Settings', danger: false },
  { id: 3, icon: '💬', title: 'Support', danger: false },
  { id: 4, icon: '🚪', title: 'Log Out', danger: true },
];

export const ProfileScreen: React.FC = () => {
  const handleActionPress = (actionTitle: string) => {
    console.log(`Pressed: ${actionTitle}`);
    // TODO: Implement action logic
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <View style={styles.profileHeaderSection}>
          <AppCard>
            <View style={styles.profileHeaderContent}>
              {/* Avatar */}
              <View style={styles.avatarContainer}>
                {MOCK_USER.avatar ? (
                  <Image source={{ uri: MOCK_USER.avatar }} style={styles.avatar} />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <AppText variant="giant" color={colors.textWhite} weight="bold">
                      {MOCK_USER.name.charAt(0)}
                    </AppText>
                  </View>
                )}
              </View>

              {/* User Info */}
              <AppText variant="h2" weight="bold" color={colors.textPrimary} style={styles.userName}>
                {MOCK_USER.name}
              </AppText>

              {/* Level Badge */}
              <View style={styles.levelBadge}>
                <AppText variant="sm" color={colors.textWhite} weight="semibold">
                  {MOCK_USER.level}
                </AppText>
              </View>

              <AppText variant="body" color={colors.textSecondary} style={styles.userRole}>
                {MOCK_USER.role}
              </AppText>
            </View>
          </AppCard>
        </View>

        {/* Stats Summary */}
        <View style={styles.statsSummarySection}>
          <AppCard>
            <View style={styles.statsRow}>
              {/* Stat 1 */}
              <View style={styles.statItem}>
                <AppText variant="xxl" weight="bold" color={colors.primary}>
                  {MOCK_USER.stats.totalFriends}
                </AppText>
                <AppText variant="sm" color={colors.textSecondary} style={styles.statLabel}>
                  Total Friends
                </AppText>
              </View>

              <View style={styles.statDivider} />

              {/* Stat 2 */}
              <View style={styles.statItem}>
                <AppText variant="xxl" weight="bold" color={colors.secondary}>
                  {MOCK_USER.stats.totalBranches}
                </AppText>
                <AppText variant="sm" color={colors.textSecondary} style={styles.statLabel}>
                  Branches
                </AppText>
              </View>

              <View style={styles.statDivider} />

              {/* Stat 3 */}
              <View style={styles.statItem}>
                <AppText variant="xxl" weight="bold" color={colors.accent}>
                  {MOCK_USER.stats.maxDepth}
                </AppText>
                <AppText variant="sm" color={colors.textSecondary} style={styles.statLabel}>
                  Max Depth
                </AppText>
              </View>
            </View>
          </AppCard>
        </View>

        {/* Profile Actions */}
        <View style={styles.profileActionsSection}>
          {PROFILE_ACTIONS.map((action) => (
            <TouchableOpacity
              key={action.id}
              onPress={() => handleActionPress(action.title)}
              activeOpacity={0.7}
            >
              <AppCard style={styles.actionCard}>
                <View style={styles.actionItemContent}>
                  {/* Icon */}
                  <View style={styles.actionIcon}>
                    <AppText variant="h3">{action.icon}</AppText>
                  </View>

                  {/* Title */}
                  <AppText
                    variant="body"
                    weight="medium"
                    color={action.danger ? colors.error : colors.textPrimary}
                    style={styles.actionTitle}
                  >
                    {action.title}
                  </AppText>

                  {/* Chevron */}
                  <AppText variant="h3" color={colors.textLight}>
                    ›
                  </AppText>
                </View>
              </AppCard>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.screenPadding,
    paddingBottom: spacing.xl,
  },

  // Profile Header
  profileHeaderSection: {
    marginBottom: spacing.lg,
  },
  profileHeaderContent: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  avatarContainer: {
    marginBottom: spacing.md,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: spacing.radiusXLarge,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  avatarPlaceholder: {
    width: 88,
    height: 88,
    borderRadius: spacing.radiusXLarge,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    marginBottom: spacing.sm,
  },
  levelBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: spacing.radiusMedium,
    marginBottom: spacing.xs,
  },
  userRole: {
    marginTop: spacing.xs,
  },

  // Stats Summary
  statsSummarySection: {
    marginBottom: spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  statLabel: {
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.borderLight,
    marginHorizontal: spacing.sm,
  },

  // Profile Actions
  profileActionsSection: {
    gap: spacing.sm,
  },
  actionCard: {
    paddingVertical: spacing.xs,
  },
  actionItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  actionIcon: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  actionTitle: {
    flex: 1,
  },
});
