'use client';

import { useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

/**
 * Runs in <head> before the page paints, so the first frame already has the
 * right colours: the saved choice, otherwise the device setting.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';var d=document.documentElement;d.classList.toggle('dark',t==='dark');d.style.colorScheme=t;}catch(e){}})();`;

const read = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => mo.disconnect();
}

/** The current theme. The server render assumes light; the browser corrects it straight away. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => 'light');
}

/** Switch theme, remember it, and let colours ease across for a moment. */
export function setTheme(t: Theme) {
  const d = document.documentElement;
  d.classList.add('theme-anim');
  d.classList.toggle('dark', t === 'dark');
  d.style.colorScheme = t;
  try {
    localStorage.setItem('theme', t);
  } catch {
    /* private mode: the switch still works for this visit */
  }
  window.setTimeout(() => d.classList.remove('theme-anim'), 650);
}

export const toggleTheme = () => setTheme(read() === 'dark' ? 'light' : 'dark');
