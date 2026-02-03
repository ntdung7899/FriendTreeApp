import React from 'react';
import {
  View,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Pressable,
} from 'react-native';
import { AppText } from './AppText';
import { AppCard } from './AppCard';
import { UserNode } from '../../models/UserNode';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { LEVEL_LABELS } from '../../utils/constants';

interface UserInfoModalProps {
  visible: boolean;
  user: UserNode | null;
  onClose: () => void;
  onDelete?: (userId: string) => void;
}

export const UserInfoModal: React.FC<UserInfoModalProps> = ({
  visible,
  user,
  onClose,
  onDelete,
}) => {
  if (!user) return null;

  const handleDelete = () => {
    if (onDelete && user) {
      onDelete(user.id);
      onClose();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.modalContainer} onPressIn={(e) => e.stopPropagation()}>
          <AppCard style={styles.modalCard}>
            {/* Close Button */}
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <AppText variant="h3" color={colors.textLight}>
                ✕
              </AppText>
            </TouchableOpacity>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Avatar */}
              <View style={styles.avatarContainer}>
                {user.avatar ? (
                  <Image source={{ uri: user.avatar }} style={styles.avatar} />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <AppText variant="giant" color={colors.textWhite} weight="bold">
                      {user.name.charAt(0)}
                    </AppText>
                  </View>
                )}
              </View>

              {/* Name */}
              <AppText variant="h2" weight="bold" color={colors.textPrimary} style={styles.name}>
                {user.name}
              </AppText>

              {/* Level Badge */}
              <View style={styles.levelBadge}>
                <AppText variant="sm" color={colors.textWhite} weight="semibold">
                  {LEVEL_LABELS[user.level] || `F${user.level}`}
                </AppText>
              </View>

              {/* Info Sections */}
              <View style={styles.infoSection}>
                {/* Join Date */}
                {user.joinDate && (
                  <View style={styles.infoRow}>
                    <AppText variant="body" color={colors.textSecondary}>
                      Joined:
                    </AppText>
                    <AppText variant="body" weight="medium" color={colors.textPrimary}>
                      {user.joinDate}
                    </AppText>
                  </View>
                )}

                {/* Direct Friends */}
                {user.directFriendsCount !== undefined && (
                  <View style={styles.infoRow}>
                    <AppText variant="body" color={colors.textSecondary}>
                      Direct Friends:
                    </AppText>
                    <AppText variant="body" weight="medium" color={colors.primary}>
                      {user.directFriendsCount}
                    </AppText>
                  </View>
                )}

                {/* Children Count */}
                <View style={styles.infoRow}>
                  <AppText variant="body" color={colors.textSecondary}>
                    Total Children:
                  </AppText>
                  <AppText variant="body" weight="medium" color={colors.secondary}>
                    {user.children.length}
                  </AppText>
                </View>

                {/* Side Friends */}
                {user.sideFriends && user.sideFriends.length > 0 && (
                  <View style={styles.infoRow}>
                    <AppText variant="body" color={colors.textSecondary}>
                      Side Friends:
                    </AppText>
                    <AppText variant="body" weight="medium" color={colors.accent}>
                      {user.sideFriends.length}
                    </AppText>
                  </View>
                )}
              </View>

              {/* Action Buttons */}
              {onDelete && (
                <View style={styles.actionsContainer}>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={handleDelete}
                    activeOpacity={0.7}
                  >
                    <AppText variant="body" weight="semibold" color={colors.error}>
                      Xóa khỏi liên hệ
                    </AppText>
                  </TouchableOpacity>
                </View>
              )}
            </ScrollView>
          </AppCard>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(26, 47, 79, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 400,
  },
  modalCard: {
    maxHeight: '80%',
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    zIndex: 10,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: spacing.md,
    marginTop: spacing.lg,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: spacing.radiusXLarge,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: spacing.radiusXLarge,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  levelBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: spacing.radiusMedium,
    alignSelf: 'center',
    marginBottom: spacing.xl,
  },
  infoSection: {
    gap: spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  actionsContainer: {
    marginTop: spacing.xl,
    alignItems: 'center',
  },
  deleteButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: spacing.radiusMedium,
    borderWidth: 1,
    borderColor: colors.error,
    backgroundColor: '#FEF2F2', // Light red background
  },
});
