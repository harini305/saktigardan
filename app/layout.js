import './globals.css';
import localFont from 'next/font/local';
const head = localFont({ src: './fonts/gilda.woff2', variable: '--f-head', weight: '400', display: 'swap' });
const body = localFont({ src: './fonts/rosario.woff2', variable: '--f-body', weight: '300 700', display: 'swap' });
export const metadata = { title: 'Sakti Garden Resort & Spa | A garden resort near central Ubud', description: 'Garden rooms, a swim-up bar, Udyana Spa and Balinese classes, five minutes from central Ubud.' };
export const viewport = { themeColor: '#F0EFE8' };
export default function Layout({ children }) {
  return (<html lang="en" className={`${head.variable} ${body.variable}`}><head><script dangerouslySetInnerHTML={{ __html: "history.scrollRestoration='manual'" }} /></head><body>{children}</body></html>);
}
