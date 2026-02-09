'use client';

/**
 * Theme Registry for Next.js App Router with MUI
 * Handles client-side theme setup with next-themes integration
 */

import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider as NextThemesProvider, useTheme } from 'next-themes';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { TThemeScheme, TThemeMode } from '@/types';
import { createMuiThemeOptions } from './muiTheme';
import { DEFAULT_THEME_SCHEME, DEFAULT_THEME_MODE } from './constants';

interface ThemeRegistryProps {
  children: React.ReactNode;
}

/**
 * Theme Registry Component
 * Integrates MUI with next-themes for theme switching
 */
export function ThemeRegistry({ children }: ThemeRegistryProps) {
  return (
    <AppRouterCacheProvider>
      <NextThemesProvider
        attribute="class"
        defaultTheme={DEFAULT_THEME_MODE}
        enableSystem={false}
        storageKey="todo-theme-mode"
        disableTransitionOnChange
      >
        <MuiThemeProvider>{children}</MuiThemeProvider>
      </NextThemesProvider>
    </AppRouterCacheProvider>
  );
}

/**
 * Internal MUI Theme Provider
 */
function MuiThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme: nextThemeMode, systemTheme } = useTheme();
  const [themeScheme, setThemeScheme] = React.useState<TThemeScheme>(DEFAULT_THEME_SCHEME);
  const [mounted, setMounted] = React.useState(false);

  // Load theme scheme from localStorage on mount
  React.useEffect(() => {
    setMounted(true);
    const savedScheme = localStorage.getItem('todo-theme-scheme') as TThemeScheme;
    if (savedScheme) {
      const validSchemes = ['minimalist', 'neubrutalism', 'aurora', 'glassmorphism', 'claymorphism', 'bauhaus', 'organic-flow'];
      if (validSchemes.includes(savedScheme)) {
        setThemeScheme(savedScheme);
      }
    }
  }, []);

  // Create theme based on current scheme and mode
  const theme = React.useMemo(() => {
    const mode = (mounted ? (nextThemeMode || DEFAULT_THEME_MODE) : DEFAULT_THEME_MODE) as TThemeMode;
    return createTheme(createMuiThemeOptions(themeScheme, mode));
  }, [themeScheme, nextThemeMode, mounted]);

  // Expose theme scheme setter via context
  React.useEffect(() => {
    (window as any).__setThemeScheme = (scheme: TThemeScheme) => {
      setThemeScheme(scheme);
      localStorage.setItem('todo-theme-scheme', scheme);
    };
  }, []);

  // Prevent flash of wrong theme
  if (!mounted) {
    return null;
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
