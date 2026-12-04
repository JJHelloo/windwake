import * as THREE from 'three';
import { PALETTE } from '../core/palette';
import type { OceanWaveSampler } from './oceanSampler';

interface BuoyItem {
  mesh: THREE.Mesh;
  x: number;
  z: number;
}

/**
 * Spawns buoyant slalom buoys around the starting arena (for instant speed & wave-scale feedback)
 * plus 3 dramatic distant sea-stack silhouettes teasing Milestone 2's islands on the horizon.
 */
export class SeaLandmarks {
  public readonly group = new THREE.Group();
  private readonly buoys: BuoyItem[] = [];
  private readonly tmpUp = new THREE.Vector3(0, 1, 0);
  private readonly tmpTargetUp = new THREE.Vector3();
  private readonly tmpQuat = new THREE.Quaternion();

  constructor(toonMaterial: THREE.Material) {
    const buoyGeom = buildBuoyGeometry();

    // 14 buoyant slalom beacons in two concentric rings
    const count = 14;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = i % 2 === 0 ? 78 : 135;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const mesh = new THREE.Mesh(buoyGeom, toonMaterial);
      mesh.position.set(x, 0, z);
      this.group.add(mesh);
      this.buoys.push({ mesh, x, z });
    }

    // 3 distant horizon sea-stacks / volcanic spires framing the open sea
    const spireConfigs = [
      { x: 240, z: -260, radius: 42, height: 68, seed: 1.1 },
      { x: -290, z: -180, radius: 36, height: 54, seed: 2.7 },
      { x: 95, z: 310, radius: 48, height: 60, seed: 4.3 },
    ];

    for (const s of spireConfigs) {
      const spireGeom = buildSeaSpireGeometry(s.radius, s.height, s.seed);
      const spireMesh = new THREE.Mesh(spireGeom, toonMaterial);
      spireMesh.position.set(s.x, -4, s.z);
      this.group.add(spireMesh);
    }
  }

  update(sampler: OceanWaveSampler, dt: number): void {
    for (let i = 0; i < this.buoys.length; i++) {
      const b = this.buoys[i];
      const s = sampler.sample(b.x, b.z);
      b.mesh.position.set(b.x, s.height + 0.15, b.z);

      this.tmpTargetUp.copy(this.tmpUp).lerp(s.normal, 0.65).normalize();
      this.tmpQuat.setFromUnitVectors(this.tmpUp, this.tmpTargetUp);
      b.mesh.quaternion.slerp(this.tmpQuat, Math.min(1, dt * 6));
    }
  }
}

function buildBuoyGeometry(): THREE.BufferGeometry {
  const base = new THREE.CylinderGeometry(0.42, 1.05, 4.4, 8, 5, false).toNonIndexed();
  const pos = base.getAttribute('position');
  const colors = new Float32Array(pos.count * 3);

  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const t = (y + 2.2) / 4.4;
    pos.setY(i, y + 1.1);
    const col = t > 0.72 ? PALETTE.surgeGold : t > 0.36 ? PALETTE.sailCrimson : PALETTE.sailCream;
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }

  base.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  base.computeVertexNormals();
  return base;
}

function buildSeaSpireGeometry(radius: number, height: number, seed: number): THREE.BufferGeometry {
  const geom = new THREE.ConeGeometry(radius, height, 11, 5, false).toNonIndexed();
  const pos = geom.getAttribute('position');
  const colors = new Float32Array(pos.count * 3);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = (y + height * 0.5) / height; // 0..1
    const angle = Math.atan2(z, x);
    const jag = 1 + 0.22 * Math.sin(angle * 3 + seed) + 0.12 * Math.cos(angle * 5 - seed * 2);
    pos.setXYZ(i, x * jag, y + height * 0.45, z * jag);

    const col = t > 0.62 ? PALETTE.grassBright : t > 0.14 ? PALETTE.rockSlate : PALETTE.hullTrim;
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }

  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geom.computeVertexNormals();
  return geom;
}
