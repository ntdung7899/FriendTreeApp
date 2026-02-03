import React from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { AppText } from '../../components/common/AppText';
import { AppCard } from '../../components/common/AppCard';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { BottomTabParamList } from '../../navigation/routes';

/**
 * HomeScreen - Modern, professional landing page
 * Design: Trustworthy yet Gen Z friendly
 * - Clean greeting with avatar
 * - Quick access cards (Friend Tree, Profile)
 * - Simple stats section
 */

type HomeScreenNavigationProp = BottomTabNavigationProp<BottomTabParamList, 'Home'>;

// Mock user data
const MOCK_USER = {
  name: 'Alex Nguyen',
  avatar: 'https://i.pravatar.cc/150?img=1',
  totalFriends: 125,
  totalBranches: 8,
};

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting Section */}
        <View style={styles.greetingSection}>
          <View style={styles.avatarContainer}>
            {MOCK_USER.avatar ? (
              <Image source={{ uri: MOCK_USER.avatar }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <AppText variant="h2" color={colors.textWhite} weight="bold">
                  {MOCK_USER.name.charAt(0)}
                </AppText>
              </View>
            )}
          </View>

          <View style={styles.greetingText}>
            <AppText variant="body" color={colors.textSecondary} style={styles.greetingLabel}>
              Welcome back,
            </AppText>
            <AppText variant="h2" weight="bold" color={colors.textPrimary}>
              {MOCK_USER.name}
            </AppText>
          </View>
        </View>

        {/* Quick Access Cards */}
        <View style={styles.quickAccessSection}>
          <View style={styles.cardsRow}>
            {/* Friend Tree Card */}
            <TouchableOpacity
              style={styles.quickCard}
              onPress={() => navigation.navigate('FriendTree')}
              activeOpacity={0.7}
            >
              <AppCard style={styles.cardInner}>
                <View style={styles.iconContainer}>
                  <View style={[styles.iconCircle, { backgroundColor: colors.primary }]}>
                    <AppText variant="h2" style={styles.iconText}>
                      🌳
                    </AppText>
                  </View>
                </View>
                <AppText variant="body" weight="semibold" color={colors.textPrimary} style={styles.cardTitle}>
                  Friend Tree
                </AppText>
                <AppText variant="caption" color={colors.textSecondary} style={styles.cardSubtitle}>
                  View your network
                </AppText>
              </AppCard>
            </TouchableOpacity>

            {/* Profile Card */}
            <TouchableOpacity
              style={styles.quickCard}
              onPress={() => navigation.navigate('Profile')}
              activeOpacity={0.7}
            >
              <AppCard style={styles.cardInner}>
                <View style={styles.iconContainer}>
                  <View style={[styles.iconCircle, { backgroundColor: colors.secondary }]}>
                    <AppText variant="h2" style={styles.iconText}>
                      👤
                    </AppText>
                  </View>
                </View>
                <AppText variant="body" weight="semibold" color={colors.textPrimary} style={styles.cardTitle}>
                  Profile
                </AppText>
                <AppText variant="caption" color={colors.textSecondary} style={styles.cardSubtitle}>
                  Your information
                </AppText>
              </AppCard>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Section */}
        <View style={styles.statsSection}>
          <AppText variant="h3" weight="semibold" color={colors.textPrimary} style={styles.sectionTitle}>
            Overview
          </AppText>

          <AppCard>
            <View style={styles.statsContainer}>
              {/* Stat 1: Friends */}
              <View style={styles.statItem}>
                <AppText variant="giant" weight="bold" color={colors.primary}>
                  {MOCK_USER.totalFriends}
                </AppText>
                <AppText variant="body" color={colors.textSecondary} style={styles.statLabel}>
                  Friends
                </AppText>
              </View>

              <View style={styles.statDivider} />

              {/* Stat 2: Branches */}
              <View style={styles.statItem}>
                <AppText variant="giant" weight="bold" color={colors.secondary}>
                  {MOCK_USER.totalBranches}
                </AppText>
                <AppText variant="body" color={colors.textSecondary} style={styles.statLabel}>
                  Branches
                </AppText>
              </View>
            </View>
          </AppCard>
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

  // Greeting Section
  greetingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
    paddingTop: spacing.sm,
  },
  avatarContainer: {
    marginRight: spacing.md,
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
  greetingText: {
    flex: 1,
  },
  greetingLabel: {
    marginBottom: 2,
  },

  // Quick Access Section
  quickAccessSection: {
    marginBottom: spacing.xl,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  quickCard: {
    flex: 1,
  },
  cardInner: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  iconContainer: {
    marginBottom: spacing.md,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: spacing.radiusLarge,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 28,
  },
  cardTitle: {
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  cardSubtitle: {
    textAlign: 'center',
  },

  // Stats Section
  statsSection: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    marginBottom: spacing.md,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  statLabel: {
    marginTop: spacing.xs,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.borderLight,
    marginHorizontal: spacing.md,
  },
});
