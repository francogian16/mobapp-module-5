import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Missing } from '@/components/missing';
import { CatchCrash } from '@/components/route-error';
import { Options } from '@/components/ui';
import { colors } from '@/constants/theme';
import { exercises } from '@/exercises';

/** Full screen, so exercises with a FlatList are not inside a ScrollView. */
export default function Preview() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bottom } = useSafeAreaInsets();
  const [view, setView] = useState<'Mine' | 'Target'>('Mine');
  const exercise = exercises.find((item) => item.id === id);
  if (!exercise) return <Missing what="Exercise" />;

  const Shown = view === 'Mine' ? exercise.Mine : exercise.Target;
  return (
    <View style={{ flex: 1, paddingBottom: bottom }}>
      {/* A solid header, so the controls below it are not covered on iOS. */}
      <Stack.Screen
        options={{ title: exercise.title, headerTransparent: false, headerStyle: { backgroundColor: '#FFFFFF' } }}
      />
      <View style={styles.controls}>
        <Options label="Preview" options={['Mine', 'Target']} value={view} onChange={setView} />
      </View>
      {/* The key starts again when you switch. A crash in Mine does not hide Target. */}
      <CatchCrash key={view}>
        <Shown />
      </CatchCrash>
    </View>
  );
}

const styles = StyleSheet.create({
  controls: { padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border },
});
