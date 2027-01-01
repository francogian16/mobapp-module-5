import { Fixes } from '../shared/fixes';

export function OfflineMistakes() {
  return (
    <Fixes
      items={[
        ['AsyncStorage gives back [object Object]', 'Save with JSON.stringify and load with JSON.parse.'],
        ['The app crashes on a new phone', 'getItem gave null. Use a default.'],
        ['A token is in AsyncStorage', 'It is not encrypted. Use expo-secure-store.'],
        ['Thousands of records are in AsyncStorage', 'Use SQLite and ask only for the rows you need.'],
        ["User input is inside the SQL text", 'Use ? placeholders with runAsync and getAllAsync.'],
        ['You edited an old migration step', 'Phones that ran it never run it again. Add a new step.'],
        ['A new row does not show up', 'Load the list again after every insert, update and delete.'],
      ]}
    />
  );
}
