import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui';
import { colors } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';

export function SavedTheme() {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === 'dark';
  return (
    <>
      <View style={[styles.panel, dark && { backgroundColor: colors.code }]}>
        <Text style={[styles.text, dark && { color: colors.codeText }]}>Theme: {theme}</Text>
      </View>
      <Button label="Change the theme" onPress={toggleTheme} />
    </>
  );
}

const styles = StyleSheet.create({
  panel: { padding: 20, borderRadius: 10, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  text: { fontSize: 16, color: colors.text },
});
