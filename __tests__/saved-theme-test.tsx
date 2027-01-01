import AsyncStorage from '@react-native-async-storage/async-storage';
import { render, screen, userEvent } from '@testing-library/react-native';

import { ThemeProvider } from '../src/context/ThemeContext';
import { SavedTheme } from '../src/demos/offline/theme-demo';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const open = () =>
  render(
    <ThemeProvider>
      <SavedTheme />
    </ThemeProvider>,
  );

beforeEach(() => AsyncStorage.clear());

test('the theme is the same after a restart', async () => {
  const first = await open();
  await userEvent.press(screen.getByRole('button', { name: 'Change the theme' }));
  await first.unmount();
  await open();
  expect(await screen.findByText('Theme: dark')).toBeOnTheScreen();
});

test('a strange saved value is ignored', async () => {
  await AsyncStorage.setItem('theme', 'purple');
  await open();
  expect(screen.getByText('Theme: light')).toBeOnTheScreen();
});
