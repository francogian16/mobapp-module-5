import type { ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, spacing } from '@/constants/theme';

/** Scrolling page used by every screen that has a header. */
export function Screen({ children }: { children: ReactNode }) {
  // iOS: 'automatic' below keeps content clear of the see-through header and the
  // home indicator. Android and web need the bottom inset added by hand.
  const insets = useSafeAreaInsets();
  const bottom = Platform.OS === 'ios' ? 0 : insets.bottom;
  return (
    <ScrollView
      style={styles.screen}
      contentInsetAdjustmentBehavior="automatic"
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.content, {
          paddingBottom: bottom + spacing.lg,
          // In landscape the camera cut-out is on the left or right.
          paddingLeft: insets.left + spacing.md,
          paddingRight: insets.right + spacing.md,
        }]}>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    padding: spacing.md,
    gap: spacing.md,
    width: '100%',
    maxWidth: 820,
    alignSelf: 'center',
  },
});
