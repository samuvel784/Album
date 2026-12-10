import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { getPrefs, savePrefs } from '../storage/store';

const ThemeContext = createContext(null);

export const ACCENTS = [
  { id: 'gold', label: 'Gold', a1: '#e0b66a', a2: '#ef9bad' },
  { id: 'rose', label: 'Rose', a1: '#ef9bad', a2: '#bdaef2' },
  { id: 'sky', label: 'Sky', a1: '#8dc2f0', a2: '#bdaef2' },
  { id: 'mint', label: 'Mint', a1: '#7fe0b8', a2: '#8dc2f0' },
];

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  const [accent, setAccentState] = useState('gold');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    getPrefs().then((p) => {
      setTheme(p.theme || 'dark');
      setAccentState(p.accent || 'gold');
      setReady(true);
    });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-accent', accent);
  }, [theme, accent]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark';
      savePrefs({ theme: next });
      return next;
    });
  }, []);

  const setAccent = useCallback((next) => {
    setAccentState(next);
    savePrefs({ accent: next });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, accent, ready, toggleTheme, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
