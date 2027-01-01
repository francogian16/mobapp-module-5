import { useState } from 'react';

import { Code, Options, Result, Toggle } from '@/components/ui';

/** A model. It does not read any real variable. */
export function EnvVars() {
  const [where, setWhere] = useState<'Expo Go' | 'The APK'>('Expo Go');
  const [onExpo, setOnExpo] = useState(false);
  const found = where === 'Expo Go' || onExpo;
  return (
    <>
      <Options label="Run the app in" options={['Expo Go', 'The APK']} value={where} onChange={setWhere} />
      <Toggle label="Variable is on expo.dev, for preview" value={onExpo} onChange={setOnExpo} />
      <Code>{`process.env.EXPO_PUBLIC_SUPABASE_URL\n// ${found ? "'https://your-project.supabase.co'" : 'undefined'}`}</Code>
      <Result ok={found}>
        {where === 'Expo Go'
          ? 'The value comes from .env on your laptop.'
          : onExpo
            ? 'EAS put the value into the app during the build.'
            : 'The build worked, but the app cannot reach Supabase. Git ignores .env, so EAS never got it.'}
      </Result>
    </>
  );
}
