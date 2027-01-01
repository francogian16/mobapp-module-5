import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Missing } from '@/components/missing';
import { ProgressBar } from '@/components/progress-bar';
import { Screen } from '@/components/screen';
import { Body, Button, Caption, Code, Heading, Note, Title } from '@/components/ui';
import { spacing } from '@/constants/theme';
import { lessons } from '@/content/lessons';
import { useProgress } from '@/context/progress';

export default function LessonStep() {
  const params = useLocalSearchParams<{ id: string; step: string }>();
  const router = useRouter();
  const { setDone } = useProgress();

  const lesson = lessons.find((item) => item.id === params.id);
  // Params are strings, so convert before doing math with them.
  const index = Number(params.step) - 1;
  const step = lesson?.steps[index];
  if (!lesson || !step) return <Missing what="Step" />;

  const isLast = index === lesson.steps.length - 1;
  const { Demo } = step;

  // replace, not push: the back button returns to the lesson overview instead
  // of walking through every step again.
  const goTo = (next: number) =>
    router.replace({
      pathname: '/lesson/[id]/[step]',
      params: { id: lesson.id, step: String(next + 1) },
    });

  const finish = () => {
    setDone(`${lesson.id}/${index}`, true);
    if (isLast) router.replace({ pathname: '/quiz/[id]', params: { id: lesson.id } });
    else goTo(index + 1);
  };

  return (
    // The key gives every step a fresh page, scrolled to the top.
    <Screen key={`${lesson.id}/${index}`}>
      <Stack.Screen options={{ title: `Step ${index + 1} of ${lesson.steps.length}` }} />
      <ProgressBar value={index + 1} max={lesson.steps.length} label="Position in lesson" />
      <Title>{step.title}</Title>
      {step.body.map((paragraph) => (
        <Body key={paragraph}>{paragraph}</Body>
      ))}
      {step.code && <Code>{step.code}</Code>}
      {Demo && (
        <View style={styles.demo}>
          <Heading>Try it</Heading>
          {step.task && <Body>{step.task}</Body>}
          <Demo />
          {step.file && <Caption>Demo code: src/demos/{step.file}</Caption>}
        </View>
      )}
      {step.note && <Note title={step.note.title}>{step.note.text}</Note>}
      <View style={styles.nav}>
        {index > 0 && (
          <Button label="Previous" kind="secondary" style={styles.navButton} onPress={() => goTo(index - 1)} />
        )}
        <Button label={isLast ? 'Finish and take quiz' : 'Next step'} style={styles.navButton} onPress={finish} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  demo: { gap: 12, marginTop: spacing.sm },
  nav: { flexDirection: 'row', gap: 12, marginTop: spacing.sm },
  navButton: { flex: 1 },
});
