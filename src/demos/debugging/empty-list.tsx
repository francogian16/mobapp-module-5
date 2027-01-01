import { useState } from 'react';

import { Body, Code, Options } from '@/components/ui';

const cases = {
  '200 and []': {
    body: '[]',
    cause: 'The request worked, but row level security matched no rows.',
    fix: 'Check the select policy. Is it for the authenticated role? Does it compare user_id?',
  },
  '403 and an error': {
    body: '{ "code": "42501",\n  "message": "permission denied for table notes" }',
    cause: 'The table was never granted to logged-in users.',
    fix: 'Run the grant in the SQL Editor.',
  },
  'No request': {
    body: '// nothing in the Network panel',
    cause: 'Your code never asked for the notes.',
    fix: 'Check the effect that calls load(). Put a breakpoint there.',
  },
};
type Case = keyof typeof cases;

export function EmptyList() {
  const [found, setFound] = useState<Case>();
  return (
    <>
      <Options label="What does Network show?" options={Object.keys(cases) as Case[]} value={found} onChange={setFound} />
      {found && (
        <>
          <Code>{cases[found].body}</Code>
          <Body>Cause: {cases[found].cause}</Body>
          <Body>Fix: {cases[found].fix}</Body>
        </>
      )}
    </>
  );
}
