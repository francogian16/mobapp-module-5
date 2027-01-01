/**
 * EXERCISE 4: Fix a broken screen (Lesson 4)
 * This screen has four bugs. Nobody marked them for you. Open the preview,
 * read each error, look at the real values, and fix one thing at a time.
 * Check your work in the terminal: npm run check -- 04
 *
 * It must do this:
 * - show "Loading..." until the orders arrive
 * - show each order, and the total of all orders
 * - show "You have no orders yet." when the list is empty
 * - show the message when loading fails
 * - open the help text only when someone presses Help
 */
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
    loadOrders().then(({ data }) => {
      setOrders(data ?? []);
    });
  }, [loadOrders]);

  let total = 0;
  for (const order of orders ?? []) {
    total = order.price * order.qty;
  }

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.title}>Last order: {orders![0].item}</Text>
      {orders!.map((order) => (
        <Text key={order.id} style={styles.text}>
          {order.item} x {order.qty}
        </Text>
      ))}
      <Text style={styles.title}>Total: PHP {total}</Text>
      {message !== '' && <Text style={styles.error}>{message}</Text>}
      <Button label="Help" onPress={() => setHelp(help)} />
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
