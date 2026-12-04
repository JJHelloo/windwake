import * as THREE from 'three';
import { PALETTE } from '../core/palette';

/**
 * High-craft procedural low-poly mesh helpers (lathed silhouettes, tapered organic forms,
 * curved necks, arched palm fronds, charming cottages, and cel-ready vertex colors).
 * Replaces crude BoxGeometry stacks with expressive Wind-Waker-inspired silhouettes.
 */

export function colorizeGeometry(geom: THREE.BufferGeometry, color: THREE.Color): THREE.BufferGeometry {
  const nonIdx = geom.index ? geom.toNonIndexed() : geom;
  const count = nonIdx.getAttribute('position').count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }
  nonIdx.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  nonIdx.computeVertexNormals();
  return nonIdx;
}

export function mergeColoredGeometries(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  let totalVerts = 0;
  const normalized = parts.map((g) => {
    const ng = g.index ? g.toNonIndexed() : g;
    totalVerts += ng.getAttribute('position').count;
    return ng;
  });

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const colors = new Float32Array(totalVerts * 3);

  let offset = 0;
  for (const g of normalized) {
    const pos = g.getAttribute('position');
    const norm = g.getAttribute('normal');
    const col = g.getAttribute('color');
    const count = pos.count;

    positions.set(pos.array as Float32Array, offset * 3);
    if (norm) normals.set(norm.array as Float32Array, offset * 3);
    if (col) colors.set(col.array as Float32Array, offset * 3);
    offset += count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  merged.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  merged.computeBoundingSphere();
  return merged;
}

export function createSculptedPalmTree(toonMaterial: THREE.Material, scale = 1): THREE.Group {
  const tree = new THREE.Group();
  const parts: THREE.BufferGeometry[] = [];

  // Curved 5-segment tapered palm trunk
  let curX = 0;
  let curY = 0;
  let tilt = 0.06;
  for (let s = 0; s < 5; s++) {
    const segH = 1.35;
    const rBot = 0.34 - s * 0.042;
    const rTop = 0.30 - s * 0.042;
    const seg = new THREE.CylinderGeometry(rTop, rBot, segH, 7, 1);
    seg.translate(0, segH * 0.5, 0);
    seg.rotateZ(-tilt);
    seg.translate(curX, curY, 0);
    parts.push(colorizeGeometry(seg, s % 2 === 0 ? PALETTE.hullCedar : new THREE.Color('#9A4E22')));

    curX += Math.sin(tilt) * segH * 0.96;
    curY += Math.cos(tilt) * segH * 0.96;
    tilt += 0.065;
  }

  // Coconuts tucked under the crown
  for (let c = 0; c < 3; c++) {
    const a = (c / 3) * Math.PI * 2;
    const nut = new THREE.IcosahedronGeometry(0.24, 0);
    nut.translate(curX + Math.cos(a) * 0.32, curY - 0.15, Math.sin(a) * 0.32);
    parts.push(colorizeGeometry(nut, PALETTE.hullKeel));
  }

  // 7 lush arched multi-segment palm fronds
  for (let f = 0; f < 7; f++) {
    const yaw = (f / 7) * Math.PI * 2 + 0.3;
    const frondCol = f % 2 === 0 ? PALETTE.grassBright : PALETTE.grassLush;
    for (let k = 0; k < 3; k++) {
      const len = 1.15 - k * 0.12;
      const w = 0.58 - k * 0.14;
      const leaf = new THREE.ConeGeometry(w, len, 4);
      leaf.scale(1, 1, 0.22);
      leaf.rotateZ(-Math.PI * 0.5);
      leaf.rotateX(0.18);
      const droop = -0.15 + k * 0.36;
      leaf.rotateZ(-droop);
      const dist = 0.45 + k * 0.95;
      const dropY = 0.15 - k * k * 0.28;
      leaf.translate(dist, dropY, 0);
      leaf.rotateY(yaw);
      leaf.translate(curX, curY + 0.1, 0);
      parts.push(colorizeGeometry(leaf, frondCol));
    }
  }

  const mesh = new THREE.Mesh(mergeColoredGeometries(parts), toonMaterial);
  mesh.scale.setScalar(scale);
  tree.add(mesh);
  return tree;
}

export function createOutsetCottage(toonMaterial: THREE.Material, roofColor: THREE.Color): THREE.Group {
  const g = new THREE.Group();
  const parts: THREE.BufferGeometry[] = [];

  // Stone foundation
  const base = new THREE.CylinderGeometry(3.4, 3.7, 0.9, 8);
  base.translate(0, 0.45, 0);
  parts.push(colorizeGeometry(base, PALETTE.ruinStone));

  // Warm cream plaster walls
  const wall = new THREE.CylinderGeometry(3.15, 3.3, 3.2, 8);
  wall.translate(0, 2.4, 0);
  parts.push(colorizeGeometry(wall, PALETTE.sailCream));

  // Stylized overhanging pitched cone roof
  const roof = new THREE.ConeGeometry(4.35, 2.8, 8);
  roof.translate(0, 5.2, 0);
  parts.push(colorizeGeometry(roof, roofColor));

  // Chimney
  const chim = new THREE.BoxGeometry(0.7, 1.8, 0.7);
  chim.translate(1.4, 5.4, -0.8);
  parts.push(colorizeGeometry(chim, PALETTE.ruinStone));

  // Cozy arched timber door
  const door = new THREE.BoxGeometry(1.15, 2.0, 0.35);
  door.translate(0, 1.8, 3.15);
  parts.push(colorizeGeometry(door, PALETTE.hullCedar));

  // Warm glowing shuttered windows
  const winL = new THREE.BoxGeometry(0.85, 0.85, 0.3);
  winL.translate(-1.8, 2.5, 2.45);
  winL.rotateY(-0.5);
  parts.push(colorizeGeometry(winL, PALETTE.surgeGold));

  const winR = new THREE.BoxGeometry(0.85, 0.85, 0.3);
  winR.translate(1.8, 2.5, 2.45);
  winR.rotateY(0.5);
  parts.push(colorizeGeometry(winR, PALETTE.surgeGold));

  g.add(new THREE.Mesh(mergeColoredGeometries(parts), toonMaterial));
  return g;
}

export function createNpcMesh(toonMaterial: THREE.Material, robeColor: THREE.Color, hatColor: THREE.Color): THREE.Group {
  const g = new THREE.Group();
  const parts: THREE.BufferGeometry[] = [];

  // Flared robe
  const robe = new THREE.ConeGeometry(0.52, 1.15, 8);
  robe.translate(0, 0.58, 0);
  parts.push(colorizeGeometry(robe, robeColor));

  // Rounded stylized head
  const head = new THREE.IcosahedronGeometry(0.32, 1);
  head.translate(0, 1.38, 0);
  parts.push(colorizeGeometry(head, PALETTE.heroSkin));

  // Friendly white elder beard / collar
  const beard = new THREE.ConeGeometry(0.24, 0.42, 6);
  beard.rotateX(Math.PI);
  beard.translate(0, 1.14, 0.16);
  parts.push(colorizeGeometry(beard, PALETTE.sailCream));

  // Sailor/Elder hat
  const hat = new THREE.ConeGeometry(0.42, 0.48, 8);
  hat.translate(0, 1.76, -0.02);
  parts.push(colorizeGeometry(hat, hatColor));

  // Walking staff
  const staff = new THREE.CylinderGeometry(0.05, 0.06, 1.85, 6);
  staff.translate(0.52, 0.92, 0.15);
  parts.push(colorizeGeometry(staff, PALETTE.hullTrim));

  g.add(new THREE.Mesh(mergeColoredGeometries(parts), toonMaterial));

  // Floating golden talk indicator above NPC
  const marker = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.24, 0),
    new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }),
  );
  marker.position.y = 2.55;
  marker.name = 'npc-marker';
  g.add(marker);
  return g;
}

