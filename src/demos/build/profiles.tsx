import { useState } from 'react';

import { Code, Options, Result, Toggle } from '@/components/ui';
import { fileFor } from '@/lib/build-config';

export function Profiles() {
  const [name, setName] = useState<'preview' | 'production'>('preview');
  const [apk, setApk] = useState(false);
  const preview = { distribution: 'internal', environment: 'preview', ...(apk && { android: { buildType: 'apk' } }) };
  const production = { environment: 'production' };
  const file = fileFor(name === 'preview' ? preview : production);
  return (
    <>
      <Toggle label={'"buildType": "apk" in preview'} value={apk} onChange={setApk} />
      <Code>{JSON.stringify({ build: { preview, production } }, null, 2)}</Code>
      <Options label="--profile" options={['preview', 'production']} value={name} onChange={setName} />
      <Code>{`eas build -p android --profile ${name}`}</Code>
      <Result ok={name === 'production' || file === '.apk'}>
        {file === '.apk'
          ? 'You get an .apk. Phones can install it.'
          : name === 'production'
            ? 'You get an .aab for Google Play.'
            : 'You get an .aab. Your classmates cannot install it.'}
      </Result>
    </>
  );
}
