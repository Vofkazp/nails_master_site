import {createContext} from 'react';
import type {AppTheme, ThemeMode} from '@/styles/themes.ts';

export interface ThemeContextType {
  theme: AppTheme;
  mode: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}

export const ThemeContext = createContext<ThemeContextType | null>(null);