'use client';
// A decorative picture far down the page. The browser's own lazy loading fetches it up to 2,500 pixels early, which on the map page
// takes bandwidth from the 3D city; this waits until the reader is about to reach it.
import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';

export default function LateImg({ src, srcSet, ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null), [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '500px 0px' });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img ref={ref} {...rest} srcSet={near ? srcSet : undefined} src={near ? src : 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='} />;
}
