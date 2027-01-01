import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Field } from '@/components/field';
import { Findings } from '@/components/findings';
import { Body, Button, Options, Result } from '@/components/ui';
import { reviewBuild, type AppJson, type EasJson } from '@/lib/build-config';
import { reviewListing, type Listing } from '@/lib/listing';
import { FaqCard } from './01-faq-card';
import { SwipeRow } from './02-swipe-row';
import * as myDb from './03-expenses-db';
import { Orders, type Order } from './04-broken-screen';
import myApp from './05-build/app.json';
import myEas from './05-build/eas.json';
import { listing as myListing } from './06-store-listing';
import { FaqCard as FaqCardSolution } from './solutions/01-faq-card';
import { SwipeRow as SwipeRowSolution } from './solutions/02-swipe-row';
import * as dbSolution from './solutions/03-expenses-db';
import { Orders as OrdersSolution } from './solutions/04-broken-screen';
import appSolution from './solutions/05-build/app.json';
import easSolution from './solutions/05-build/eas.json';
import { listing as listingSolution } from './solutions/06-store-listing';

/** Screens around the exercises. You do not have to edit these. */

const faq = [
  ['When does the canteen open?', 'At 7 in the morning, from Monday to Saturday.'],
  ['Can I pay with my phone?', 'Yes, with any QR payment app.'],
];

function FaqPreview({ Card }: { Card: typeof FaqCard }) {
  const [run, setRun] = useState(0);
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      {faq.map(([question, answer]) => (
        <Card key={`${run} ${question}`} question={question} answer={answer} />
      ))}
      <Button label="Show the cards again" kind="secondary" onPress={() => setRun(run + 1)} />
    </ScrollView>
  );
}

function SwipePreview({ Row }: { Row: typeof SwipeRow }) {
  const all = ['Buy load', 'Lab report', 'Return the book'];
  const [tasks, setTasks] = useState(all);
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Body>Swipe a task to the left.</Body>
      {tasks.map((task) => (
        <Row key={task} title={task} onDelete={() => setTasks((now) => now.filter((t) => t !== task))} />
      ))}
      <Button label="Bring them back" kind="secondary" onPress={() => setTasks(all)} />
    </ScrollView>
  );
}

/** ':memory:' starts with an empty database every time, so you can change your migration freely. */
function DbPreview({ store }: { store: typeof myDb }) {
  return (
    <SQLiteProvider databaseName=":memory:" onInit={store.migrate}>
      <DbScreen store={store} />
    </SQLiteProvider>
  );
}

function DbScreen({ store }: { store: typeof myDb }) {
  const db = useSQLiteContext();
  const [label, setLabel] = useState("Mom's gift");
  const [category, setCategory] = useState<'Food' | 'Other'>('Food');
  const [sort, setSort] = useState<myDb.Sort>('newest');
  const [items, setItems] = useState<myDb.Expense[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    const saved = await store.loadSort();
    setSort(saved);
    setItems(await store.listExpenses(db, saved));
    setTotal(await store.totalFor(db, 'Food'));
  }, [db, store]);

  const run = async (action: () => Promise<unknown>) => {
    setError('');
    try {
      await action();
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- load waits for the database before it sets state
    load().catch((e: Error) => setError(e.message));
  }, [load]);

  return (
    <ScrollView contentContainerStyle={styles.screen} keyboardShouldPersistTaps="handled">
      <Field label="Label" value={label} onChangeText={setLabel} />
      <Options label="Category" options={['Food', 'Other']} value={category} onChange={setCategory} />
      {[50, 120].map((amount) => (
        <Button
          key={amount}
          label={`Add for PHP ${amount}`}
          onPress={() => run(() => store.addExpense(db, label, amount, category))}
        />
      ))}
      {error !== '' && <Result ok={false}>{error}</Result>}
      <Options
        label="Sort"
        options={['newest', 'highest']}
        value={sort}
        onChange={(next) => run(() => store.saveSort(next))}
      />
      <Body>Total for Food: PHP {total}</Body>
      {items.map((item) => (
        <View key={item.id} style={styles.row}>
          <Body style={styles.fill}>
            {item.label}, PHP {item.amount} ({item.category ?? 'no category'})
          </Body>
          <Button label={`Delete ${item.id}`} kind="secondary" onPress={() => run(() => store.deleteExpense(db, item.id))} />
        </View>
      ))}
    </ScrollView>
  );
}

const orders: Order[] = [
  { id: 2, item: 'Iced coffee', price: 80, qty: 2 },
  { id: 1, item: 'Pandesal', price: 5, qty: 10 },
];
const wait = <T,>(value: T) => new Promise<T>((resolve) => setTimeout(() => resolve(value), 800));
const answers = {
  'Two orders': () => wait({ data: orders, error: null }),
  'No orders': () => wait({ data: [], error: null }),
  'An error': () => wait({ data: null, error: { message: 'The server is not available.' } }),
};
type Answer = keyof typeof answers;

function OrdersPreview({ Screen }: { Screen: typeof Orders }) {
  const [answer, setAnswer] = useState<Answer>('Two orders');
  return (
    <View style={styles.fill}>
      <View style={styles.bar}>
        <Options label="The server sends" options={Object.keys(answers) as Answer[]} value={answer} onChange={setAnswer} />
      </View>
      <Screen key={answer} loadOrders={answers[answer]} />
    </View>
  );
}

function BuildPreview({ app, eas }: { app: AppJson; eas: EasJson }) {
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Findings items={reviewBuild(app, eas)} />
    </ScrollView>
  );
}

function ListingPreview({ listing }: { listing: Listing }) {
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Findings items={reviewListing(listing)} />
    </ScrollView>
  );
}

export const MyFaq = () => <FaqPreview Card={FaqCard} />;
export const FaqTarget = () => <FaqPreview Card={FaqCardSolution} />;
export const MySwipe = () => <SwipePreview Row={SwipeRow} />;
export const SwipeTarget = () => <SwipePreview Row={SwipeRowSolution} />;
export const MyDb = () => <DbPreview store={myDb} />;
export const DbTarget = () => <DbPreview store={dbSolution} />;
export const MyOrders = () => <OrdersPreview Screen={Orders} />;
export const OrdersTarget = () => <OrdersPreview Screen={OrdersSolution} />;
export const MyBuild = () => <BuildPreview app={myApp} eas={myEas} />;
export const BuildTarget = () => <BuildPreview app={appSolution} eas={easSolution} />;
export const MyListing = () => <ListingPreview listing={myListing} />;
export const ListingTarget = () => <ListingPreview listing={listingSolution} />;

const styles = StyleSheet.create({
  screen: { padding: 16, gap: 12 },
  bar: { padding: 16, paddingBottom: 0 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  fill: { flex: 1 },
});
