import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Body } from '@/components/ui';

// This screen is broken on purpose, for Lesson 4. When it crashes, Expo Router shows RouteError.
export { RouteError as ErrorBoundary } from '@/components/route-error';

const screens = { text: StrayText, undefined: NoData, renders: TooManyRenders };

export default function Crash() {
  const { kind } = useLocalSearchParams<{ kind: string }>();
  const Shown = screens[kind as keyof typeof screens] ?? NoData;
  return <Shown />;
}

function StrayText() {
  const [count] = useState(0);
  // count is 0, so React tries to show the 0 outside a Text.
  return <View>{count && <Body>You have {count} messages</Body>}</View>;
}

function NoData() {
  const [notes] = useState<{ title: string }[]>([]);
  // The list is still empty, so notes[0] is undefined.
  return <Body>{notes[0].title}</Body>;
}

function TooManyRenders() {
  const [open, setOpen] = useState(0);
  // The same mistake as onPress={setOpen(true)}: it runs during the render.
  // eslint-disable-next-line react-hooks/set-state-in-render -- the crash is the point of this screen
  setOpen(open + 1);
  return <Body>Never shown</Body>;
}
