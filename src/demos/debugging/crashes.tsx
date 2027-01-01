import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Platform } from 'react-native';

import { Button, Caption, Code, Options, Reveal } from '@/components/ui';

const bugs = {
  'Stray text': {
    kind: 'text',
    code: '<View>\n  {count && <Body>You have {count} messages</Body>}\n</View>\n// count is 0',
    fix: '{count > 0 && <Body>You have {count} messages</Body>}',
  },
  'No data yet': {
    kind: 'undefined',
    code: 'const [notes] = useState([]);\n<Body>{notes[0].title}</Body>',
    fix: "<Body>{notes[0]?.title ?? 'No notes yet'}</Body>",
  },
  'Too many renders': {
    kind: 'renders',
    code: 'setOpen(open + 1);   // in the component body\n// onPress={setOpen(true)} does the same',
    fix: '<Button onPress={() => setOpen(true)} />',
  },
};
type Bug = keyof typeof bugs;

export function Crashes() {
  const router = useRouter();
  const [bug, setBug] = useState<Bug>('No data yet');
  const { kind, code, fix } = bugs[bug];
  return (
    <>
      <Options label="Bug" options={Object.keys(bugs) as Bug[]} value={bug} onChange={setBug} />
      <Code>{code}</Code>
      <Button
        label="Open the broken screen"
        onPress={() => router.push({ pathname: '/crash/[kind]', params: { kind } })}
      />
      {bug === 'Stray text' && (
        <Caption>
          {Platform.OS === 'web'
            ? 'The browser shows a 0 and no error. Use a phone.'
            : 'This one may not crash. Look for an error bar at the bottom, and tap it.'}
        </Caption>
      )}
      <Reveal key={bug} title="Show the fix">
        <Code>{fix}</Code>
      </Reveal>
      <Caption>Screen code: src/app/crash/[kind].tsx</Caption>
    </>
  );
}
