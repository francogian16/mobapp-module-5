import { useState } from 'react';

import { Field } from '@/components/field';
import { Caption, Options } from '@/components/ui';
import { limits } from '@/lib/listing';

const fields = {
  'Google Play': [
    ['App name', limits.name],
    ['Short description', limits.shortDescription],
  ],
  'App Store': [
    ['App name', limits.name],
    ['Subtitle', limits.subtitle],
    ['Keywords', limits.keywords],
  ],
} as const;

export function ListingLimits() {
  const [store, setStore] = useState<keyof typeof fields>('Google Play');
  const [text, setText] = useState<Record<string, string>>({});
  return (
    <>
      <Options label="Store" options={['Google Play', 'App Store']} value={store} onChange={setStore} />
      {fields[store].map(([name, limit]) => {
        const value = text[name] ?? '';
        const over = value.length - limit;
        return (
          <Field
            key={name}
            label={`${name}: ${value.length} of ${limit}`}
            value={value}
            onChangeText={(next) => setText({ ...text, [name]: next })}
            error={over > 0 ? `${over} too many` : undefined}
          />
        );
      })}
      <Caption>Describe the app you are making for the graded task.</Caption>
    </>
  );
}
