'use client';
import { useSyncExternalStore } from 'react';

let list = [];
const subs = new Set(), none = [];
const set = (n) => { list = n; subs.forEach((f) => f()); };
export const toggle = (name) => set(list.includes(name) ? list.filter((x) => x !== name) : [...list, name].slice(-9));
export const add = (name) => { if (!list.includes(name)) toggle(name); };
export const usePicks = () => useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => list, () => none);
export const go = (id) => {
  const el = document.getElementById(id); if (!el) return;
  const l = window.__lenis;
  if (l) l.scrollTo(el); else el.scrollIntoView();
};
