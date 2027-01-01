/** One way to solve exercise 3. */
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { SQLiteDatabase } from 'expo-sqlite';

export type Expense = { id: number; label: string; amount: number; category: string };
export type Sort = 'newest' | 'highest';

export async function migrate(db: SQLiteDatabase) {
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  let version = row?.user_version ?? 0;
  if (version < 1) {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        label TEXT NOT NULL,
        amount REAL NOT NULL CHECK (amount > 0)
      );`);
    version = 1;
  }
  if (version < 2) {
    await db.execAsync(`ALTER TABLE expenses ADD COLUMN category TEXT NOT NULL DEFAULT 'Other';`);
    version = 2;
  }
  await db.execAsync(`PRAGMA user_version = ${version}`);
}

export async function addExpense(db: SQLiteDatabase, label: string, amount: number, category: string) {
  await db.runAsync('INSERT INTO expenses (label, amount, category) VALUES (?, ?, ?)', label, amount, category);
}

export async function listExpenses(db: SQLiteDatabase, sort: Sort): Promise<Expense[]> {
  // The order is one of two texts from this file, never text from the user.
  const order = sort === 'highest' ? 'amount DESC' : 'id DESC';
  return db.getAllAsync<Expense>(`SELECT * FROM expenses ORDER BY ${order}`);
}

export async function totalFor(db: SQLiteDatabase, category: string): Promise<number> {
  const row = await db.getFirstAsync<{ total: number }>(
    'SELECT COALESCE(SUM(amount), 0) AS total FROM expenses WHERE category = ?',
    category,
  );
  return row?.total ?? 0;
}

export async function deleteExpense(db: SQLiteDatabase, id: number) {
  await db.runAsync('DELETE FROM expenses WHERE id = ?', id);
}

const SORT_KEY = 'exercise-sort';

export async function saveSort(sort: Sort) {
  await AsyncStorage.setItem(SORT_KEY, sort);
}

export async function loadSort(): Promise<Sort> {
  const saved = await AsyncStorage.getItem(SORT_KEY);
  return saved === 'highest' || saved === 'newest' ? saved : 'newest';
}
