import { useEffect, useState } from 'react';
import { STORAGE_KEYS } from '../constants/ui.js';
import { readText, writeText } from '../lib/storage.js';

// Initial theme: saved choice first, otherwise the operating system preference.
function initialDarkMode() {
  const saved = readText(STORAGE_KEYS.theme);
  if (saved) return saved === 'dark';
  return typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches;
}

// Keeps the <html class="dark"> class, localStorage and React state in sync.
export function useTheme() {
  const [dark, setDark] = useState(initialDarkMode);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    writeText(STORAGE_KEYS.theme, dark ? 'dark' : 'light');
  }, [dark]);

  return [dark, setDark];
}
