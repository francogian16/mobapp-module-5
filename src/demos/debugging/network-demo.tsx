import { useState } from 'react';

import { Button, Code, Options, Result } from '@/components/ui';

const base = 'https://api.open-meteo.com/v1/forecast';
const requests = {
  'Good request': `${base}?latitude=13.94&longitude=121.16&current=temperature_2m`,
  'Wrong value': `${base}?latitude=999&longitude=121.16`,
  'Wrong address': 'https://api.open-meteo.com/v1/forcast',
};
type Name = keyof typeof requests;

export function NetworkDemo() {
  const [name, setName] = useState<Name>('Good request');
  const [answer, setAnswer] = useState<{ status?: number; body: string }>();
  const [busy, setBusy] = useState(false);

  async function send() {
    setBusy(true);
    try {
      const response = await fetch(requests[name]);
      setAnswer({ status: response.status, body: (await response.text()).slice(0, 400) });
    } catch (error) {
      setAnswer({ body: error instanceof Error ? error.message : String(error) });
    }
    setBusy(false);
  }

  const status = answer?.status;
  return (
    <>
      <Options
        label="Request"
        options={Object.keys(requests) as Name[]}
        value={name}
        onChange={(next) => {
          setName(next);
          setAnswer(undefined);
        }}
      />
      <Code>{requests[name]}</Code>
      <Button label={busy ? 'Sending...' : 'Send it'} disabled={busy} onPress={send} />
      {answer && (
        <>
          <Result ok={status === 200}>
            {status === undefined
              ? 'No status. The request never got an answer. Check the connection and the address.'
              : status < 300
                ? `${status}. It worked. Now read the body.`
                : status < 500
                  ? `${status}. Something is wrong with your request.`
                  : `${status}. The server has a problem.`}
          </Result>
          <Code>{answer.body}</Code>
        </>
      )}
    </>
  );
}
