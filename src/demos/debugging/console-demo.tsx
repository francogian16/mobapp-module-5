import { useState } from 'react';

import { Button, Code, Options } from '@/components/ui';

const notes = [
  { id: 1, title: 'Buy load' },
  { id: 2, title: 'Lab report' },
];
const error = null;

// These logs are the demo. In your own app, remove logs before you submit.
const logs = {
  'No label': { code: 'console.log(notes, error);', run: () => console.log(notes, error) },
  Labelled: { code: 'console.log({ notes, error });', run: () => console.log({ notes, error }) },
  Table: { code: 'console.table(notes);', run: () => console.table(notes) },
  Warning: {
    code: "console.warn('Empty list', { user: 'ana' });",
    run: () => console.warn('Empty list', { user: 'ana' }),
  },
};
type Log = keyof typeof logs;

export function ConsoleDemo() {
  const [log, setLog] = useState<Log>('No label');
  return (
    <>
      <Options label="Log" options={Object.keys(logs) as Log[]} value={log} onChange={setLog} />
      <Code>{logs[log].code}</Code>
      <Button label="Run it" onPress={logs[log].run} />
    </>
  );
}
