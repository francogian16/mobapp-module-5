import { useState } from 'react';

import { Table } from '@/components/table';
import { Options } from '@/components/ui';

type Rows = readonly (readonly [string, string])[];

/** Pick one thing and read its facts. */
export function Facts({ label, facts }: { label: string; facts: Record<string, Rows> }) {
  const names = Object.keys(facts);
  const [name, setName] = useState(names[0]);
  return (
    <>
      <Options label={label} options={names} value={name} onChange={setName} />
      <Table rows={facts[name]} />
    </>
  );
}
