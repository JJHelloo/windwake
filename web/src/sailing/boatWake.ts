import * as THREE from 'three';
import { PALETTE } from '../core/palette';
import type { OceanWaveSampler } from '../world/oceanSampler';

interface WakePuff {
  mesh: THREE.Mesh;
  age: number;
  lifetime: number;
  baseScale: number;
  vx: number;
  vz: number;
  isSplashRing: boolean;
}

/**
 * Stylized cel-shaded foam wake puffs + splash rings trailing behind the boat hull
 * and bursting outward on Wave Hop takeoff & landing.
 */
export class BoatWakeSystem {
  public readonly group = new THREE.Group();
  private readonly puffs: WakePuff[] = [];
  private spawnTimer = 0;

  constructor(poolSize = 72) {
    const discGeom = new THREE.CircleGeometry(1, 10);
    discGeom.rotateX(-Math.PI / 2);

    for (let i = 0; i < poolSize; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: PALETTE.oceanFoam,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(discGeom, mat);
      mesh.visible = false;
      this.group.add(mesh);
      this.puffs.push({
        mesh,
        age: 99,
        lifetime: 1,
        baseScale: 1,
        vx: 0,
        vz: 0,
        isSplashRing: false,
      });
    }
  }

  emitSplashBurst(pos: THREE.Vector3, intensity = 1): void {
    const ringCount = 8;
    for (let i = 0; i < ringCount; i++) {
      const angle = (i / ringCount) * Math.PI * 2 + Math.random() * 0.3;
      const spd = (3.5 + Math.random() * 3.0) * intensity;
      this.spawnPuff(
        pos.x + Math.cos(angle) * 1.1,
        pos.z + Math.sin(angle) * 1.1,
        Math.cos(angle) * spd,
        Math.sin(angle) * spd,
        0.95 + intensity * 0.7,
        0.75 + Math.random() * 0.3,
        true,
      );
    }
  }

  update(
    boatPos: THREE.Vector3,
    boatForward: THREE.Vector3,
    speedNorm: number,
    isSurging: boolean,
    isInWater: boolean,
    sampler: OceanWaveSampler,
    dt: number,
  ): void {
    if (isInWater && speedNorm > 0.08) {
      const interval = isSurging ? 0.042 : THREE.MathUtils.lerp(0.095, 0.052, speedNorm);
      this.spawnTimer += dt;
      if (this.spawnTimer >= interval) {
        this.spawnTimer = 0;
        const rightX = -boatForward.z;
        const rightZ = boatForward.x;
        const sternX = boatPos.x - boatForward.x * 2.25;
        const sternZ = boatPos.z - boatForward.z * 2.25;

        const spread = 1.9 + speedNorm * 2.6;
        const scale = (0.42 + speedNorm * 0.36) * (isSurging ? 1.18 : 1.0);
        // Port & starboard V-wake foam pips
        this.spawnPuff(sternX - rightX * 0.92, sternZ - rightZ * 0.92, -rightX * spread, -rightZ * spread, scale, 0.85, false);
        this.spawnPuff(sternX + rightX * 0.92, sternZ + rightZ * 0.92, rightX * spread, rightZ * spread, scale, 0.85, false);
      }
    }

    for (let i = 0; i < this.puffs.length; i++) {
      const p = this.puffs[i];
      if (!p.mesh.visible) continue;
      p.age += dt;
      if (p.age >= p.lifetime) {
        p.mesh.visible = false;
        continue;
      }

      const t = p.age / p.lifetime;
      p.mesh.position.x += p.vx * dt * (1 - t * 0.6);
      p.mesh.position.z += p.vz * dt * (1 - t * 0.6);
      const waveY = sampler.sample(p.mesh.position.x, p.mesh.position.z).height;
      p.mesh.position.y = waveY + 0.09;

      const s = p.baseScale * (p.isSplashRing ? 0.7 + t * 1.6 : 0.6 + t * 1.15);
      p.mesh.scale.set(s, 1, s);

      const mat = p.mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - t) * (1 - t) * (p.isSplashRing ? 0.72 : 0.48);
    }
  }

  private spawnPuff(x: number, z: number, vx: number, vz: number, scale: number, lifetime: number, isSplashRing: boolean): void {
    let slot = this.puffs[0];
    for (let i = 0; i < this.puffs.length; i++) {
      if (!this.puffs[i].mesh.visible) {
        slot = this.puffs[i];
        break;
      }
      if (this.puffs[i].age > slot.age) slot = this.puffs[i];
    }

    slot.mesh.visible = true;
    slot.mesh.position.set(x, 0.1, z);
    slot.age = 0;
    slot.lifetime = lifetime;
    slot.baseScale = scale;
    slot.vx = vx;
    slot.vz = vz;
    slot.isSplashRing = isSplashRing;
  }
}
