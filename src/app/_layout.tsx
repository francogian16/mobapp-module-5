import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { colors } from '@/constants/theme';
import { ProgressProvider } from '@/context/progress';
import { ThemeProvider } from '@/context/ThemeContext';

// Opening a link straight to a detail screen still puts the tabs underneath, so
// there is always a back button.
export const unstable_settings = { anchor: '(tabs)' };

// Full-screen pages use a solid header, so it does not cover their top edge on iOS.
const solidHeader = { headerTransparent: false, headerStyle: { backgroundColor: '#FFFFFF' } };

/**
 * Root layout: a Stack. Its first screen is the (tabs) group, and the detail
 * screens live outside that group, so they open over the tab bar (Module 2).
 * Providers go here because this layout wraps every screen (Module 4).
 */
export default function RootLayout() {
  return (
    // Gestures work only inside this view (Lesson 2).
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ProgressProvider>
        <ThemeProvider>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerTintColor: colors.forest,
              headerBackButtonDisplayMode: 'minimal',
              contentStyle: { backgroundColor: colors.background },
            }}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Home' }} />
            <Stack.Screen name="expenses" options={{ title: 'Expenses', ...solidHeader }} />
            <Stack.Screen name="crash/[kind]" options={{ title: 'Crash' }} />
            <Stack.Screen name="+not-found" options={{ title: 'Unmatched route' }} />
          </Stack>
        </ThemeProvider>
      </ProgressProvider>
    </GestureHandlerRootView>
  );
}
