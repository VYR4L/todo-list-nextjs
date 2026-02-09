'use client';

/**
 * Custom Hook for Theme Registry Management
 * Provides theme switching functionality
 */

import { useTheme as useMuiTheme } from '@mui/material/styles';
import { useTheme as useNextTheme } from 'next-themes';
import { useState, useEffect, useCallback } from 'react';
import { TThemeScheme, TThemeMode } from '@/types';
import { DEFAULT_THEME_SCHEME } from '@/theme/constants';

export interface UseThemeRegistryReturn {
  // Current theme configuration
  scheme: TThemeScheme;
  mode: TThemeMode;

  // Theme setters
  setScheme: (scheme: TThemeScheme) => void;
  setMode: (mode: TThemeMode) => void;
  toggleMode: () => void;

  // MUI theme object
  muiTheme: ReturnType<typeof useMuiTheme>;

  // Loading state
  mounted: boolean;
}

/**
 * Hook to manage theme scheme and mode
 */
export function useThemeRegistry(): UseThemeRegistryReturn {
  const muiTheme = useMuiTheme();
  const { theme: nextTheme, setTheme: setNextTheme } = useNextTheme();
  const [scheme, setSchemeState] = useState<TThemeScheme>(DEFAULT_THEME_SCHEME);
  const [mounted, setMounted] = useState(false);

  // Load scheme from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const savedScheme = localStorage.getItem('todo-theme-scheme') as TThemeScheme;
    if (savedScheme) {
      setSchemeState(savedScheme);
    }
  }, []);

  // Set theme scheme
  const setScheme = useCallback((newScheme: TThemeScheme) => {
    setSchemeState(newScheme);
    localStorage.setItem('todo-theme-scheme', newScheme);

    // Trigger theme update via global function
    if (typeof window !== 'undefined' && (window as any).__setThemeScheme) {
      (window as any).__setThemeScheme(newScheme);
    }
  }, []);

  // Set theme mode
  const setMode = useCallback((newMode: TThemeMode) => {
    setNextTheme(newMode);
  }, [setNextTheme]);

  // Toggle between light and dark mode
  const toggleMode = useCallback(() => {
    const currentMode = (nextTheme || 'light') as TThemeMode;
    const newMode: TThemeMode = currentMode === 'light' ? 'dark' : 'light';
    setNextTheme(newMode);
  }, [nextTheme, setNextTheme]);

  return {
    scheme,
    mode: (nextTheme || 'light') as TThemeMode,
    setScheme,
    setMode,
    toggleMode,
    muiTheme,
    mounted,
  };
}
