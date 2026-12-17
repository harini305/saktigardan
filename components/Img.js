import I from '@/lib/images.json';
export default function Img({ n, alt = '', sizes = '100vw', eager, hold, ...p }) {
  const a = I[n], w = a.slice(0, -1), r = a[a.length - 1], m = w[w.length - 1];
  const set = w.map((x) => `/img/${n}-${x}.webp ${x}w`).join(','), src = `/img/${n}-${w[Math.min(1, w.length - 1)]}.webp`;
  // hold: no download until the component copies data-set into srcset
  return <img {...(hold ? { 'data-set': set } : { srcSet: set })} sizes={sizes} src={hold ? undefined : src} width={m} height={Math.round(m * r)} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" draggable={false} {...p} />;
}
