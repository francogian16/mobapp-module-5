import { useState } from 'react';
import { LayoutAnimation, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Body, Caption, Options } from '@/components/ui';
import { colors } from '@/constants/theme';

const presets = ['None', 'easeInEaseOut', 'linear', 'spring'] as const;

const faq = [
  ['When is the exam?', 'On the last week of the term. The room is on the class page.'],
  ['Can I use my own laptop?', 'Yes. Install everything before the exam.'],
  ['What do I bring?', 'Your student ID and a charger.'],
];

export function LayoutDemo() {
  const [preset, setPreset] = useState<(typeof presets)[number]>('None');
  const [open, setOpen] = useState<number>();
  const toggle = (index: number) => {
    // Call it right before the state change.
    if (preset !== 'None') LayoutAnimation.configureNext(LayoutAnimation.Presets[preset]);
    setOpen(open === index ? undefined : index);
  };
  return (
    <>
      <Options label="Preset" options={presets} value={preset} onChange={setPreset} />
      {faq.map(([question, answer], i) => (
        <View key={question} style={styles.item}>
          <Pressable accessibilityRole="button" aria-expanded={open === i} onPress={() => toggle(i)} style={styles.question}>
            <Text style={styles.text}>{question}</Text>
          </Pressable>
          {open === i && <Body>{answer}</Body>}
        </View>
      ))}
      {Platform.OS === 'web' && <Caption>The browser does not animate this. Use a phone.</Caption>}
    </>
  );
}

const styles = StyleSheet.create({
  item: { paddingHorizontal: 16, paddingBottom: 8, borderRadius: 10, overflow: 'hidden', backgroundColor: colors.surface },
  question: { minHeight: 48, justifyContent: 'center' },
  text: { fontSize: 16, fontWeight: '700', color: colors.forest },
});
