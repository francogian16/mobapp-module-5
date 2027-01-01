/**
 * EXERCISE 3: An expenses database (Lesson 3)
 * Saving works, but it is not safe, and some functions are empty. Follow the
 * TODOs, save, and try every button in the preview.
 * Check your work in the terminal: npm run check -- 03
 * The check runs your SQL on a real SQLite database.
 */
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
  // TODO 1: add step 2. It adds a column: category TEXT NOT NULL DEFAULT 'Other'.
  //         Do not edit step 1, because some phones already ran it.
  await db.execAsync(`PRAGMA user_version = ${version}`);
}

export async function addExpense(db: SQLiteDatabase, label: string, amount: number, category: string) {
  // TODO 2: this is open to SQL injection. Use runAsync with ? placeholders, and save the category.
  await db.execAsync(`INSERT INTO expenses (label, amount) VALUES ('${label}', ${amount})`);
}

export async function listExpenses(db: SQLiteDatabase, sort: Sort): Promise<Expense[]> {
  // TODO 3: 'newest' shows the highest id first. 'highest' shows the biggest amount first.
  return db.getAllAsync<Expense>('SELECT * FROM expenses');
}

export async function totalFor(db: SQLiteDatabase, category: string): Promise<number> {
  // TODO 4: add the amounts of this category with SUM. Give 0 when there are none.
  return 0;
}

export async function deleteExpense(db: SQLiteDatabase, id: number) {
  // TODO 5: delete this one expense. Do not forget WHERE.
}

const SORT_KEY = 'exercise-sort';

export async function saveSort(sort: Sort) {
  await AsyncStorage.setItem(SORT_KEY, sort);
}

export async function loadSort(): Promise<Sort> {
  // TODO 6: read SORT_KEY. Use the saved text only if it is 'newest' or 'highest'.
  //         In every other case, give 'newest'.
  return 'newest';
}
