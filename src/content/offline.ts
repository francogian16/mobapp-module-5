import { SqlCrud } from '@/demos/offline/crud-demo';
import { OpenExpenses } from '@/demos/offline/expenses-link';
import { InjectionDemo } from '@/demos/offline/injection';
import { MigrationDemo } from '@/demos/offline/migration';
import { OfflineMistakes } from '@/demos/offline/mistakes';
import { StringsDemo } from '@/demos/offline/strings';
import { SyncDemo } from '@/demos/offline/sync-demo';
import { SavedTheme } from '@/demos/offline/theme-demo';
import { WhereOffline } from '@/demos/offline/where';
import type { Lesson } from './types';

export const offline: Lesson = {
  id: 'offline',
  title: 'Data that works offline',
  summary: 'AsyncStorage for settings, SQLite for records',
  goal: 'Keep settings and records on the phone, so the app works without a signal.',
  deck: 'Local_and_Offline_Data_AsyncStorage_and_SQLite.pptx',
  steps: [
    {
      title: 'Where data lives',
      body: [
        'Signals drop in elevators and on jeepneys. An app that keeps its data on the phone opens at once and keeps working.',
        'AsyncStorage and SQLite are not encrypted. Tokens stay in expo-secure-store.',
      ],
      task: 'Choose a place for each one.',
      Demo: WhereOffline,
      file: 'offline/where.tsx',
    },
    {
      title: 'AsyncStorage saves text',
      body: [
        'You save a string under a key and get a string back. Objects go through JSON.stringify and JSON.parse.',
        'getItem gives null when there is nothing, so always have a default.',
      ],
      code: `
await AsyncStorage.setItem('filters', JSON.stringify(filters));

const raw = await AsyncStorage.getItem('filters');
const filters = raw ? JSON.parse(raw) : { sort: 'newest' };`,
      task: 'Save the object in both ways and read what comes back.',
      Demo: StringsDemo,
      file: 'offline/strings.tsx',
    },
    {
      title: 'Remember the theme',
      body: [
        'This is the ThemeProvider from Module 4 with two new parts. It loads once when the app starts, and it saves on every change.',
        'Check the saved value before you use it. An older version of your app may have saved something else.',
      ],
      code: `
useEffect(() => {                       // load once
  AsyncStorage.getItem('theme').then((saved) => {
    if (saved === 'light' || saved === 'dark') setTheme(saved);
  });
}, []);

const toggleTheme = () => {
  const next = theme === 'light' ? 'dark' : 'light';
  setTheme(next);
  AsyncStorage.setItem('theme', next);  // save on change
};`,
      task: 'Change the theme, close the app completely and come back here.',
      Demo: SavedTheme,
      file: 'offline/theme-demo.tsx',
      note: { title: 'The provider', text: 'It is in src/context/ThemeContext.tsx.' },
    },
    {
      title: 'Open a database',
      body: [
        'With hundreds of records, AsyncStorage must load everything to find one. SQLite is a real database in a file, so you ask only for what you need.',
        'SQLiteProvider opens it. Every screen inside gets it with useSQLiteContext().',
      ],
      code: `
npx expo install expo-sqlite

// src/app/_layout.tsx
<SQLiteProvider databaseName="expenses.db" onInit={migrate}>
  <Stack />
</SQLiteProvider>

// in any screen
const db = useSQLiteContext();`,
      task: 'Open src/app/expenses.tsx and find both parts.',
    },
    {
      title: 'Migrations',
      body: [
        'The database stays on the phone when the app updates. So you change the tables in steps, and user_version remembers which steps this phone already ran.',
        'Never edit an old step. Add a new one.',
      ],
      code: `
if (version < 1) {
  await db.execAsync('CREATE TABLE IF NOT EXISTS expenses (...)');
  version = 1;
}
if (version < 2) {
  await db.execAsync('ALTER TABLE expenses ADD COLUMN category ...');
  version = 2;
}
await db.execAsync(\`PRAGMA user_version = \${version}\`);`,
      task: 'Find the phone that breaks when you edit step 1.',
      Demo: MigrationDemo,
      file: 'offline/migration.tsx',
      note: { title: 'The real one', text: 'migrate() is in src/lib/db.ts.' },
    },
    {
      title: 'Create, read, update, delete',
      body: [
        'runAsync writes. getAllAsync gives every row, and getFirstAsync gives one row or null.',
        'The ? marks are placeholders. The values go in separately.',
      ],
      task: 'Create two rows, then read, update and delete. This is a real database.',
      Demo: SqlCrud,
      file: 'offline/crud-demo.tsx',
      note: { title: 'Do not forget WHERE', text: 'DELETE and UPDATE without WHERE change every row.' },
    },
    {
      title: 'SQL injection',
      body: [
        'If you paste user text into the SQL, a quote can end your string. The rest then runs as SQL.',
        'With a placeholder, SQLite treats the text as data. Any text is safe.',
      ],
      code: `
// dangerous
await db.execAsync(\`INSERT INTO demo (label) VALUES ('\${label}')\`);

// safe
await db.runAsync('INSERT INTO demo (label) VALUES (?)', label);`,
      task: "Save Mom's gift. Then try the attack. Then do both with the safe code.",
      Demo: InjectionDemo,
      file: 'offline/injection.tsx',
      note: { title: 'Practice only', text: 'The attack runs on a small table in memory. Your other data is not touched.' },
    },
    {
      title: 'A complete screen',
      body: [
        'The Expenses app loads the list and the total, and loads again after every write. COALESCE gives 0 when the table is empty.',
      ],
      code: `
const load = useCallback(async () => {
  setItems(await listExpenses(db));
  setTotal(await totalExpenses(db));
}, [db]);

async function add() {
  await addExpense(db, label, amount);
  await load();
}`,
      task: 'Add expenses. Turn on airplane mode, add another, then close the app and open it again.',
      Demo: OpenExpenses,
      file: 'offline/expenses-link.tsx',
    },
    {
      title: 'Sync later',
      body: [
        'Offline first means that the app always writes to the phone first. A synced column marks what the server already has. When the phone is online again, the app sends the rest.',
        'The hard part is two phones that change the same row. You do not need sync for the graded task.',
      ],
      task: 'Add expenses offline. Then go online.',
      Demo: SyncDemo,
      file: 'offline/sync-demo.tsx',
      note: { title: 'This is a model', text: 'Nothing is sent. In a real app, @react-native-community/netinfo tells you when the phone is online.' },
    },
    {
      title: 'Common mistakes',
      body: ['Say the fix before you open it.'],
      Demo: OfflineMistakes,
      file: 'offline/mistakes.tsx',
    },
  ],
  quiz: [
    {
      question: 'Where do you keep 1,000 expenses that you filter and total?',
      options: ['expo-sqlite', 'AsyncStorage', 'expo-secure-store', 'useState'],
      answer: 0,
      why: 'SQL finds and adds rows without loading all of them.',
    },
    {
      question: 'What does getItem give for a key that does not exist?',
      options: ['An error', 'An empty string', 'undefined', 'null'],
      answer: 3,
      why: 'So use a default.',
    },
    {
      question: 'Your app is on phones already and needs a new column. What do you do?',
      options: ['Edit step 1', 'Add a new migration step', 'Rename the database', 'Ask users to reinstall'],
      answer: 1,
      why: 'Phones that ran step 1 will never run it again.',
    },
    {
      question: 'Which line is safe?',
      options: [
        "execAsync(`... VALUES ('${label}')`)",
        "runAsync('... VALUES (' + label + ')')",
        "runAsync('... VALUES (?)', label)",
        "execAsync('... VALUES (?)' + label)",
      ],
      answer: 2,
      why: 'The value is separate from the SQL.',
    },
    {
      question: 'The new row is in the database but not on the screen. Why?',
      options: ['WAL mode is on', 'The list was not loaded again', 'The phone is offline', 'The id is missing'],
      answer: 1,
      why: 'React does not watch the database. Call load() after each write.',
    },
  ],
};
