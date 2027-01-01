import { useState } from 'react';

import { Body, Button, Result } from '@/components/ui';
import { canApply, daysLeft, readyTesters, TESTERS_NEEDED } from '@/lib/testers';

export function Testers() {
  const [day, setDay] = useState(0);
  // One number per tester: days in a row in the test.
  const [testers, setTesters] = useState<number[]>(Array(12).fill(0));
  const pass = (days: number) => {
    setDay(day + days);
    setTesters(testers.map((t) => t + days));
  };
  const left = daysLeft(testers);
  return (
    <>
      <Body>Day {day}</Body>
      <Body>Testers in the test: {testers.length}</Body>
      <Body>With 14 days in a row: {readyTesters(testers)}</Body>
      <Button label="Wait 7 days" onPress={() => pass(7)} />
      <Button label="One tester leaves" kind="secondary" disabled={testers.length === 0} onPress={() => setTesters(testers.slice(1))} />
      <Button label="Add a tester" kind="secondary" disabled={testers.length >= 20} onPress={() => setTesters([...testers, 0])} />
      <Result ok={canApply(testers)}>
        {canApply(testers)
          ? 'You can apply for production.'
          : left === undefined
            ? `You need ${TESTERS_NEEDED - testers.length} more. A new tester starts at day 0.`
            : `Not yet. ${left} more days.`}
      </Result>
      <Button
        label="Start again"
        kind="secondary"
        onPress={() => {
          setDay(0);
          setTesters(Array(12).fill(0));
        }}
      />
    </>
  );
}
