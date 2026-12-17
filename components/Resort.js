'use client';
import { useState } from 'react';
import Img from './Img';
import { FACTS } from '@/lib/data';
import { go } from '@/lib/picks';

export default function Resort() {
  const [on, setOn] = useState(-1);
  return (<section id="resort" className="resort"><div className="resort-in">
    <div className="copy"><h2 data-chars>A village of red roofs and palms</h2>
      <p data-words>Sakti Garden stands on Jalan Suweta, five minutes from central Ubud, laid out to feel like a Balinese village. Two-storey houses with red tiled roofs sit among palms and ferns. Rooms and suites draw on Bali&rsquo;s artistic heritage, and the resort has its own restaurant, spa and pool. The bar is in the water, so you can order a drink without leaving the pool.</p>
      <button className="btn" onClick={() => go('rooms')}>See the rooms</button></div>
    <div className="flips">{FACTS.map((f, i) => (<div className="lift" key={f.t}>
      <button className={`flip ${on === i ? 'on' : ''}`} aria-pressed={on === i} onClick={() => setOn(on === i ? -1 : i)} aria-label={`${f.t}: ${f.back.join(', ')}`}>
        <span className="face front"><Img n={f.img} alt={f.alt} sizes="(min-width:900px) 28vw, 46vw" /><b>{f.t}</b></span>
        <span className="face back"><b>{f.t}</b>{f.back.map((x) => <i key={x}>{x}</i>)}</span></button></div>))}</div>
  </div></section>);
}
