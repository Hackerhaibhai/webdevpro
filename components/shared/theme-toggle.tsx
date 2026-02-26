'use client';

import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('zappocart-theme');
    const isDark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('zappocart-theme', next ? 'dark' : 'light');
  };

  return (
    <button onClick={toggle} className="rounded-lg border px-3 py-2 text-sm" aria-label="Toggle dark mode">
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
