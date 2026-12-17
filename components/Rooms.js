'use client';
import { useState } from 'react';
import Img from './Img';
import { useStack } from './useStack';
import { SPOTS } from '@/lib/data';
import { add, go } from '@/lib/picks';
import { onTouch } from '@/lib/touch';

// The resort's own floor plan, turned on its side. Plan units: x, y, width, depth, height.
const BOX = { day: [[19, 360, 154, 53, 24]], bed: [[225, 249, 153, 164, 30]], desk: [[447, 153, 61, 260, 40], [508, 153, 74, 67, 40]], tub: [[512, 232, 59, 170, 28]], wardrobe: [[508, 0, 123, 37, 62], [631, 0, 105, 45, 62]], terrace: [[25, 112, 24, 24, 18], [73, 112, 24, 24, 18], [52, 98, 14, 14, 14]] };
const REST = [[181, 372, 40, 36, 22], [381, 370, 40, 36, 22], [647, 362, 73, 39, 34], [680, 161, 40, 64, 22], [411, 309, 33, 30, 18]];
const WALL = [[19, 411, 717, 4, 10], [19, 138, 4, 275, 24], [0, 18, 4, 122, 8], [0, 138, 121, 4, 8], [0, 18, 121, 4, 8], [119, 38, 59, 4], [415, 38, 94, 4], [508, 218, 4, 195], [582, 151, 4, 69], [663, 151, 73, 4], [732, 0, 4, 413]];
const u = (n) => `calc(${n}*var(--u))`;
const Box = ({ b: [x, y, w, d, h = 46], c = '', ...p }) => (<div className={`box ${c}`} style={{ left: u(x), top: u(y), width: u(w), height: u(d), '--h': u(h) }} {...p}><i className="t" /><i className="f" /><i className="r" /><i className="l" /></div>);

export default function Rooms() {
  const [room, setRoom] = useState(0), [floor, setFloor] = useState('d'), [spot, setSpot] = useState('terrace');
  const suite = room === 1, shown = suite ? 'suite' : SPOTS.find((s) => s[0] === spot)[2][floor];
  const [seen, live, ready] = useStack(shown);
  const name = (s) => (s[0] === 'terrace' && floor === 'u' ? 'Balcony' : s[1]);
  return (<section id="rooms" className="rooms"><div className="rooms-in">
    <div className="rooms-photo" data-eave><div className="par">{seen.map((n) => <Img key={n} n={n} onLoad={() => ready(n)} className={n === live ? 'on' : ''} alt={n === live ? (suite ? 'Terrace Suite bedroom' : `Deluxe Garden room: ${spot}`) : ''} sizes="(min-width:900px) 54vw, 100vw" />)}</div></div>
    <div className="copy"><h2 data-chars>Walk through your room</h2>
      <div className="tabs" role="group" aria-label="Room type">{['Deluxe Garden', 'Terrace Suite'].map((t, i) => <button key={t} aria-pressed={room === i} onClick={() => setRoom(i)} {...onTouch(() => setRoom(i))}>{t}</button>)}</div>
      <div className="swap"><p aria-hidden={suite} className={suite ? '' : 'on'}>Modern Balinese design with local craft and materials. Take the ground floor for a private terrace in the garden, or upstairs for a balcony.</p>
        <p aria-hidden={!suite} className={suite ? 'on' : ''}>A larger room that blends Balinese design with modern comforts, with privacy and a terrace view.</p></div>
      <p className="facts"><span>{suite ? '55 sqm' : '44 sqm'}</span><span>Double or twin</span><span>3 adults, or 2 adults and 2 children, with 1 extra bed</span></p>
      <div className={`walk ${suite ? 'off' : ''}`} inert={suite}>
        <div className="scene" aria-hidden="true"><div className="plan">
          <i className="floor" style={{ left: u(19), top: u(38), width: u(489), height: u(375) }} /><i className="floor" style={{ left: u(508), top: 0, width: u(228), height: u(413) }} /><i className="floor out" style={{ left: 0, top: u(20), width: u(121), height: u(121) }} />
          <div className="rise">{WALL.map((b, i) => <Box key={i} b={b} c="wall" />)}{REST.map((b, i) => <Box key={i} b={b} c="rest" />)}
            {SPOTS.flatMap((s) => BOX[s[0]].map((b, i) => <Box key={s[0] + i} b={b} c={`hot ${spot === s[0] ? 'on' : ''}`} onClick={() => setSpot(s[0])} {...onTouch(() => setSpot(s[0]))} />))}</div></div></div>
        <div className="chips">{SPOTS.map((s) => <button key={s[0]} aria-pressed={spot === s[0]} onClick={() => setSpot(s[0])} {...onTouch(() => setSpot(s[0]))}>{name(s)}</button>)}</div>
      </div>
      <div className="row"><button className="btn" onClick={() => { add(suite ? 'Terrace Suite' : `Deluxe Garden, ${floor === 'd' ? 'downstairs' : 'upstairs'}`); go('contact'); }}>Ask about this room</button>
        <button className="link" style={suite ? { visibility: 'hidden' } : undefined} onClick={() => setFloor(floor === 'd' ? 'u' : 'd')}>{floor === 'd' ? 'Go upstairs' : 'Go downstairs'}</button></div>
    </div></div></section>);
}
