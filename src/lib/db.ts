import type { SQLiteDatabase } from 'expo-sqlite';

export type Expense = { id: number; label: string; amount: number; created_at: string; category: string };

/**
 * Brings the database on this phone up to date. user_version is a number that
 * SQLite keeps in the file. It says which steps this phone already ran.
 * To change the tables later, add a new step. Never edit an old one.
 */
export async function migrate(db: SQLiteDatabase) {
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  let version = row?.user_version ?? 0;
  if (version < 1) {
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        label TEXT NOT NULL,
        amount REAL NOT NULL CHECK (amount > 0),
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );`);
    version = 1;
  }
  if (version < 2) {
    await db.execAsync(`ALTER TABLE expenses ADD COLUMN category TEXT NOT NULL DEFAULT 'Other';`);
    version = 2;
  }
  await db.execAsync(`PRAGMA user_version = ${version}`);
}

// Every value goes in through a ? placeholder, never inside the SQL text.

export const listExpenses = (db: SQLiteDatabase) =>
  db.getAllAsync<Expense>('SELECT * FROM expenses ORDER BY created_at DESC, id DESC');

export async function totalExpenses(db: SQLiteDatabase) {
  // COALESCE gives 0 instead of null when the table is empty.
  const row = await db.getFirstAsync<{ total: number }>('SELECT COALESCE(SUM(amount), 0) AS total FROM expenses');
  return row?.total ?? 0;
}

export const addExpense = (db: SQLiteDatabase, label: string, amount: number, category = 'Other') =>
  db.runAsync('INSERT INTO expenses (label, amount, category) VALUES (?, ?, ?)', label, amount, category);

export const deleteExpense = (db: SQLiteDatabase, id: number) =>
  db.runAsync('DELETE FROM expenses WHERE id = ?', id);
