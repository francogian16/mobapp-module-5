import { useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { Body, Button, Code, Result } from '@/components/ui';
import { colors } from '@/constants/theme';

const cart = [
  { name: 'Iced coffee', price: 80, qty: 2 },
  { name: 'Pandesal', price: 5, qty: 10 },
];

/** Has a bug. In DevTools, open Sources, find this file and click the number of the line with total. */
function getTotal(items: typeof cart) {
  let total = 0;
  for (const item of items) {
    total = item.price * item.qty;
  }
  return total;
}

const lines = [
  'let total = 0;',
  'for (const item of items) {',
  '  total = item.price * item.qty;',
  '}',
  'return total;',
];

/** What a debugger shows before each line runs. */
const pauses = [
  { line: 0, scope: 'total: undefined' },
  { line: 1, scope: 'total: 0' },
  { line: 2, scope: "total: 0\nitem: { name: 'Iced coffee', price: 80, qty: 2 }" },
  { line: 2, scope: "total: 160\nitem: { name: 'Pandesal', price: 5, qty: 10 }" },
  { line: 4, scope: 'total: 50' },
];

export function BreakpointDemo() {
  const [at, setAt] = useState(0);
  const [total, setTotal] = useState<number>();
  const pause = pauses[at];
  const last = at === pauses.length - 1;
  return (
    <>
      <Body>The total must be PHP 210.</Body>
      <View style={styles.code}>
        {lines.map((line, i) => (
          <Text key={line} style={[styles.line, pause.line === i && styles.paused]}>
            {line}
          </Text>
        ))}
      </View>
      <Code>{pause.scope}</Code>
      <Button label={last ? 'Start again' : 'Step over'} onPress={() => setAt(last ? 0 : at + 1)} />
      {last && <Result ok={false}>160 became 50. The line replaces total. It needs += to add.</Result>}
      <Button label="Run the real getTotal()" kind="secondary" onPress={() => setTotal(getTotal(cart))} />
      {total !== undefined && <Body>getTotal() gives {total}</Body>}
    </>
  );
}

const styles = StyleSheet.create({
  code: { padding: 8, borderRadius: 8, backgroundColor: colors.code },
  line: { padding: 6, borderRadius: 4, fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }), fontSize: 14, color: colors.codeText },
  paused: { backgroundColor: colors.mint, color: colors.code },
});
