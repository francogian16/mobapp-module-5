import { addExpense, deleteExpense, listExpenses, migrate, totalExpenses } from '../src/lib/db';
import { openTestDatabase } from '../test-helpers/sqlite';

test('an expense is saved, counted and deleted', async () => {
  const db = openTestDatabase();
  await migrate(db);
  const { lastInsertRowId } = await addExpense(db, 'Jeepney', 15);
  await addExpense(db, "Mom's gift", 200);
  expect(await totalExpenses(db)).toBe(215);

  await deleteExpense(db, lastInsertRowId);
  expect((await listExpenses(db)).map((row) => row.label)).toEqual(["Mom's gift"]);
});

test('an empty table has a total of 0', async () => {
  const db = openTestDatabase();
  await migrate(db);
  expect(await totalExpenses(db)).toBe(0);
});

test('a phone with version 1 gets the new column and keeps its rows', async () => {
  const db = openTestDatabase();
  await db.execAsync(`
    CREATE TABLE expenses (id INTEGER PRIMARY KEY AUTOINCREMENT, label TEXT NOT NULL, amount REAL NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')));
    INSERT INTO expenses (label, amount) VALUES ('Old', 10);
    PRAGMA user_version = 1;`);
  await migrate(db);
  await migrate(db); // the app opens again
  expect(await listExpenses(db)).toMatchObject([{ label: 'Old', category: 'Other' }]);
});
