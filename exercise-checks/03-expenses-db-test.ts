import AsyncStorage from '@react-native-async-storage/async-storage';
import type { SQLiteDatabase } from 'expo-sqlite';

import {
  addExpense,
  deleteExpense,
  listExpenses,
  loadSort,
  migrate,
  saveSort,
  totalFor,
} from '@exercises/03-expenses-db';
import { openTestDatabase } from '../test-helpers/sqlite';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

let db: SQLiteDatabase;
beforeEach(async () => {
  await AsyncStorage.clear();
  db = openTestDatabase();
  await migrate(db);
});

const labels = async () => (await listExpenses(db, 'newest')).map((row) => row.label);

test('a phone that already ran step 1 gets the category column and keeps its rows', async () => {
  const old = openTestDatabase();
  await old.execAsync(`
    CREATE TABLE expenses (id INTEGER PRIMARY KEY AUTOINCREMENT, label TEXT NOT NULL,
      amount REAL NOT NULL CHECK (amount > 0));
    INSERT INTO expenses (label, amount) VALUES ('Old', 10);
    PRAGMA user_version = 1;`);
  await migrate(old);
  await migrate(old); // the app opens again
  expect(await listExpenses(old, 'newest')).toEqual([{ id: 1, label: 'Old', amount: 10, category: 'Other' }]);
});

test('addExpense saves the label, amount and category', async () => {
  await addExpense(db, 'Lunch', 90, 'Food');
  expect(await listExpenses(db, 'newest')).toEqual([{ id: 1, label: 'Lunch', amount: 90, category: 'Food' }]);
});

test('a label with a quote is saved as it is', async () => {
  await addExpense(db, "Mom's gift", 200, 'Other');
  expect(await labels()).toEqual(["Mom's gift"]);
});

test('a label cannot run its own SQL', async () => {
  const attack = "x', 1); DELETE FROM expenses; --";
  await addExpense(db, 'Lunch', 90, 'Food');
  await addExpense(db, attack, 1, 'Other');
  expect(await labels()).toEqual([attack, 'Lunch']);
});

test('the list is sorted by newest or by highest', async () => {
  await addExpense(db, 'Lunch', 90, 'Food');
  await addExpense(db, 'Shoes', 900, 'Other');
  await addExpense(db, 'Candy', 5, 'Food');
  expect(await labels()).toEqual(['Candy', 'Shoes', 'Lunch']);
  expect((await listExpenses(db, 'highest')).map((row) => row.label)).toEqual(['Shoes', 'Lunch', 'Candy']);
});

test('totalFor adds one category, and gives 0 when it is empty', async () => {
  await addExpense(db, 'Lunch', 90, 'Food');
  await addExpense(db, 'Candy', 5, 'Food');
  await addExpense(db, 'Shoes', 900, 'Other');
  expect(await totalFor(db, 'Food')).toBe(95);
  expect(await totalFor(db, 'Travel')).toBe(0);
});

test('deleteExpense removes only that row', async () => {
  await addExpense(db, 'Lunch', 90, 'Food');
  await addExpense(db, 'Shoes', 900, 'Other');
  await deleteExpense(db, 1);
  expect(await labels()).toEqual(['Shoes']);
});

test('the sort is remembered', async () => {
  await saveSort('highest');
  expect(await loadSort()).toBe('highest');
});

test('without a saved sort, or with a strange one, the sort is newest', async () => {
  expect(await loadSort()).toBe('newest');
  await AsyncStorage.setItem('exercise-sort', 'purple');
  expect(await loadSort()).toBe('newest');
});
