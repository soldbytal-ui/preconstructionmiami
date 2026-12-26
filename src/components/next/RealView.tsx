'use client';
/** "Stand on a floor in the real city". Google's map starts only when someone asks for it, because each start is billed and takes a few seconds. */
import { useState } from 'react';
import CityMap from '@/components/world/CityMap';
import TowerModelViewer from '@/components/projects/TowerModelViewer';
export default function RealView({ slug, name, lat, lng, heightM, pic, credit, done, text }: { slug: string; name: string; lat: number; lng: number; heightM: number; pic: string | null; credit: string; done: boolean; text: string }) {
  const [on, setOn] = useState(false);
  return (
    <section className={`view${on ? ' on' : ''}${pic ? '' : ' plain'}`} id="model">
      {on ? <CityMap now embed tower={{ slug, name, lat, lng, heightM }} otherLabel="Model" fallback={<div className="p-4 pt-16"><TowerModelViewer slug={slug} name={name} /></div>} /> : <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {pic && <img src={pic} alt={`${name}, developer’s rendering`} loading="lazy" />}
        <div><h2>{done ? `See ${name} in the real city.` : 'Now stand on your floor.'}</h2><p>{text}</p><div className="row"><button type="button" className="btn mint" onClick={() => setOn(true)}>{done ? 'Open the real city in 3D' : 'Look out from the real city'}</button></div></div>
        {pic && <small>{credit}</small>}
      </>}
    </section>
  );
}
