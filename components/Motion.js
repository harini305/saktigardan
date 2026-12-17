'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

// One continuous page. Lenis softens the visitor's own scroll and each section has its own scroll animation. No snapping.
const X = [0, 14, 33, 50, 67, 86, 100], Y = [34, 27, 8, 5, 8, 27, 34]; // a hipped roof with upturned corners, like the resort's houses
const roof = (t) => `polygon(${X.map((x, i) => `${x}% ${(Y[i] * t).toFixed(2)}%`).join(',')},100% 100%,0% 100%)`;

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText); window.scrollTo(0, 0);
    const mm = gsap.matchMedia(), $ = (s) => document.querySelector(s); let dead = false;
    mm.add({ ok: '(prefers-reduced-motion:no-preference)', wide: '(min-width:900px) and (min-height:560px) and (prefers-reduced-motion:no-preference)' }, (ctx) => {
      const { ok, wide } = ctx.conditions, off = []; if (!ok) return;
      if (matchMedia('(pointer:fine)').matches) {
        const l = (window.__lenis = new Lenis({ lerp: 0.1 })), t = (s) => l.raf(s * 1000); l.on('scroll', ScrollTrigger.update); gsap.ticker.add(t); gsap.ticker.lagSmoothing(0);
        off.push(() => { gsap.ticker.remove(t); l.destroy(); window.__lenis = null; });
      }
      const scrub = (trigger, start, end) => ({ trigger, start, end, scrub: 0.5, invalidateOnRefresh: true });
      // Home: the photo is cut to a roof shape as it leaves
      const media = $('.hero-media'), h = { t: 0 };
      gsap.timeline({ scrollTrigger: scrub('.hero', 'top top', 'bottom top') }).to(h, { t: 1, ease: 'none', duration: 1, onUpdate: () => { media.style.clipPath = h.t > 0.002 ? roof(h.t) : ''; } }, 0).to(media, { yPercent: 16, ease: 'none', duration: 1 }, 0).to('.hero-copy', { y: -90, opacity: 0, ease: 'none', duration: 0.45 }, 0);
      // Resort: four cards climb from different depths and settle in line
      gsap.utils.toArray('.lift').forEach((c, i) => gsap.fromTo(c, { y: [150, 280, 90, 210][i], rotation: [-5, 4, 6, -4][i] }, { y: 0, rotation: 0, ease: 'power1.out', scrollTrigger: scrub(wide ? '.resort' : '.flips', wide ? 'top 95%' : 'top 105%', wide ? 'top 18%' : 'top 60%') }));
      // Rooms: the photo opens below a roof edge, the flat plan tips over and its walls rise
      const ph = $('[data-eave]'), o = { t: 1.6 };
      gsap.to(o, { t: 0, ease: 'none', onUpdate: () => { ph.style.clipPath = o.t < 0.004 ? '' : roof(o.t); }, scrollTrigger: scrub('.rooms', 'top 90%', 'top 15%') });
      gsap.fromTo('.rooms .par', { yPercent: -6, scale: 1.16 }, { yPercent: 4, scale: 1.1, ease: 'none', scrollTrigger: scrub('.rooms', 'top bottom', 'bottom top') });
      gsap.fromTo('.plan', { rotationX: 0, rotationZ: 0 }, { rotationX: 56, rotationZ: -8, ease: 'none', scrollTrigger: scrub('.walk', 'top 98%', 'top 58%') });
      const rise = $('.rise'), w = { z: 0.02 }, up = () => { rise.style.transform = `scale3d(1,1,${w.z})`; }; up();
      gsap.to(w, { z: 1, ease: 'none', onUpdate: up, scrollTrigger: scrub('.walk', 'top 85%', 'top 54%') }); off.push(() => { rise.style.transform = ''; });
      // Dining slides over Rooms, and the napkin opens with the scroll
      if (wide) gsap.to('.rooms-in', { yPercent: 18, ease: 'none', scrollTrigger: scrub('.dining', 'top bottom', 'top 84px') });
      const fan = $('.fan'), open = (t) => fan.__fan(0.04 + 0.96 * t.progress);
      ScrollTrigger.create({ trigger: fan, start: 'top 92%', end: wide ? 'top 24%' : 'top 45%', onUpdate: open, onRefresh: open });
      // Spa: the menu comes up from the table, then is held while the scroll turns its pages
      gsap.fromTo('.book', { rotationX: 38, y: 130, scale: 0.86 }, { rotationX: 0, y: 0, scale: 1, ease: 'none', scrollTrigger: scrub('.spa', 'top 85%', 'top 84px') });
      if (wide) { const s = $('#spa'), turn = (t) => s.__book(t.progress); s.classList.add('held'); ScrollTrigger.create({ trigger: s, start: 'top 84px', end: 'bottom bottom', onUpdate: turn, onRefresh: turn }); off.push(() => { s.classList.remove('held'); s.__book?.(0); }); }
      // Classes: the tubes are hung in, then sway with the speed of the scroll
      const cl = $('#classes');
      gsap.from('.tube', { yPercent: -115, stagger: { each: 0.05, from: 'edges' }, duration: 0.9, ease: 'power3.out', clearProps: 'transform', scrollTrigger: { trigger: '.bamboo', start: 'top 92%' }, onComplete: () => cl.__sway(40) });
      ScrollTrigger.create({ trigger: '.bamboo', start: 'top 80%', end: 'bottom top', onUpdate: (t) => { const v = t.getVelocity(); if (Math.abs(v) > 250) cl.__sway(Math.max(-9, Math.min(9, v / 260))); } });
      gsap.fromTo('.now', { xPercent: 14 }, { xPercent: 0, ease: 'none', scrollTrigger: scrub('.classes', 'top 90%', 'top 25%') });
      // Contact: the tray is set down straight and the form slides up over the leaf
      gsap.from('.tray', { rotation: -7, y: 70, ease: 'none', scrollTrigger: scrub('.contact', 'top 85%', 'top 25%') });
      gsap.from('.contact form', { y: 130, ease: 'none', scrollTrigger: scrub('.contact', 'top 90%', 'top 12%') });
      document.fonts.ready.then(() => { if (dead) return; ctx.add(() => {
        const from = [{ yPercent: 60, rotation: 8 }, { yPercent: -50 }, { x: 26 }, { scale: 0.6 }, { yPercent: -80, rotation: -9 }, { yPercent: 40, scaleY: 0.5 }];
        gsap.utils.toArray('[data-chars]').forEach((e, n) => { const s = SplitText.create(e, { type: 'words,chars' }); gsap.from(s.chars, { ...from[n % 6], opacity: 0, duration: 0.6, stagger: 0.018, ease: 'power3.out', scrollTrigger: { trigger: e, start: 'top 88%' }, onComplete: () => s.revert() }); });
        gsap.utils.toArray('[data-words]').forEach((e) => { const s = SplitText.create(e, { type: 'words' }); gsap.from(s.words, { y: 14, opacity: 0, duration: 0.5, stagger: 0.012, ease: 'power3.out', scrollTrigger: { trigger: e, start: 'top 90%' }, onComplete: () => s.revert() }); });
        ScrollTrigger.refresh(); }); });
      return () => { off.forEach((f) => f()); media.style.clipPath = ''; ph.style.clipPath = ''; };
    });
    const l = () => ScrollTrigger.refresh(); addEventListener('load', l);
    return () => { dead = true; removeEventListener('load', l); mm.revert(); };
  }, []);
  return null;
}
