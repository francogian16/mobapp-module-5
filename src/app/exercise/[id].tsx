import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Missing } from '@/components/missing';
import { Screen } from '@/components/screen';
import { Body, Button, Code, Heading, Reveal, Title } from '@/components/ui';
import { colors } from '@/constants/theme';
import { useProgress } from '@/context/progress';
import { exercises } from '@/exercises';

export default function ExerciseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { done, setDone } = useProgress();
  const number = exercises.findIndex((item) => item.id === id) + 1;
  const exercise = exercises[number - 1];
  if (!exercise) return <Missing what="Exercise" />;

  return (
    <Screen>
      <Stack.Screen options={{ title: `Exercise ${number}` }} />
      <Title>{exercise.title}</Title>
      <Body>{exercise.goal}</Body>

      <Heading>1. Edit the code</Heading>
      <Code>{exercise.files.join('\n')}</Code>

      <Heading>2. Compare with the target</Heading>
      <Button
        label="Open the preview"
        onPress={() => router.push({ pathname: '/preview/[id]', params: { id: exercise.id } })}
      />

      <Heading>3. Run the automatic check</Heading>
      <Body>In a second terminal, in the project folder:</Body>
      <Code>{exercise.command}</Code>

      <Heading>Check your work</Heading>
      {exercise.checks.map((check, i) => {
        const key = `${exercise.id}/${i}`;
        const checked = !!done[key];
        return (
          <Pressable
            key={key}
            accessibilityRole="checkbox"
            aria-checked={checked}
            onPress={() => setDone(key, !checked)}
            style={styles.check}>
            <Ionicons name={checked ? 'checkbox' : 'square-outline'} size={26} color={colors.green} />
            <Text style={styles.checkText}>{check}</Text>
          </Pressable>
        );
      })}

      <Heading>Stuck?</Heading>
      {exercise.hints.map((hint, i) => (
        <Reveal key={hint} title={`Hint ${i + 1}`}>
          <Body>{hint}</Body>
        </Reveal>
      ))}
      <Reveal title="Solution">
        <Body>Try all the hints first. Then compare your code with the file of the same name in src/exercises/solutions.</Body>
      </Reveal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  check: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48 },
  checkText: { flex: 1, fontSize: 16, lineHeight: 22, color: colors.text },
});
