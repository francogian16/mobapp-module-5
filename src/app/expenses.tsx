import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Field } from '@/components/field';
import { Body, Button, Options, Title } from '@/components/ui';
import { colors, spacing } from '@/constants/theme';
import { addExpense, deleteExpense, listExpenses, migrate, totalExpenses, type Expense } from '@/lib/db';

const categories = ['Food', 'Transport', 'Other'] as const;

/** In your own app, put SQLiteProvider in src/app/_layout.tsx. Here only this screen needs it. */
export default function ExpensesScreen() {
  return (
    <SQLiteProvider databaseName="expenses.db" onInit={migrate}>
      <Expenses />
    </SQLiteProvider>
  );
}

function Expenses() {
  const db = useSQLiteContext();
  const insets = useSafeAreaInsets();
  const [items, setItems] = useState<Expense[]>([]);
  const [total, setTotal] = useState(0);
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<(typeof categories)[number]>('Food');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setItems(await listExpenses(db));
    setTotal(await totalExpenses(db));
  }, [db]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- load waits for the database before it sets state
    load();
  }, [load]);

  async function add() {
    const value = Number(amount);
    if (label.trim() === '') return setError('What did you buy?');
    if (!(value > 0)) return setError('The amount must be more than 0.');
    await addExpense(db, label.trim(), value, category);
    setLabel('');
    setAmount('');
    setError('');
    await load();
  }

  async function remove(id: number) {
    await deleteExpense(db, id);
    await load();
  }

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => String(item.id)}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.lg }]}
      ListHeaderComponent={
        <View style={styles.header}>
          <Title>Total: PHP {total.toFixed(2)}</Title>
          <Field label="What" value={label} onChangeText={setLabel} />
          <Field label="Amount" value={amount} onChangeText={setAmount} keyboardType="decimal-pad" error={error} />
          <Options label="Category" options={categories} value={category} onChange={setCategory} />
          <Button label="Add expense" onPress={add} />
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Body style={{ flex: 1 }}>
            {item.label}, PHP {item.amount.toFixed(2)} ({item.category})
          </Body>
          <Button label="Delete" kind="secondary" onPress={() => remove(item.id)} />
        </View>
      )}
      ListEmptyComponent={<Body>No expenses yet. Add one, then close the app and open it again.</Body>}
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, width: '100%', maxWidth: 720, alignSelf: 'center' },
  header: { gap: 12, marginBottom: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, borderTopWidth: 1, borderTopColor: colors.border },
});
