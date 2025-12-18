import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface TopBarProps {
  leftContent?: React.ReactNode;
  rightContent?: React.ReactNode;
  title?: string;
  onSearchPress?: () => void;
  onMorePress?: () => void;
  onBackPress?: () => void;
  showBack?: boolean;
  showSearch?: boolean;
  showMore?: boolean;
}

export function TopBar({
  leftContent,
  rightContent,
  title,
  onSearchPress,
  onMorePress,
  onBackPress,
  showBack = false,
  showSearch = false,
  showMore = false,
}: TopBarProps) {
  const insets = useSafeAreaInsets();
  
  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.md }]}>
      <View style={styles.left}>
        {showBack && onBackPress && (
          <TouchableOpacity onPress={onBackPress} style={styles.iconButton}>
            <Ionicons name="chevron-back" size={24} color={colors.white} />
          </TouchableOpacity>
        )}
        {leftContent || (title && !showBack && <Text style={styles.title}>{title}</Text>)}
      </View>
      <View style={styles.right}>
        {rightContent || (
          <>
            {showSearch && onSearchPress && (
              <TouchableOpacity onPress={onSearchPress} style={styles.iconButton}>
                <Ionicons name="search" size={24} color={colors.white} />
              </TouchableOpacity>
            )}
            {showMore && onMorePress && (
              <TouchableOpacity onPress={onMorePress} style={styles.iconButton}>
                <Ionicons name="ellipsis-vertical" size={24} color={colors.white} />
              </TouchableOpacity>
            )}
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  left: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    ...typography.h2,
    color: colors.white,
  },
  iconButton: {
    padding: spacing.xs,
  },
});

