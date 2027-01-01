import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import type { SQLiteDatabase } from 'expo-sqlite';

/**
 * expo-sqlite needs a phone or a browser. In tests, this small copy runs the same
 * SQL on the SQLite that comes with Node. It has only the functions we use.
 */
export function openTestDatabase() {
  const db = new DatabaseSync(':memory:');
  return {
    execAsync: async (sql: string) => db.exec(sql),
    runAsync: async (sql: string, ...values: SQLInputValue[]) => {
      const { changes, lastInsertRowid } = db.prepare(sql).run(...values.flat());
      return { changes: Number(changes), lastInsertRowId: Number(lastInsertRowid) };
    },
    getAllAsync: async (sql: string, ...values: SQLInputValue[]) =>
      db.prepare(sql).all(...values.flat()).map((row) => ({ ...row })),
    getFirstAsync: async (sql: string, ...values: SQLInputValue[]) => {
      const row = db.prepare(sql).get(...values.flat());
      return row ? { ...row } : null;
    },
  } as unknown as SQLiteDatabase;
}
