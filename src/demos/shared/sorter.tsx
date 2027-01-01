import { useState } from 'react';

import { Body, Button, Caption, Options, Result } from '@/components/ui';

type Item<T> = { item: string; answer: T; why: string };
type Props<T extends string> = { question: string; options: readonly T[]; items: Item<T>[] };

/** One case at a time: pick an answer, read why, go to the next one. */
export function Sorter<T extends string>({ question, options, items }: Props<T>) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<T>();
  const { item, answer, why } = items[index];
  const last = index === items.length - 1;
  return (
    <>
      <Caption>
        {index + 1} of {items.length}
      </Caption>
      <Body style={{ fontWeight: '700' }}>{item}</Body>
      <Options label={question} options={options} value={picked} onChange={setPicked} />
      {picked !== undefined && (
        <>
          <Result ok={picked === answer}>
            {picked === answer ? 'Yes. ' : `Better: ${answer}. `}
            {why}
          </Result>
          <Button
            label={last ? 'Start again' : 'Next case'}
            kind="secondary"
            onPress={() => {
              setIndex(last ? 0 : index + 1);
              setPicked(undefined);
            }}
          />
        </>
      )}
    </>
  );
}