export function createWoodenPier(toonMaterial: THREE.Material, length = 14): THREE.Group {
  const g = new THREE.Group();
  const parts: THREE.BufferGeometry[] = [];

  // Planks
  const plankCount = Math.floor(length / 0.9);
  for (let i = 0; i < plankCount; i++) {
    const p = new THREE.BoxGeometry(3.4, 0.18, 0.76);
    p.translate(0, 0.95, -i * 0.9);
    parts.push(colorizeGeometry(p, i % 2 === 0 ? PALETTE.hullTrim : PALETTE.hullCedar));
  }

  // Pilings
  for (let z = 0; z < length; z += 3.6) {
    for (const sx of [-1.5, 1.5]) {
      const post = new THREE.CylinderGeometry(0.2, 0.24, 3.4, 7);
      post.translate(sx, -0.1, -z);
      parts.push(colorizeGeometry(post, PALETTE.hullKeel));
    }
  }

  // Pier lantern post at tip
  const lp = new THREE.CylinderGeometry(0.11, 0.13, 2.8, 6);
  lp.translate(1.45, 2.3, -(length - 1));
  parts.push(colorizeGeometry(lp, PALETTE.hullKeel));

  g.add(new THREE.Mesh(mergeColoredGeometries(parts), toonMaterial));

  const lantern = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.32, 0),
    new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }),
  );
  lantern.position.set(1.45, 3.7, -(length - 1));
  g.add(lantern);

  return g;
}
