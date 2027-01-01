import { usePathname, useRouter } from 'expo-router';

import { Screen } from '@/components/screen';
import { Body, Button, Code, Title } from '@/components/ui';

/** Shown when no file in src/app matches the URL. */
export default function NotFound() {
  const pathname = usePathname();
  const router = useRouter();
  return (
    <Screen>
      <Title>No file matches {pathname}</Title>
      <Body>Expo Router looked in src/app and found nothing for this URL. Check that:</Body>
      <Body>1. The file is inside src/app.</Body>
      <Body>2. The file name matches the href, including spelling and case.</Body>
      <Body>3. The file has a default export.</Body>
      <Code>{`// src/app${pathname}.tsx\nexport default function MyScreen() {\n  return <Text>It works</Text>;\n}`}</Code>
      <Button
        label="Go back"
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      />
    </Screen>
  );
}
