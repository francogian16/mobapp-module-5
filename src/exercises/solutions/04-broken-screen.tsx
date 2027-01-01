/** One way to solve exercise 4. Each comment names a bug. */
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { Button } from '@/components/ui';

export type Order = { id: number; item: string; price: number; qty: number };
type Props = { loadOrders: () => Promise<{ data: Order[] | null; error: { message: string } | null }> };

export function Orders({ loadOrders }: Props) {
  const [orders, setOrders] = useState<Order[]>();
  const [message, setMessage] = useState('');
  const [help, setHelp] = useState(false);

  useEffect(() => {
    // Bug 1: the error was ignored.
    loadOrders().then(({ data, error }) => {
      if (error) setMessage(error.message);
      setOrders(data ?? []);
    });
  }, [loadOrders]);

  let total = 0;
  for (const order of orders ?? []) {
    // Bug 2: = replaced the total instead of adding.
    total += order.price * order.qty;
  }

  // Bug 3: orders is undefined while it loads, and orders[0] is undefined when the list is empty.
  if (!orders) return <Text style={[styles.text, { padding: 16 }]}>Loading...</Text>;

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      {orders.length > 0 && <Text style={styles.title}>Last order: {orders[0].item}</Text>}
      {orders.length === 0 && message === '' && <Text style={styles.text}>You have no orders yet.</Text>}
      {orders.map((order) => (
        <Text key={order.id} style={styles.text}>
          {order.item} x {order.qty}
        </Text>
      ))}
      <Text style={styles.title}>Total: PHP {total}</Text>
      {message !== '' && <Text style={styles.error}>{message}</Text>}
      {/* Bug 4: setHelp(help) set the same value again. */}
      <Button label="Help" onPress={() => setHelp(!help)} />
      {help && <Text style={styles.text}>Call the canteen to change an order.</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 16, gap: 12 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#1A4731' },
  text: { fontSize: 16, color: '#1A2E24' },
  error: { fontSize: 16, color: '#A63D24' },
});
