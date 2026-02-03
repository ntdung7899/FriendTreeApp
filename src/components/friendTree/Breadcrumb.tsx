import React from 'react';
import { View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { AppText } from '../common/AppText';
import { BreadcrumbItem } from '../../models/UserNode';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

/**
 * Breadcrumb - Navigation path display
 * Shows: Home > Tôi > A > B
 */

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onItemPress: (itemId: string) => void;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  onItemPress,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Home item */}
      <TouchableOpacity
        onPress={() => onItemPress('root')}
        style={styles.item}
        activeOpacity={0.7}
      >
        <AppText variant="caption" weight="medium" color={colors.primary}>
          Home
        </AppText>
      </TouchableOpacity>

      {/* Breadcrumb items */}
      {items.map((item, index) => (
        <View key={item.id} style={styles.itemWrapper}>
          <AppText
            variant="caption"
            color={colors.textLight}
            style={styles.separator}
          >
            ›
          </AppText>

          <TouchableOpacity
            onPress={() => onItemPress(item.id)}
            style={styles.item}
            activeOpacity={0.7}
          >
            <AppText
              variant="caption"
              weight="medium"
              color={
                index === items.length - 1 ? colors.textPrimary : colors.primary
              }
              numberOfLines={1}
            >
              {item.name}
            </AppText>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  contentContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  item: {
    paddingVertical: spacing.xs,
  },
  separator: {
    marginHorizontal: spacing.sm,
  },
});
