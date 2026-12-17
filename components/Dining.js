'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import I from '@/lib/images.json';
import { DINING } from '@/lib/data';
import { add, go } from '@/lib/picks';
import { onTouch } from '@/lib/touch';

const N = 16, A = 180 / N;
const src = (n) => { const a = I[n].slice(0, -1); return { '--s': `url(/img/${n}-${a[1]}.webp)`, '--l': `url(/img/${n}-${a[a.length - 1]}.webp)` }; };
// A fan-folded napkin: 16 pleats hinged at the bottom centre, each printed with its own slice of the photo.
const pleat = (i, w, h) => {
  const R = Math.hypot(w, h) * 1.1, p = (d) => { const r = (d * Math.PI) / 180; return `${w / 2 - Math.cos(r) * R}px ${h - Math.sin(r) * R}px`; };
  return `polygon(${w / 2}px ${h + 2}px,${p(i * A - 0.35)},${p((i + 1) * A + 0.35)})`;
};

export default function Dining() {
  const [at, setAt] = useState(0), [under, setUnder] = useState(0);
  const box = useRef(), p = useRef({ v: 1 }), tw = useRef(), lock = useRef(false), drag = useRef(null), cur = useRef(0);
  const draw = (v) => { p.current.v = v; box.current?.querySelectorAll('.pleat').forEach((el, i) => { el.style.transform = `rotate(${(90 - (i + 0.5) * A) * (1 - v)}deg)`; el.firstChild.style.opacity = (1 - v) * (i % 2 ? 0.75 : 0.15); }); };
  const to = (v, duration, done) => { tw.current?.kill(); tw.current = gsap.to(p.current, { v, duration, ease: 'power3.out', onUpdate: () => draw(p.current.v), onComplete: done }); };
  useEffect(() => {
    const el = box.current, fit = () => { const { clientWidth: w, clientHeight: h } = el; el.querySelectorAll('.pleat').forEach((x, i) => { x.style.clipPath = pleat(i, w, h); x.style.transformOrigin = '50% 100%'; }); };
    const ro = new ResizeObserver(fit); ro.observe(el); fit(); draw(1);
    el.__fan = (v) => { if (!lock.current) draw(v); };
    return () => { ro.disconnect(); tw.current?.kill(); };
  }, []);
  const pick = (i) => {
    if (i === cur.current) return; lock.current = true; setUnder(cur.current); cur.current = i; setAt(i);
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return draw(1);
    draw(0.02); to(1, 1.15, () => setUnder(i));
  };
  const down = (e) => { if (e.button) return; lock.current = true; tw.current?.kill(); drag.current = { x: e.clientX, v: p.current.v, m: 0 }; };
  const move = (e) => {
    const d = drag.current; if (!d) return; const dx = Math.abs(e.clientX - d.x);
    if (dx > 8 && !d.m) { d.m = 1; setUnder((cur.current + 1) % 3); box.current.setPointerCapture(e.pointerId); }
    if (d.m) draw(Math.max(0.02, d.v - dx / (box.current.clientWidth * 0.55)));
  };
  const up = () => {
    const d = drag.current, n = (cur.current + 1) % 3; drag.current = null; if (!d) return; if (!d.m) return pick(n);
    if (p.current.v < 0.55) to(0.02, 0.3, () => { cur.current = n; setAt(n); requestAnimationFrame(() => requestAnimationFrame(() => draw(1))); });
    else to(1, 0.5, () => setUnder(cur.current));
  };
  const d = DINING[at];
  return (<section id="dining" className="dining"><div className="dining-in">
    <div className="copy"><h2 data-chars>Dinner, drinks and a table by the pool</h2>
      <div className="tabs" role="group" aria-label="Where to eat">{DINING.map((x, i) => <button key={x.k} aria-pressed={at === i} onClick={() => pick(i)} {...onTouch(() => pick(i))}>{x.k}</button>)}</div>
      <div className="swap">{DINING.map((x, i) => <p key={x.k} aria-hidden={at !== i} className={at === i ? 'on' : ''}>{x.p}</p>)}</div>
      <button className="btn lite" onClick={() => { add(d.pick); go('contact'); }}>{d.cta}</button></div>
    <div className="fan" ref={box} role="img" aria-label={d.alt} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <div className="under" style={under === at ? { backgroundImage: 'none' } : src(DINING[under].img)} />
      {Array.from({ length: N }, (_, i) => <div className="pleat" key={i} style={src(d.img)}><i /></div>)}</div>
  </div></section>);
}
