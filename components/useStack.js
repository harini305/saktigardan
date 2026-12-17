'use client';
import { useState } from 'react';

// Downloads a photo only when it is first chosen, and keeps the last one on show until the new one has arrived.
export function useStack(on) {
  const [seen, setSeen] = useState([on]), [done, setDone] = useState([on]), [live, setLive] = useState(on);
  if (!seen.includes(on)) setSeen([...seen, on]);
  if (live !== on && done.includes(on)) setLive(on);
  return [seen, live, (n) => setDone((d) => (d.includes(n) ? d : [...d, n]))];
}
