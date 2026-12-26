'use client';
/** Pick a floor: the tower turns beside it with a line at that height, and the plan shows which new towers would rise above it. */
import { useState } from 'react';
import AroundPlan from '@/components/projects/AroundPlan';
import TowerModelViewer from '@/components/projects/TowerModelViewer';
import { eyeHeight, type AroundTower } from '@/lib/around';

export default function FloorStory({ slug, name, floors, heightM, towers, lead, done, title = 'Pick a floor.' }: { title?: string; slug: string; name: string; floors: number; heightM: number; towers: AroundTower[]; lead: string; done: boolean }) {
  const [floor, setFloor] = useState(Math.max(1, Math.round(floors * 0.6)));
  const eye = eyeHeight(heightM, floors, floor), ft = Math.max(10, Math.round((eye * 3.28084) / 10) * 10).toLocaleString('en-US');
  return (
    <section className="pick" id="around">
      <div className="turn live"><TowerModelViewer bare slug={slug} name={name} mark={{ at: Math.min(0.97, eye / Math.max(heightM, 1)), label: `Floor ${floor}` }} /><small>Drag to turn. Our 3D illustration, not the developer’s; not accurate and should not be relied on.</small></div>
      <div className="side">
        <h2>{title}</h2><p className="lead">{lead}</p>
        <label className="flo"><span>Floor</span><b>{floor}</b><input type="range" min={1} max={floors} value={floor} onChange={(e) => setFloor(+e.target.value)} /></label>
        <p className="specs">{done ? 'Your eyes are' : 'Your eyes would be'} about {ft} ft above the ground, worked out from the tower’s height and number of floors.</p>
        {towers.length > 0 && <div className="g aroundbox"><h3>What is being built around {name}</h3><AroundPlan name={name} floors={floors} heightM={heightM} towers={towers} at={floor} />
          <p><small>Counts the unfinished condo projects and other large towers we track, not every permit. Distances are in a straight line and many heights are estimated from the number of floors. Existing buildings are not counted. Plans change, so ask the developer or the city before relying on a view.</small></p></div>}
      </div>
    </section>
  );
}
