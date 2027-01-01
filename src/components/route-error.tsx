import { useRouter, type ErrorBoundaryProps } from 'expo-router';
import { Component, type ReactNode } from 'react';

import { Screen } from '@/components/screen';
import { Body, Button, Code, Title } from '@/components/ui';

/**
 * Shown instead of a screen that crashed. A route uses it with
 * export { RouteError as ErrorBoundary } from '@/components/route-error';
 */
export function RouteError({ error, retry }: ErrorBoundaryProps) {
  const router = useRouter();
  return (
    <Screen>
      <Title>This screen crashed</Title>
      <Code>{error.message}</Code>
      <Body>Read the first line. Then look for the file and line number in the red screen or the terminal.</Body>
      <Button label="Try again" onPress={retry} />
      <Button
        label="Go back"
        kind="secondary"
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      />
    </Screen>
  );
}

/** Catches a crash in its children, so the rest of the screen keeps working. */
export class CatchCrash extends Component<{ children: ReactNode }, { error?: Error }> {
  state: { error?: Error } = {};
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return <RouteError error={error} retry={async () => this.setState({ error: undefined })} />;
  }
}
