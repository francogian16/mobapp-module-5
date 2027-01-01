import { useState } from 'react';

import { Field } from '@/components/field';
import { Code, Result } from '@/components/ui';
import { packageProblem } from '@/lib/build-config';

export function PackageName() {
  const [name, setName] = useState('My App');
  const problem = packageProblem(name);
  return (
    <>
      <Field label="android.package" value={name} onChangeText={setName} autoCapitalize="none" autoCorrect={false} />
      <Code>{`"android": {\n  "package": "${name}"\n}`}</Code>
      <Result ok={!problem}>{problem ?? 'This works. Be sure that you want to keep it.'}</Result>
    </>
  );
}
