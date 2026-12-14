'use client';

/**
 * A turnable 3D model of the project's tower, the same one the 3D map draws.
 * The shape is an illustration read from the project's rendering (see world/archLayer.ts), and the caption says so.
 * Nothing is downloaded or built until the box scrolls into view.
 */
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function TowerModelViewer({
  slug,
  name,
  construction = false,
}: {
  slug: string;
  name: string;
  construction?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'none'>('idle');

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let stop = () => {};
    let cancelled = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setState('loading');
        (async () => {
          try {
            const [json, records, THREE, { OrbitControls }, { assemble }, { resolveProfile }] =
              await Promise.all([
                fetch(construction ? '/construction-models.json' : '/tower-models.json').then((r) =>
                  r.ok ? r.json() : null,
                ),
                construction
                  ? {}
                  : fetch('/api/tower-detail')
                      .then((r) => (r.ok ? r.json() : {}))
                      .catch(() => ({})),
                import('three'),
                import('three/examples/jsm/controls/OrbitControls.js'),
                import('@/components/world/arch/assemble'),
                import('@/components/world/arch/profiles'),
              ]);
            if (cancelled) return;
            const p = json?.projects?.find((x: any) => x.slug === slug);
            if (!p) {
              setState('none');
              return;
            }
            const record = Object.values(records || {}).find((x: any) => x?.slug === slug) as any;
            const model = assemble(resolveProfile(p, record));
            const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            const scene = new THREE.Scene();
            const bounds = new THREE.Box3().setFromObject(model);
            const h = bounds.max.y,
              w = Math.max(bounds.max.x - bounds.min.x, bounds.max.z - bounds.min.z);
            const mid = bounds.getCenter(new THREE.Vector3());
            model.position.set(-mid.x, 0, -mid.z);
            scene.add(model);
            const ground = new THREE.Mesh(
              new THREE.CircleGeometry(Math.max(w, h * 0.35) * 0.9, 64),
              new THREE.MeshStandardMaterial({ color: 0xe3ddd0, roughness: 1 }),
            );
            ground.rotation.x = -Math.PI / 2;
            ground.position.y = -0.05;
            scene.add(ground);
            scene.add(new THREE.HemisphereLight(0xd8ecff, 0x9c9078, 1.2));
            const sun = new THREE.DirectionalLight(0xffedd3, 2.8);
            sun.position.set(h * 0.6, h * 1.1, h * 0.5);
            scene.add(sun);
            const fill = new THREE.DirectionalLight(0xa9d4ef, 0.5);
            fill.position.set(-h, h * 0.4, -h * 0.6);
            scene.add(fill);

            // At 750 metres a 320 m tower fills about 24 degrees vertically.
            const isWaldorf = slug === 'waldorf-astoria-residences-miami';
            const camera = new THREE.PerspectiveCamera(isWaldorf ? 27 : 32, 1, 0.5, 20000);
            const size = Math.max(h, w * 1.2);
            // Far enough back that the whole height fits with room above the roof
            const back = size * 1.72;
            if (slug === 'faena-residences-miami')
              camera.position.set(back * 0.45, h * 0.3, back * 1.35); // hand-built models face +z: start in front, a little below mid-height
            else if (isWaldorf) camera.position.set(640, 1.8, 390);
            else camera.position.set(back * 0.71, h * 0.72 + w * 0.36, back * 1.15);
            const controls = new OrbitControls(camera, renderer.domElement);
            controls.target.set(0, h * (isWaldorf ? 0.48 : 0.47), 0);
            controls.enablePan = false;
            controls.enableDamping = true;
            controls.minDistance = size * 0.7;
            controls.maxDistance = size * 4;
            controls.maxPolarAngle = Math.PI / 2 + 0.28;
            controls.autoRotate =
              !isWaldorf && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            controls.autoRotateSpeed = 0.9;
            controls.addEventListener('start', () => {
              controls.autoRotate = false;
            });

            let initial = true;
            const fit = () => {
              const r = el.getBoundingClientRect();
              if (!r.width || !r.height) return;
              renderer.setSize(r.width, r.height, false);
              camera.aspect = r.width / r.height;
              if (initial) {
                const need = (w * 1.44) / (2 * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect);
                const delta = camera.position.clone().sub(controls.target);
                controls.maxDistance = Math.max(controls.maxDistance, need * 1.6);
                if (need > delta.length()) camera.position.copy(controls.target).add(delta.setLength(need));
                initial = false;
              }
              camera.updateProjectionMatrix();
            };
            renderer.domElement.style.cssText =
              'width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab';
            renderer.domElement.setAttribute('aria-label', `3D model of ${name}. Drag to turn it.`);
            renderer.domElement.setAttribute('role', 'img');
            el.appendChild(renderer.domElement);
            fit();
            const ro = new ResizeObserver(fit);
            ro.observe(el);
            let raf = 0,
              visible = true;
            const vis = new IntersectionObserver((es) => {
              visible = es.some((e) => e.isIntersecting);
            }); // no drawing while off screen
            vis.observe(el);
            const tick = () => {
              raf = requestAnimationFrame(tick);
              if (!visible) return;
              controls.update();
              renderer.render(scene, camera);
            };
            tick();
            setState('ready');
            stop = () => {
              cancelAnimationFrame(raf);
              ro.disconnect();
              vis.disconnect();
              controls.dispose();
              scene.traverse((o: any) => {
                o.geometry?.dispose();
                o.material?.dispose();
                if (o.isInstancedMesh) o.dispose();
              });
              renderer.dispose();
              renderer.domElement.remove();
            };
          } catch (e) {
            console.warn('tower model viewer', e);
            if (!cancelled) setState('none');
          }
        })();
      },
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      stop();
    };
  }, [slug, name, construction]);

  if (state === 'none') return null;
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-semibold text-text-primary mb-2">{name} in 3D</h2>
      <p className="text-sm text-text-muted mb-4 max-w-2xl">Drag to turn the model.</p>
      <div
        ref={box}
        className="relative h-[380px] sm:h-[460px] rounded-2xl overflow-hidden border border-border bg-gradient-to-b from-[#dfeaf1] to-[#f3f1ea]"
      >
        {state !== 'ready' && (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-text-muted">
            {state === 'loading' ? 'Building the model…' : ''}
          </div>
        )}
      </div>
      <p className="mt-3 text-sm text-text-muted max-w-3xl leading-relaxed">
        <strong className="font-medium text-text-primary">
          This is a PreConstruction Miami illustration.
        </strong>{' '}
        Heights, massing, landscaping, and finishes may be estimated. Refer to the published plans for
        verified details.
      </p>
      <Link
        href={`/miami-3d?${construction ? 'construction' : 'project'}=${slug}`}
        className="inline-block mt-3 text-sm font-medium text-accent-green hover:underline"
      >
        See it among its neighbours on the 3D map
      </Link>
    </div>
  );
}
