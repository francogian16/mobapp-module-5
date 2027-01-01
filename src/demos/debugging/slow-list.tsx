import { useState } from 'react';

import { Field } from '@/components/field';
import { Body, Caption, Options, Stage } from '@/components/ui';
import { blockJs } from '@/lib/block-js';

const ways = ['The search text', 'Only the page'] as const;

export function SlowListDemo() {
  const [way, setWay] = useState<(typeof ways)[number]>('The search text');
  const [text, setText] = useState('');
  return (
    <>
      <Options label="SlowReport gets" options={ways} value={way} onChange={setWay} />
      <Field label="Type fast here" value={text} onChangeText={setText} />
      <Stage>
        <SlowReport search={way === 'The search text' ? text : undefined} page={1} />
      </Stage>
      <Caption>In the Profiler, press record, type, then stop. Look for SlowReport.</Caption>
    </>
  );
}

/** Renders slowly on purpose. It never uses search, but a changed prop still makes it render. */
function SlowReport({ page }: { search?: string; page: number }) {
  blockJs(150);
  return <Body>Report, page {page}</Body>;
}
