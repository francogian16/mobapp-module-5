import { useState } from 'react';

import { Button, Code, Options, Result } from '@/components/ui';

const phones = { 'New phone': 0, 'Installed last month': 1 } as const;
type Phone = keyof typeof phones;
const ways = ['Add a new step', 'Edit step 1'] as const;
type Way = (typeof ways)[number];

/** Plays migrate() for two phones. Version 2 of the app needs a category column. */
export function MigrationDemo() {
  const [phone, setPhone] = useState<Phone>('New phone');
  const [way, setWay] = useState<Way>('Edit step 1');
  const [log, setLog] = useState<string[]>();

  const change =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      setLog(undefined);
    };

  const run = () => {
    const version = phones[phone];
    const lines = [`PRAGMA user_version -> ${version}`];
    const step1 = way === 'Edit step 1' ? 'CREATE TABLE expenses (..., category)' : 'CREATE TABLE expenses (...)';
    lines.push(version < 1 ? `step 1: ${step1}` : 'step 1: skipped, already done');
    if (way === 'Add a new step') lines.push('step 2: ALTER TABLE expenses ADD COLUMN category');
    setLog(lines);
  };

  const ok = way === 'Add a new step' || phone === 'New phone';
  return (
    <>
      <Options label="You change the code: " options={ways} value={way} onChange={change(setWay)} />
      <Options label="Phone" options={Object.keys(phones) as Phone[]} value={phone} onChange={change(setPhone)} />
      <Button label="Open the updated app" onPress={run} />
      {log && (
        <>
          <Code>{log.join('\n')}</Code>
          <Result ok={ok}>{ok ? 'The category column is there.' : 'Error: no such column: category. This phone never ran your change.'}</Result>
        </>
      )}
    </>
  );
}
