'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Img from './Img';
import { useStack } from './useStack';
import I from '@/lib/images.json';
import { CLASSES } from '@/lib/data';
import { add, go } from '@/lib/picks';

const N = CLASSES.length, NOTE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
export default function Classes() {
  const [at, setAt] = useState(0), [snd, setSnd] = useState(false), sec = useRef(), bar = useRef(), pic = useRef(), ac = useRef(null), last = useRef(-1), [seen, live, ready] = useStack(at), down = useRef({ on: false, i: -1 });
  const st = useRef({ a: Array(N).fill(0), v: Array(N).fill(0), sh: 0, on: false, raf: 0 });
  useEffect(() => {
    const s = st.current, els = [...bar.current.querySelectorAll('.tube')]; let t0 = 0;
    // Each tube is a damped pendulum that tugs a little on its neighbours
    const tick = (t) => {
      const dt = Math.min(0.032, Math.max(0.001, (t - t0) / 1000)); t0 = t; let busy = 0;
      for (let i = 0; i < N; i++) { s.v[i] += (-62 * s.a[i] + ((s.a[i - 1] || 0) + (s.a[i + 1] || 0)) * 6 - 2.1 * s.v[i]) * dt; s.a[i] += s.v[i] * dt; busy += Math.abs(s.a[i]) + Math.abs(s.v[i]) * 0.1; els[i].style.rotate = `${s.a[i].toFixed(3)}deg`; }
      s.sh *= Math.exp(-5 * dt); pic.current.style.transform = `translate3d(${(Math.sin(t * 0.06) * s.sh * 5).toFixed(2)}px,0,0) rotate(${(Math.sin(t * 0.05) * s.sh * 0.7).toFixed(3)}deg)`;
      s.raf = s.on && (busy > 0.05 || s.sh > 0.01) ? requestAnimationFrame(tick) : 0;
    };
    s.wake = () => { if (!s.raf && s.on && !still()) { t0 = performance.now(); s.raf = requestAnimationFrame(tick); } };
    sec.current.__sway = (v) => { if (still()) return; s.v.forEach((x, i) => { s.v[i] = Math.max(-70, Math.min(70, x + v * (0.6 + 0.5 * Math.sin(i * 1.7)))); }); s.wake(); };
    const io = new IntersectionObserver(([e]) => { s.on = e.isIntersecting; if (s.on) s.wake(); else { ac.current?.suspend(); setSnd(false); } }, { threshold: 0.05 }); io.observe(sec.current);
    return () => { io.disconnect(); cancelAnimationFrame(s.raf); s.raf = 0; ac.current?.close(); ac.current = null; };
  }, []);
  const ring = (i) => {
    const c = ac.current; if (!c || !snd) return; const t = c.currentTime, f = 196 * 2 ** (NOTE[i] / 12);
    [[1, 0.3, 0.9], [2.76, 0.1, 0.25], [5.4, 0.04, 0.09]].forEach(([m, g, d]) => { const o = c.createOscillator(), a = c.createGain(); o.frequency.value = f * m; a.gain.setValueAtTime(0.0001, t); a.gain.exponentialRampToValueAtTime(g, t + 0.004); a.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(a).connect(c.destination); o.start(t); o.stop(t + d + 0.05); });
  };
  const strike = (i) => {
    const s = st.current;
    if (!still()) {
      s.v[i] += i % 2 ? 62 : -62; s.sh = 1; s.wake();
      const m = bar.current.querySelector('.mallet'), b = bar.current.querySelectorAll('.tube')[i], x = b.offsetLeft + b.offsetWidth * 0.7;
      gsap.killTweensOf(m); gsap.fromTo(m, { x: x + 46, y: b.offsetHeight * 0.5, rotation: 34, opacity: 1 }, { x, rotation: -6, duration: 0.09, ease: 'power2.in', onComplete: () => gsap.to(m, { x: x + 60, rotation: 40, opacity: 0, duration: 0.5, ease: 'power2.out' }) });
    }
    ring(i); setAt(i);
  };
  useEffect(() => {
    if (last.current === live) return; const first = last.current < 0; last.current = live; if (first || still()) return;
    const x = ((live + 0.5) / N) * 100; gsap.fromTo(pic.current.querySelector('.ph.on'), { clipPath: `inset(0% ${99 - x}% 0% ${x - 1}%)` }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'power3.out', clearProps: 'clipPath' });
  }, [live]);
  const sweep = (e) => { if (!down.current.on) return; const b = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.tube'); if (b && +b.dataset.i !== down.current.i) { down.current.i = +b.dataset.i; strike(down.current.i); } };
  const lift = () => { down.current.on = false; };
  const sound = () => { if (!ac.current) ac.current = new (window.AudioContext || window.webkitAudioContext)(); if (snd) ac.current.suspend(); else ac.current.resume(); setSnd(!snd); };
  const key = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (at + d + N) % N; strike(n); bar.current.querySelectorAll('.tube')[n].focus(); };
  const c = CLASSES[at], small = I[CLASSES[live][1]][0] < 720;
  return (<section id="classes" className="classes" ref={sec}><div className="classes-in">
    <div className="copy"><h2 data-chars>Play the bamboo, find a class</h2><p data-words>Strike a tube and its class appears. Learn gamelan or flute, make an offering tray, weave a basket, carve stone or join the dancers.</p></div>
    <div className={`now ${small ? 'small' : ''}`}>
      <div className="pics" ref={pic}>{seen.map((i) => [CLASSES[i], i]).map(([x, i]) => <div key={x[0]} className={`ph ${i === live ? 'on' : ''}`}><Img n={x[1]} onLoad={() => ready(i)} alt={i === live ? x[4] : ''} sizes={I[x[1]][0] < 720 ? '500px' : '(min-width:900px) 36vw, 100vw'} /></div>)}</div>
      <div className="about" aria-live="polite"><h3>{c[0]}</h3><p>{c[2]}</p><p className="fine">{c[3]}</p>
        <div className="row"><button className="btn lite" onClick={() => { add(c[0] + (c[0] === 'Open-top tour' ? '' : ' class')); go('contact'); }}>Add to my stay</button><button className="link" aria-pressed={snd} onClick={sound}>{snd ? 'Sound off' : 'Sound on'}</button></div></div></div>
    <div className="bamboo" ref={bar} onKeyDown={key} onPointerDown={() => { down.current.on = true; }} onPointerMove={sweep} onPointerUp={lift} onPointerCancel={lift} onPointerLeave={lift}><i className="beam" /><i className="mallet" />
      {CLASSES.map((x, i) => <button key={x[0]} data-i={i} className={`tube ${i === at ? 'on' : ''}`} style={{ '--l': 1 - i * 0.034 }} aria-pressed={i === at} onPointerDown={() => { down.current.i = i; strike(i); }} onClick={(e) => e.detail === 0 && strike(i)}><span>{x[0]}</span></button>)}</div>
  </div></section>);
}
