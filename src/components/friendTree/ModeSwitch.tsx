import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { AppText } from '../common/AppText';
import { ViewMode, VIEW_MODES } from '../../utils/constants';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

/**
 * ModeSwitch - Toggle between Card and Sequential Tree modes
 */

interface ModeSwitchProps {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
}

export const ModeSwitch: React.FC<ModeSwitchProps> = ({ mode, onModeChange }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          styles.buttonLeft,
          mode === VIEW_MODES.CARD && styles.buttonActive,
        ]}
        onPress={() => onModeChange(VIEW_MODES.CARD)}
        activeOpacity={0.7}
      >
        <View style={styles.buttonContent}>
          <AppText
            variant="body"
            style={styles.icon}
          >
            📋
          </AppText>
          <AppText
            variant="caption"
            weight="semibold"
            color={mode === VIEW_MODES.CARD ? colors.textWhite : colors.primary}
          >
            Card
          </AppText>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.button,
          styles.buttonRight,
          mode === VIEW_MODES.SEQUENTIAL && styles.buttonActive,
        ]}
        onPress={() => onModeChange(VIEW_MODES.SEQUENTIAL)}
        activeOpacity={0.7}
      >
        <View style={styles.buttonContent}>
          <AppText
            variant="body"
            style={styles.icon}
          >
            🌳
          </AppText>
          <AppText
            variant="caption"
            weight="semibold"
            color={mode === VIEW_MODES.SEQUENTIAL ? colors.textWhite : colors.primary}
          >
            Tree
          </AppText>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: spacing.radiusMedium,
    padding: 2,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  button: {
    flex: 1,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: spacing.radiusMedium - 2,
  },
  buttonLeft: {
    marginRight: 1,
  },
  buttonRight: {
    marginLeft: 1,
  },
  buttonActive: {
    backgroundColor: colors.primary,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  icon: {
    fontSize: 16,
  },
});
