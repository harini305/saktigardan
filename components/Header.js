'use client';
import { useEffect, useState } from 'react';
import { NAV } from '@/lib/data';
import { go } from '@/lib/picks';

export default function Header() {
  const [open, setOpen] = useState(false), [hide, setHide] = useState(false);
  useEffect(() => {
    const c = document.getElementById('contact'), f = () => setHide(c.getBoundingClientRect().top < 60);
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f);
  }, []);
  useEffect(() => {
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
    document.body.style.overflow = open ? 'hidden' : '';
    const k = (e) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [open]);
  const to = (id) => (e) => { e.preventDefault(); setOpen(false); document.body.style.overflow = ''; window.__lenis?.start(); go(id); };
  return (<header className={`hd ${hide ? 'hide' : ''} ${open ? 'open' : ''}`} inert={hide}>
    <a href="#home" onClick={to('home')} className="logo"><img src="/img/logo.webp" width="520" height="137" alt="Sakti Garden Resort & Spa" /></a>
    <nav id="menu" aria-label="Main">{NAV.map(([id, t]) => <a key={id} href={`#${id}`} onClick={to(id)}>{t}</a>)}</nav>
    <a href="#contact" onClick={to('contact')} className="btn">Book a stay</a>
    <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
  </header>);
}
