/** Shared map, listing and export finishes. All geometry colours are linear at draw time. */
export function finishes(THREE, night = false) {
  const options = {
    glass: { roughness: 0.25, metalness: 0.22 },
    slab: { roughness: 0.65, metalness: 0.06 },
    frame: { roughness: 0.38, metalness: 0.33 },
    accent: { roughness: 0.35, metalness: 0.25 },
    stone: { roughness: 0.78, metalness: 0.04 },
    lobby: { roughness: 0.34, metalness: 0.08, emissive: 0xffc078, emissiveIntensity: night ? 1.05 : 0.29 },
    ground: { roughness: 0.92, metalness: 0 },
  };
  return Object.fromEntries(
    Object.entries(options).map(([name, params]) => [
      name,
      new THREE.MeshStandardMaterial({ name, vertexColors: true, ...params }),
    ]),
  );
}

// Input positions use X east, Y north, Z up. The export uses Three's Y-up frame.
export function fromBuffers(THREE, built, angle = 0) {
  const group = new THREE.Group(),
    mats = finishes(THREE);
  for (const [kind, g] of Object.entries(built.groups)) {
    const geo = new THREE.BufferGeometry();
    const c = g.colors;
    for (let i = 0; i < c.length; i++)
      c[i] = c[i] <= 0.04045 ? c[i] / 12.92 : Math.pow((c[i] + 0.055) / 1.055, 2.4);
    for (const [name, array] of [
      ['position', g.positions],
      ['normal', g.normals],
      ['color', c],
    ])
      geo.setAttribute(name, new THREE.BufferAttribute(array, 3));
    geo.rotateZ(angle).rotateX(-Math.PI / 2);
    geo.computeBoundingSphere();
    const m = new THREE.Mesh(geo, mats[kind]);
    m.name = kind;
    m.receiveShadow = true;
    m.castShadow = true;
    group.add(m);
  }
  return group;
}
