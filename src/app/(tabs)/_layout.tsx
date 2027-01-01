import FontAwesome from '@expo/vector-icons/FontAwesome';
// SDK 58 moved Tabs here. Importing it from 'expo-router' still works but is deprecated.
import { Tabs } from 'expo-router/js-tabs';
import type { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';

import { colors } from '@/constants/theme';

// The tab to open first.
export const unstable_settings = { anchor: 'index' };

export default function TabLayout() {
  return (
    <Tabs
      backBehavior="initialRoute"
      screenOptions={{
        tabBarActiveTintColor: colors.green,
        tabBarInactiveTintColor: colors.muted,
        headerTintColor: colors.forest,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Lessons',
          tabBarIcon: ({ color }) => <TabIcon name="book" color={color} />,
        }}
      />
      <Tabs.Screen
        name="exercises"
        options={{
          title: 'Exercises',
          tabBarIcon: ({ color }) => <TabIcon name="code" color={color} />,
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: 'Progress',
          tabBarIcon: ({ color }) => <TabIcon name="bar-chart" color={color} />,
        }}
      />
    </Tabs>
  );
}

type TabIconProps = { name: ComponentProps<typeof FontAwesome>['name']; color: ColorValue };

function TabIcon({ name, color }: TabIconProps) {
  // The icon package types color more narrowly than the router does, so
  // TypeScript needs `as string`. The value itself is fine.
  return <FontAwesome size={22} name={name} color={color as string} />;
}
