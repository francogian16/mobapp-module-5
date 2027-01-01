import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Theme = 'light' | 'dark';
type ThemeValue = { theme: Theme; toggleTheme: () => void };
const ThemeContext = createContext<ThemeValue | undefined>(undefined);

/** The ThemeProvider from Module 4. Now it remembers the theme after a restart. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    AsyncStorage.getItem('theme')
      .then((saved) => {
        // Storage can hold anything, so use only the values you expect.
        if (saved === 'light' || saved === 'dark') setTheme(saved);
      })
      .catch((error) => console.warn('Could not load the theme', error));
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    AsyncStorage.setItem('theme', next).catch((error) => console.warn('Could not save the theme', error));
  };

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme needs a ThemeProvider');
  return value;
}
