import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTop: {
    // flexDirection: 'row',
    // justifyContent: 'space-between',
    // alignItems: 'center',
    marginBottom: spacing.xs,
  },
  title: {
    // flex: 1,
    marginBottom: spacing.sm,
  },
  headerTitle: {
    marginBottom: 12,
  },

  // Card Mode styles
  cardModeContainer: {
    flex: 1,
  },
  focusedCardContainer: {
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  childrenContainer: {
    flex: 1,
  },
  childrenList: {
    padding: spacing.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  childrenTitle: {
    marginBottom: 12,
  },
  emptyDescription: {
    marginTop: 8,
    textAlign: 'center',
  },
});
