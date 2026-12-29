'use client';

/**
 * A turnable 3D model of the project's tower, the same one the 3D map draws.
 * The shape is an illustration read from the project's rendering (see world/archLayer.ts), and the caption says so.
 * Nothing is downloaded or built until the box scrolls into view.
 */
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function TowerModelViewer({ slug, name, bare = false, mark }: { slug: string; name: string; /** Only the model, filling its parent, over its still picture */ bare?: boolean; /** A line at this share of the height, with a label */ mark?: { at: number; label: string } }) {
  const box = useRef<HTMLDivElement>(null), line = useRef<HTMLDivElement>(null), at = useRef(0);
  at.current = mark?.at || 0;
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'none'>('idle');

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let stop = () => {};
    let cancelled = false;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      setState('loading');
      (async () => {
        try {
          const json = await fetch('/tower-models.json').then((r) => (r.ok ? r.json() : null));
          const profile = json?.projects?.find((p: any) => p.slug === slug);
          if (!profile) { if (!cancelled) setState('none'); return; }
          const [THREE, { OrbitControls }, { buildTower }, heroes, { towerFinish }, { realize }] = await Promise.all([
            import('three'),
            import('three/examples/jsm/controls/OrbitControls.js'),
            import('@/components/world/arch/builder'),
            import('@/components/world/arch/heroIndex').then(async ({ loadHero, HERO_REFLECT }) => ({ make: await loadHero(slug), HERO_REFLECT })),   // only this tower's code
            import('@/components/world/arch/towerFinish'),
            import('@/components/world/arch/realism'),
          ]);
          if (cancelled) return;
          const hero = heroes.make ? heroes.make() : null;      // a hand-built model, where one exists
          const built = hero ? null : buildTower(profile, { detail: 2 });
          const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;   // nothing moves but the camera, so shadows are drawn once
          const scene = new THREE.Scene();
          const model = new THREE.Group();
          model.rotation.x = -Math.PI / 2;            // the builder's z is up; this scene's y is up
          const finish = towerFinish(), mats = finish.materials;   // same finish as on the 3D map
          if (hero) {
            model.rotation.x = 0; realize(hero); model.add(hero);
            if (heroes.HERO_REFLECT.has(slug)) hero.traverse((o: any) => { if (o.isMesh) o.material.envMap = finish.env; });
          }
          for (const [kind, g] of Object.entries(built ? built.groups : {}) as [string, any][]) {
            const geo = new THREE.BufferGeometry();
            geo.setAttribute('position', new THREE.BufferAttribute(g.positions, 3));
            geo.setAttribute('normal', new THREE.BufferAttribute(g.normals, 3));
            const c = g.colors;
            for (let i = 0; i < c.length; i++) c[i] = c[i] <= 0.04045 ? c[i] / 12.92 : Math.pow((c[i] + 0.055) / 1.055, 2.4);
            geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
            finish.prepare(kind, geo, built!.storey, 2);
            model.add(new THREE.Mesh(geo, mats[kind] || mats.stone));
          }
          scene.add(model);
          const hb = hero ? new THREE.Box3().setFromObject(hero) : null;
          const h = hb ? hb.max.y : built!.bounds.max[2];
          const w = hb ? Math.max(hb.max.x - hb.min.x, hb.max.z - hb.min.z) : Math.max(built!.bounds.max[0] - built!.bounds.min[0], built!.bounds.max[1] - built!.bounds.min[1]);
          const ground = new THREE.Mesh(new THREE.CircleGeometry(Math.max(w, h * 0.35) * 0.9, 64), new THREE.MeshStandardMaterial({ color: 0xe3ddd0, roughness: 1 }));
          ground.rotation.x = -Math.PI / 2; ground.position.y = -0.05; scene.add(ground);
          scene.add(new THREE.HemisphereLight(0xd8ecff, 0xa89c86, 1.55));
          const sun = new THREE.DirectionalLight(0xffedd3, 3.1), reach = Math.hypot(h, w) * 0.62 + 6; sun.position.set(-0.52, 0.76, 0.6).normalize().multiplyScalar(reach * 2).add(new THREE.Vector3(0, h * 0.45, 0)); sun.target.position.set(0, h * 0.45, 0); scene.add(sun, sun.target);
          sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: reach * 4 }); sun.shadow.normalBias = Math.max(0.06, reach / 900); sun.shadow.bias = -0.0005; sun.shadow.radius = 2;
          ground.receiveShadow = true; model.traverse((o: any) => { if (o.isMesh) { o.castShadow = !o.material.transparent; o.receiveShadow = true; o.material.shadowSide = THREE.DoubleSide; } });
          const fill = new THREE.DirectionalLight(0xa9d4ef, 0.5); fill.position.set(h, h * 0.4, -h * 0.6); scene.add(fill);

          const camera = new THREE.PerspectiveCamera(32, 1, 1, 20000);
          const size = Math.max(h, w * 1.2);
          // Far enough back that the whole height fits with room above the roof
          const back = size * 1.72;
          if (hero) camera.position.set(back * 0.45, h * 0.3, back * 1.35);   // hand-built models face +z: start in front, a little below mid-height
          else camera.position.set(back, h * 0.7, back);
          const controls = new OrbitControls(camera, renderer.domElement);
          controls.target.set(0, h * 0.47, 0);
          controls.enablePan = false; controls.enableDamping = true;
          controls.minDistance = size * 0.7; controls.maxDistance = size * 4;
          controls.maxPolarAngle = Math.PI / 2 - 0.03;
          controls.autoRotate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          controls.autoRotateSpeed = 0.9;
          controls.addEventListener('start', () => { controls.autoRotate = false; });

          const fit = () => { const r = el.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / Math.max(1, r.height); camera.updateProjectionMatrix(); };
          renderer.domElement.style.cssText = 'width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab';
          renderer.domElement.setAttribute('aria-label', `3D model of ${name}. Drag to turn it.`);
          renderer.domElement.setAttribute('role', 'img');
          el.appendChild(renderer.domElement);
          fit();
          const ro = new ResizeObserver(fit); ro.observe(el);
          let raf = 0, visible = true;
          const vis = new IntersectionObserver((es) => { visible = es.some((e) => e.isIntersecting); });   // no drawing while off screen
          vis.observe(el);
          let shownAt = at.current; const spot = new THREE.Vector3();
          const tick = () => {
            raf = requestAnimationFrame(tick); if (!visible) return; controls.update(); renderer.render(scene, camera);
            if (line.current) { shownAt += (at.current - shownAt) * 0.18; spot.set(0, h * shownAt, 0).project(camera); line.current.style.top = `${(1 - spot.y) * 50}%`; line.current.style.left = `${(1 + spot.x) * 50}%`; line.current.style.opacity = '1'; }
          };
          tick();
          setState('ready');
          stop = () => {
            cancelAnimationFrame(raf); ro.disconnect(); vis.disconnect(); controls.dispose();
            scene.traverse((o: any) => o.geometry?.dispose());
            finish.dispose();
            renderer.dispose(); renderer.domElement.remove();
          };
        } catch (e) {
          console.warn('tower model viewer', e);
          if (!cancelled) setState('none');
        }
      })();
    }, { rootMargin: '200px' });
    io.observe(el);
    return () => { cancelled = true; io.disconnect(); stop(); };
  }, [slug, name]);

  if (bare) return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {state !== 'ready' && <img className="poster" src={`/skyline/${slug}.webp`} alt={`${name}, 3D illustration`} />}
      <div ref={box} className="absolute inset-0" />
      {mark && <div className="fline" ref={line} aria-hidden="true"><b>{mark.label}</b></div>}
    </>
  );
  if (state === 'none') return null;
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-semibold text-text-primary mb-2">{name} in 3D</h2>
      <p className="text-sm text-text-muted mb-4 max-w-2xl">Drag to turn the model.</p>
      <div ref={box} className="relative h-[380px] sm:h-[460px] rounded-2xl overflow-hidden border border-border bg-gradient-to-b from-[#dfeaf1] to-[#f3f1ea]">
        {state !== 'ready' && <div className="absolute inset-0 flex items-center justify-center text-sm text-text-muted">{state === 'loading' ? 'Building the model…' : ''}</div>}
      </div>
      <p className="mt-3 text-sm text-text-muted max-w-3xl leading-relaxed">
        <strong className="font-medium text-text-primary">This model is our own illustration, not the developer&rsquo;s.</strong>{' '}
        We build it by computer to resemble the published design as closely as we can, but it is not accurate and should not be relied on for size, shape, layout, views or finishes. Use the developer&rsquo;s plans and documents for those.
      </p>
      <Link href={`/miami-3d?project=${slug}`} className="inline-block mt-3 text-sm font-medium text-accent-green hover:underline">See it among its neighbours on the 3D map</Link>
    </div>
  );
}
