import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Body, Button, Stage, Toggle } from '@/components/ui';

type Row = { id: number; synced: boolean };

/** A model of offline first. Nothing here uses the network. */
export function SyncDemo() {
  const [online, setOnline] = useState(false);
  const [rows, setRows] = useState<Row[]>([]);
  const server = rows.filter((row) => row.synced);
  const waiting = rows.length - server.length;

  const goOnline = (value: boolean) => {
    setOnline(value);
    if (value) setRows(rows.map((row) => ({ ...row, synced: true })));
  };

  return (
    <>
      <Toggle label="The phone is online" value={online} onChange={goOnline} />
      <Button label="Add an expense" onPress={() => setRows([...rows, { id: rows.length + 1, synced: online }])} />
      <View style={styles.row}>
        <Stage style={styles.fill}>
          <Body style={styles.bold}>Phone: SQLite</Body>
          {rows.map((row) => (
            <Body key={row.id}>
              Expense {row.id}, synced = {row.synced ? 1 : 0}
            </Body>
          ))}
        </Stage>
        <Stage style={styles.fill}>
          <Body style={styles.bold}>Server</Body>
          {server.map((row) => (
            <Body key={row.id}>Expense {row.id}</Body>
          ))}
        </Stage>
      </View>
      <Body accessibilityLiveRegion="polite">
        {waiting === 0 ? 'Nothing is waiting.' : `${waiting} waiting. The app keeps working.`}
      </Body>
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  fill: { flex: 1 },
  bold: { fontWeight: '700' },
});
