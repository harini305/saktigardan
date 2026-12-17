'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Img from './Img';
import { flower } from '@/lib/flower';
import { go } from '@/lib/picks';

const S = [['pool', 'The pool at Sakti Garden, with parasols and palms', [0.55, 0.45]], ['garden-room', 'A Deluxe Garden room behind ferns', [0.6, 0.5]], ['house', 'A two-storey house with a red tiled roof', [0.5, 0.45]], ['dinner', 'A candlelit table beside the pool at dusk', [0.5, 0.35]]];
// Every change starts somewhere else, from another angle; the third uses three flowers
const V = [[{ x: 0.42, y: -0.05, tilt: [-0.5, 0.45], spin: 1.1, late: 0 }], [{ x: 0.58, y: 0.28, tilt: [0.5, -0.5], spin: -1.2, late: 0 }],
  [{ x: 0.3, y: -0.3, tilt: [-0.4, 0.5], spin: 0.9, late: 0, size: 0.8 }, { x: 0.74, y: 0.35, tilt: [0.5, -0.3], spin: -0.9, late: 0.1, size: 0.65 }, { x: 0.7, y: -0.52, tilt: [-0.4, -0.5], spin: 1.1, late: 0.18, size: 0.5 }], [{ x: 0.36, y: 0.12, tilt: [0.15, 0.85], spin: 1.3, late: 0 }]];

export default function Hero() {
  const root = useRef(), cv = useRef(), api = useRef(), [at, setAt] = useState(0);
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, F = calm ? null : flower(cv.current), T = [], st = { i: 0, n: 0, busy: false, seen: true, e: 0 }, canvas = cv.current; let dead = false, timer, tw;
    // Each photo is downloaded once, just before its turn; WebGL reuses the very file the <img> picked
    const imgs = root.current.querySelectorAll('.zoom img');
    const load = async (i) => {
      const el = imgs[i]; if (el.dataset.set && !el.srcset) { el.loading = 'eager'; el.srcset = el.dataset.set; }
      await el.decode(); if (T[i] || !F) return; const im = new Image(); im.src = el.currentSrc; await im.decode(); if (!dead && !T[i]) T[i] = F.tex(im);
    };
    const arm = (ms = 7000) => { clearTimeout(timer); timer = setTimeout(() => next(), ms); };
    const next = async (pt) => {
      if (st.busy || dead) return; if (!st.seen || document.hidden) return arm(1500); st.busy = true; const i = st.i, j = (i + 1) % S.length;
      if (!F) { await load(j).catch(() => {}); if (dead) return; st.i = j; setAt(j); st.busy = false; return arm(); }
      try { await Promise.all([load(i), load(j)]); } catch { st.busy = false; return arm(3000); } if (dead) return;
      const base = V[st.n++ % V.length], fl = pt ? [{ ...base[0], x: pt[0], y: pt[1], size: 1 }] : innerWidth < 700 ? base.slice(0, 1).map((f) => ({ ...f, x: 0.1, y: 0.35, size: 0.7 })) : base;
      st.e = 0; F.draw(T[i], T[j], S[i][2], S[j][2], 0, fl); canvas.style.opacity = 1;
      tw = gsap.to(st, { e: 1, duration: 2.5, ease: 'none', onUpdate: () => F.draw(T[i], T[j], S[i][2], S[j][2], st.e, fl), onComplete: () => { st.i = j; setAt(j); setTimeout(() => { canvas.style.opacity = 0; st.busy = false; }, 300); arm(); load((j + 1) % S.length).catch(() => {}); } });
    };
    api.current = next; window.__hero = { next, at: (e) => { tw?.pause(); tw?.progress(e); }, st };
    const zoom = calm ? null : gsap.to(root.current.querySelector('.zoom'), { scale: 1.03, duration: 9, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    const io = new IntersectionObserver(([e]) => { st.seen = e.intersectionRatio > 0.35; if (st.seen) zoom?.play(); else zoom?.pause(); }, { threshold: [0, 0.35, 0.6] }); io.observe(root.current); arm(5500);
    return () => { dead = true; clearTimeout(timer); tw?.kill(); zoom?.kill(); io.disconnect(); delete window.__hero; };
  }, []);
  const tap = (e) => { const r = cv.current.getBoundingClientRect(); api.current?.([((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2]); };
  return (<section id="home" className="hero" ref={root}>
    <div className="hero-media" onClick={tap}><div className="zoom">{S.map(([n, alt, f], i) => <Img key={n} n={n} alt={i === at ? alt : ''} eager={i === 0} hold={i > 0} className={i === at ? 'on' : ''} style={{ objectPosition: `${f[0] * 100}% ${(1 - f[1]) * 100}%` }} />)}<canvas ref={cv} aria-hidden="true" /></div><i className="shade" /></div>
    <div className="hero-copy"><h1>A garden stay near central Ubud</h1><p>Garden rooms, a swim-up bar and Udyana Spa, five minutes from the centre of Ubud.</p>
      <div className="row"><button className="btn" onClick={() => go('contact')}>Book a stay</button><button className="btn lite" onClick={() => go('rooms')}>See the rooms</button></div></div></section>);
}
