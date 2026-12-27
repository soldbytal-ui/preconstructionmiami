'use client';
/**
 * A real piece of the city in 3D: a building or an area among its real neighbors, from free OpenStreetMap shapes
 * (OpenFreeMap tiles, no key and no cost). `children` is the colored cover beside it. A building also gets two
 * chapters, the sun and the view from each floor. The drawing code is in public/place and loads only near the screen.
 */
import { useEffect, useRef } from 'react';

export type Shape = {
  lat: number; lon: number;
  /** House number, to pick the right outline */ n?: string;
  floors?: number;
  /** Not standing yet: draw a plain block of this height */ build?: 1; m?: number; done?: 1;
  /** Area outlines as [lon, lat, lon, lat, …] */ ring?: number[][];
};

export default function PlaceStage({ shape, label, className = '', style, children }: { shape: Shape; label: string; className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    const stage = box.current!;
    let model: { end(): void } | null | undefined, gone = false;
    if ((navigator as any).connection?.saveData) { stage.classList.add('bp-off'); return; }
    const io = new IntersectionObserver((l) => {
      if (!l.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const file = '/place/place.js';
      import(/* webpackIgnore: true */ file).then((m) => m.start(stage)).then((m) => { if (gone) m?.end(); else model = m; })
        .catch((e) => { stage.classList.add('bp-off'); console.info('The model did not load', e); });
    }, { rootMargin: '700px' });
    io.observe(stage);
    return () => { gone = true; io.disconnect(); model?.end(); };
  }, []);
  return (
    <section ref={box} className={`bp-stage ${className}`} style={style} data-shape={JSON.stringify(shape)}>
      {children}
      <div className="bp-model">
        <canvas role="img" aria-label={label} hidden />
        <button className="bp-above" type="button">See it from above</button>
        <p className="bp-turn">Drag to turn</p>
      </div>
      {!shape.ring && (
        <>
          <div className="bp-chap" id="sun">
            <h2>When the sun comes in</h2><p>Move the sun across the sky and watch the shadows of the real buildings around it.</p>
            <div className="bp-seg" role="group" aria-label="Time of year"><button type="button" data-day="0">Winter</button><button type="button" data-day="1">Spring and fall</button><button type="button" data-day="2">Summer</button></div>
            <p className="bp-now"><output id="bp-clock" /><button className="bp-btn bp-line" id="bp-play" type="button">Play the day</button></p>
            <input id="bp-time" type="range" step="5" aria-label="Time of day" /><p className="bp-day">Sun up <b id="bp-ends" /></p>
            <p className="bp-step"><span>Floor <b className="bp-floor" /></span><button type="button" data-step="-1" aria-label="One floor down">−</button><button type="button" data-step="1" aria-label="One floor up">+</button></p>
            <div className="bp-rows" id="bp-hours" hidden><p>Direct sun, on the sides with two hours or more</p><div /></div>
          </div>
          <div className="bp-chap" id="views">
            <h2>How far you see from each floor</h2><p className="bp-now"><span>Floor <output className="bp-floor" /></span></p>
            <input id="bp-floor" type="range" min="1" step="1" aria-label="Floor" /><p className="bp-day"><b id="bp-up" /> feet above the street</p>
            <div className="bp-rows" id="bp-far" hidden><p>Open distance, on the sides with 300 feet or more</p><div /></div>
            <p className="bp-fine">An estimate from public map shapes. It leaves out trees, interior layout and anything built since. Floors are spaced evenly. Map shapes © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>, through OpenFreeMap.</p>
          </div>
        </>
      )}
      {shape.ring && <small className="bp-credit">Map shapes © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>, through OpenFreeMap</small>}
    </section>
  );
}
