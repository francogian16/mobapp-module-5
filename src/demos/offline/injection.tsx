import { SQLiteProvider, useSQLiteContext, type SQLiteDatabase } from 'expo-sqlite';
import { useState } from 'react';

import { Field } from '@/components/field';
import { Body, Button, Code, Options, Result, Stage } from '@/components/ui';

const ATTACK = "x'); DELETE FROM demo; --";

/** A throwaway table, filled again on every run. */
async function fill(db: SQLiteDatabase) {
  await db.execAsync(`
    DROP TABLE IF EXISTS demo;
    CREATE TABLE demo (label TEXT NOT NULL);
    INSERT INTO demo (label) VALUES ('Lunch'), ('Jeepney');`);
}

export function InjectionDemo() {
  return (
    <SQLiteProvider databaseName=":memory:" onInit={fill}>
      <Injection />
    </SQLiteProvider>
  );
}

function Injection() {
  const db = useSQLiteContext();
  const [label, setLabel] = useState("Mom's gift");
  const [way, setWay] = useState<'Dangerous' | 'Safe'>('Dangerous');
  const [rows, setRows] = useState<string[]>();
  const [error, setError] = useState('');

  async function save() {
    setError('');
    await fill(db);
    try {
      // The dangerous line is here on purpose. Never write this in your app.
      if (way === 'Dangerous') await db.execAsync(`INSERT INTO demo (label) VALUES ('${label}')`);
      else await db.runAsync('INSERT INTO demo (label) VALUES (?)', label);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
    const found = await db.getAllAsync<{ label: string }>('SELECT label FROM demo');
    setRows(found.map((row) => row.label));
  }

  const clear = () => setRows(undefined);
  const wiped = rows !== undefined && !rows.includes('Lunch');
  return (
    <>
      <Options
        label="Code"
        options={['Dangerous', 'Safe']}
        value={way}
        onChange={(next) => {
          setWay(next);
          clear();
        }}
      />
      <Field
        label="Label"
        value={label}
        autoCapitalize="none"
        autoCorrect={false}
        onChangeText={(next) => {
          setLabel(next);
          clear();
        }}
      />
      <Button
        label="Type an attack for me"
        kind="secondary"
        onPress={() => {
          setLabel(ATTACK);
          clear();
        }}
      />
      <Code>
        {way === 'Dangerous'
          ? `-- this text runs as SQL\nINSERT INTO demo (label) VALUES ('${label}')`
          : `-- this text runs as SQL\nINSERT INTO demo (label) VALUES (?)\n-- this is only a value\n${label}`}
      </Code>
      <Button label="Save" onPress={save} />
      {rows && (
        <>
          <Stage>
            <Body style={{ fontWeight: '700' }}>Rows in the table</Body>
            {rows.length === 0 && <Body>None</Body>}
            {rows.map((row) => (
              <Body key={row}>{row}</Body>
            ))}
          </Stage>
          <Result ok={!error && !wiped}>
            {wiped
              ? 'The label ran its own SQL and deleted every row.'
              : error
                ? `The quote broke the SQL: ${error}`
                : 'Saved as plain text.'}
          </Result>
        </>
      )}
    </>
  );
}
