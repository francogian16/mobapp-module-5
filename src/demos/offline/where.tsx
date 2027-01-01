import { Sorter } from '../shared/sorter';

export function WhereOffline() {
  return (
    <Sorter
      question="Where should it live?"
      options={['AsyncStorage', 'expo-sqlite', 'expo-secure-store', 'Your backend']}
      items={[
        { item: 'Dark or light theme', answer: 'AsyncStorage', why: 'One small setting.' },
        { item: '2,000 expenses to filter and total', answer: 'expo-sqlite', why: 'SQL finds and adds them without loading everything.' },
        { item: 'The login token', answer: 'expo-secure-store', why: 'The other two are not encrypted.' },
        { item: 'Has the user seen the welcome screen?', answer: 'AsyncStorage', why: 'One yes or no.' },
        { item: 'A group list that four phones share', answer: 'Your backend', why: 'Local data stays on one phone. You can keep a copy in SQLite.' },
      ]}
    />
  );
}
