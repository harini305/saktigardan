'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Img from './Img';
import { SPA } from '@/lib/data';
import { toggle, usePicks } from '@/lib/picks';

const L = SPA.length, calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
export default function Spa() {
  const [at, setAt] = useState(0), [sel, setSel] = useState(SPA.map(() => 0)), sec = useRef(), book = useRef(), prog = useRef({ v: 0 }), picks = usePicks();
  const draw = (v) => {
    prog.current.v = v;
    book.current?.querySelectorAll('.leaf').forEach((el, k) => { const t = Math.min(1, Math.max(0, v - k)); el.style.transform = `rotateY(${-180 * t}deg)`; el.style.zIndex = t > 0.5 ? 10 + k : 10 + L - k; el.style.setProperty('--sh', Math.sin(t * Math.PI).toFixed(3)); });
    setAt(Math.round(v));
  };
  // While the section is held, scrolling turns the pages. Each chapter rests for most of its share of the scroll.
  useEffect(() => { sec.current.__book = (t) => { const x = t * (L - 1), k = Math.min(L - 2, Math.floor(x)), e = Math.min(1, Math.max(0, (x - k - 0.3) / 0.4)); draw(k + e * e * (3 - 2 * e)); }; draw(0); }, []);
  const open = (i) => {
    i = Math.min(L - 1, Math.max(0, i)); const s = sec.current;
    if (s.classList.contains('held')) { const y = s.getBoundingClientRect().top + scrollY - 84 + (i / (L - 1)) * (s.offsetHeight - (innerHeight - 84)); if (window.__lenis) window.__lenis.scrollTo(y, { duration: 0.9 }); else scrollTo(0, y); }
    else if (calm()) draw(i);
    else gsap.to(prog.current, { v: i, duration: 0.8, ease: 'power2.inOut', overwrite: true, onUpdate: () => draw(prog.current.v) });
  };
  const photo = (i) => {
    const c = SPA[i], t = c.l[sel[i]], n = `${t[0]} (${c.k.toLowerCase()})`, has = picks.includes(n);
    return (<div className="page pic" inert={at !== i}><Img n={c.img} alt={c.alt} sizes="(min-width:900px) 45vw, 100vw" /><div className="note"><h3>{t[0]}</h3><p>{t[2]}</p><button className="link" aria-pressed={has} onClick={() => toggle(n)}>{has ? 'Added. Remove it' : 'Add to my stay'}</button></div></div>);
  };
  const list = (i) => {
    const c = SPA[i];
    return (<div className="page list" inert={at !== i}><h3>{c.k}</h3><ul style={{ '--n': c.l.length }}>{c.l.map((t, j) => <li key={t[0]}><button aria-pressed={sel[i] === j} onClick={() => setSel(sel.map((x, q) => (q === i ? j : x)))}><b>{t[0]}</b><span>{t[1].map(([m, r]) => <em key={m}><small>{m} min</small> {r}</em>)}</span></button></li>)}</ul><p className="fine">Prices in IDR ++, per person</p></div>);
  };
  return (<section id="spa" className="spa" ref={sec} onKeyDown={(e) => { if (e.key === 'ArrowRight') open(at + 1); if (e.key === 'ArrowLeft') open(at - 1); }}><div className="stage">
    <div className="spa-top"><h2 data-chars>The Udyana Spa menu</h2><div className="tabs" role="group" aria-label="Menu chapters">{SPA.map((c, i) => <button key={c.k} aria-pressed={at === i} onClick={() => open(i)}>{c.k}</button>)}</div></div>
    <div className="book" ref={book}><div className="half left">{photo(0)}</div><div className="half right">{list(L - 1)}</div>
      {Array.from({ length: L - 1 }, (_, k) => <div className="leaf" key={k}><div className="side a">{list(k)}</div><div className="side b">{photo(k + 1)}</div></div>)}</div>
    <div className="slim">{photo(at)}{list(at)}</div>
  </div></section>);
}
