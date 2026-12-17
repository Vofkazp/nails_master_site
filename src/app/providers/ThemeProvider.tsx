import {useMemo, useState} from 'react';
import type {ReactNode} from 'react';
import {ThemeContext} from '@/context/ThemeContext.ts';
import {lightTheme, darkTheme, type ThemeMode} from '@/styles/themes';

const STORAGE_KEY_THEME = 'THEME_KEY';

export const ThemeProvider = ({children}: { children: ReactNode }) => {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_THEME);
    return saved === 'dark' ? 'dark' : 'light';
  });

  const setTheme = (newMode: ThemeMode) => {
    setMode(newMode);
    localStorage.setItem(STORAGE_KEY_THEME, newMode);
  };

  const toggleTheme = () => {
    setTheme(mode === 'light' ? 'dark' : 'light');
  };

  const theme = useMemo(
      () => mode === 'light' ? lightTheme : darkTheme,
      [mode],
  );

  const value = useMemo(
      () => ({
        theme,
        mode,
        toggleTheme,
        setTheme,
      }),
      [theme, mode],
  );

  return (
      <ThemeContext.Provider value={value}>
        {children}
      </ThemeContext.Provider>
  );
};