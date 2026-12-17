'use client';
import { useRef, useState } from 'react';
import { MAIL, NAV, WA } from '@/lib/data';
import { go, toggle, usePicks } from '@/lib/picks';

const IDEAS = ['Deluxe Garden, downstairs', 'Flower bath (baths)', 'Gamelan class'], HUE = ['#C4161C', '#E0B02A', '#E98BA4', '#FBF6EA', '#8E5BA6'];
const Flower = ({ c }) => (<svg viewBox="-20 -20 40 40" aria-hidden="true">{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 0C-12 -6 -11 -18 -3 -19C0 -17 3 -20 7 -17C12 -11 6 -4 0 0Z" fill={c} stroke="#16301F" strokeOpacity=".18" strokeWidth=".6" transform={`rotate(${a})`} />)}<circle r="3" fill="#7A2E22" /><circle r="1.6" fill="#E0B02A" /></svg>);

export default function Contact() {
  const picks = usePicks(), form = useRef(), map = useRef(), [err, setErr] = useState('');
  const text = () => {
    const f = new FormData(form.current), v = (k) => f.get(k)?.trim(), bad = (m, k) => { setErr(m); form.current.querySelector(`[name=${k}]`).focus(); return null; };
    for (const k of ['name', 'in', 'out']) if (!v(k)) return bad('Please add your name and both dates.', k);
    if (v('out') <= v('in')) return bad('The departure date must be after the arrival date.', 'out');
    setErr('');
    return ['Hello Sakti Garden, I would like the rate for a stay.', `Name: ${v('name')}`, `Dates: ${v('in')} to ${v('out')}`, `Guests: ${v('guests')}`, picks.length && `I am interested in: ${picks.join('; ')}`, v('msg') && `Message: ${v('msg')}`].filter(Boolean).join('\n');
  };
  const wa = (e) => { e.preventDefault(); const t = text(); if (t) window.open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`, '_blank', 'noopener'); };
  const mail = () => { const t = text(); if (t) location.href = `mailto:${MAIL}?subject=${encodeURIComponent('Stay enquiry')}&body=${encodeURIComponent(t)}`; };
  const link = (id) => (e) => { e.preventDefault(); go(id); };
  return (<><section id="contact" className="contact"><div className="contact-in">
    <div className="copy"><h2 data-chars>Plan your stay</h2><p>Tell us your dates and we will reply with the rate. Anything you add on this page is laid in your offering tray.</p>
      <div className="tray"><div className="leafmat" aria-hidden="true" /><ul>{(picks.length ? picks : IDEAS).map((p, i) => <li key={p}><button onClick={() => toggle(p)} aria-label={picks.length ? `Remove ${p}` : `Add ${p}`}><Flower c={HUE[i % 5]} /><span>{picks.length ? p : `Add ${p.replace(/ \(.*/, '')}`}</span></button></li>)}</ul></div>
      <address><span>Jl. Suweta, Ubud, Gianyar, Bali 80571</span><a href="tel:+62361978488">+62 361 978488</a><a href={`mailto:${MAIL}`}>{MAIL}</a><button className="link" onClick={() => { map.current.showModal(); window.__lenis?.stop(); }}>Map and house rules</button></address></div>
    <form ref={form} onSubmit={wa} noValidate><label className="w">Name<input name="name" autoComplete="name" required /></label><label>Arrival<input type="date" name="in" required /></label><label>Departure<input type="date" name="out" required /></label>
      <label className="w">Guests<select name="guests" defaultValue="2 adults">{['1 adult', '2 adults', '3 adults', '2 adults, 1 child', '2 adults, 2 children', 'More than one room'].map((g) => <option key={g}>{g}</option>)}</select></label>
      <label className="w">Message (optional)<textarea name="msg" rows="3" /></label>
      <p className="err w" role="alert">{err}</p><button className="btn" type="submit">Send on WhatsApp</button><button className="btn ghost" type="button" onClick={mail}>Send by email</button></form>
  </div></section>
    <footer><a href="#home" className="fl" onClick={link('home')}><img src="/img/hibiscus.webp" width="40" height="40" alt="" />Sakti Garden Resort &amp; Spa</a><nav aria-label="Footer">{NAV.map(([id, t]) => <a key={id} href={`#${id}`} onClick={link(id)}>{t}</a>)}</nav><small>© 2026 Sakti Garden</small></footer>
    <dialog ref={map} data-lenis-prevent aria-label="Map and house rules" onClose={() => window.__lenis?.start()} onClick={(e) => e.target === map.current && map.current.close()}><div><h3>Find us in Ubud</h3><iframe title="Map of Sakti Garden Resort & Spa" loading="lazy" src="https://www.google.com/maps?q=Sakti%20Garden%20Resort%20%26%20Spa%20Ubud&output=embed" /><p>Five minutes from central Ubud. Airport transfer is available at extra cost. Pets and durian fruit are not allowed in the resort.</p><button className="btn" onClick={() => map.current.close()}>Close</button></div></dialog></>);
}
