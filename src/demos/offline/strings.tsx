import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';

import { Button, Code, Options, Result } from '@/components/ui';

const KEY = 'demo-filters';
const filters = { sort: 'newest', category: 'food' };

export function StringsDemo() {
  const [way, setWay] = useState<'String(filters)' | 'JSON.stringify(filters)'>('String(filters)');
  const [raw, setRaw] = useState<string | null>();
  const json = way === 'JSON.stringify(filters)';

  async function saveAndLoad() {
    await AsyncStorage.setItem(KEY, json ? JSON.stringify(filters) : String(filters));
    setRaw(await AsyncStorage.getItem(KEY));
  }
  async function remove() {
    await AsyncStorage.removeItem(KEY);
    setRaw(await AsyncStorage.getItem(KEY));
  }

  return (
    <>
      <Options
        label="Save the object with"
        options={['String(filters)', 'JSON.stringify(filters)']}
        value={way}
        onChange={(next) => {
          setWay(next);
          setRaw(undefined);
        }}
      />
      <Button label="Save, then load" onPress={saveAndLoad} />
      <Button label="Remove, then load" kind="secondary" onPress={remove} />
      {raw !== undefined && <Code>{`getItem gives:\n${raw === null ? 'null' : `'${raw}'`}`}</Code>}
      {raw === null && <Result ok>Nothing saved gives null, so always have a default.</Result>}
      {raw && (
        <Result ok={json}>
          {json ? 'JSON.parse turns this back into your object.' : 'Your data is gone. Only this text was saved.'}
        </Result>
      )}
    </>
  );
}
