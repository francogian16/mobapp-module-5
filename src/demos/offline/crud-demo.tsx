import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';

import { Body, Button, Code, Options, Stage } from '@/components/ui';
import { addExpense, deleteExpense, listExpenses, migrate, type Expense } from '@/lib/db';

const code = {
  Create: `db.runAsync(\n  'INSERT INTO expenses (label, amount) VALUES (?, ?)',\n  'Jeepney', 15)`,
  Read: `db.getAllAsync<Expense>(\n  'SELECT * FROM expenses ORDER BY created_at DESC')`,
  Update: `db.runAsync(\n  'UPDATE expenses SET amount = ? WHERE id = ?', 20, id)`,
  Delete: `db.runAsync('DELETE FROM expenses WHERE id = ?', id)`,
};
type Action = keyof typeof code;

/** ':memory:' is a real SQLite database that disappears when this step closes. */
export function SqlCrud() {
  return (
    <SQLiteProvider databaseName=":memory:" onInit={migrate}>
      <Crud />
    </SQLiteProvider>
  );
}

function Crud() {
  const db = useSQLiteContext();
  const [action, setAction] = useState<Action>('Create');
  const [rows, setRows] = useState<Expense[]>([]);
  const [result, setResult] = useState('');

  async function run() {
    const id = rows[0]?.id ?? 0;
    const answer = await {
      Create: () => addExpense(db, 'Jeepney', 15),
      Read: () => listExpenses(db),
      Update: () => db.runAsync('UPDATE expenses SET amount = ? WHERE id = ?', 20, id),
      Delete: () => deleteExpense(db, id),
    }[action]();
    setResult(
      Array.isArray(answer)
        ? `// an array with ${answer.length} ${answer.length === 1 ? 'row' : 'rows'}`
        : `// { changes: ${answer.changes}, lastInsertRowId: ${answer.lastInsertRowId} }`,
    );
    // Reload after a write, so the list matches the database.
    setRows(await listExpenses(db));
  }

  return (
    <>
      <Options label="Action" options={Object.keys(code) as Action[]} value={action} onChange={setAction} />
      <Code>{code[action]}</Code>
      <Button label="Run it" onPress={run} />
      {result !== '' && <Code>{result}</Code>}
      <Stage>
        {rows.length === 0 && <Body>The table is empty.</Body>}
        {rows.map((row) => (
          <Body key={row.id}>
            {row.id}. {row.label}: PHP {row.amount}
          </Body>
        ))}
      </Stage>
    </>
  );
}
