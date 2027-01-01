import { useState } from 'react';

import { Body, Button, Result } from '@/components/ui';

type Props = {
  /** In the right order. */
  steps: [name: string, why: string][];
  /** The order of the buttons, as indexes into steps. */
  shuffled: number[];
};

/** Tap the steps in the right order. */
export function Ordering({ steps, shuffled }: Props) {
  const [placed, setPlaced] = useState(0);
  const [wrong, setWrong] = useState<string>();
  const finished = placed === steps.length;
  return (
    <>
      {steps.slice(0, placed).map(([name, why], i) => (
        <Body key={name}>
          <Body style={{ fontWeight: '700' }}>
            {i + 1}. {name}.
          </Body>{' '}
          {why}
        </Body>
      ))}
      {wrong !== undefined && <Result ok={false}>{wrong} comes later. What must happen first?</Result>}
      {shuffled
        .filter((i) => i >= placed)
        .map((i) => (
          <Button
            key={steps[i][0]}
            label={steps[i][0]}
            kind="secondary"
            onPress={() => {
              const right = i === placed;
              setWrong(right ? undefined : steps[i][0]);
              if (right) setPlaced(placed + 1);
            }}
          />
        ))}
      {finished && <Button label="Start again" onPress={() => setPlaced(0)} />}
    </>
  );
}
