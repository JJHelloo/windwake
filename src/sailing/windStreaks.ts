import * as THREE from 'three';
import { PALETTE } from '../core/palette';
import type { WindSystem } from './windSystem';

interface StreakItem {
  mesh: THREE.Mesh;
  pos: THREE.Vector3;
  age: number;
  lifetime: number;
  speedMul: number;
  curlPhase: number;
}

/**
 * Stylized airborne translucent wind ribbons sweeping around the boat in the live wind direction.
 */
export class WindStreakField {
  public readonly group = new THREE.Group();
  private readonly streaks: StreakItem[] = [];
  private readonly side = new THREE.Vector3();

  constructor(count = 20) {
    const geom = buildRibbonGeometry();
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: PALETTE.oceanFoam,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geom, mat);
      this.group.add(mesh);

      const item: StreakItem = {
        mesh,
        pos: new THREE.Vector3(),
        age: Math.random() * 2.2,
        lifetime: 1.5 + Math.random() * 1.1,
        speedMul: 0.85 + Math.random() * 0.5,
        curlPhase: i * 1.13,
      };
      this.streaks.push(item);
      this.respawn(item, new THREE.Vector3(), new THREE.Vector3(1, 0, 0), true);
    }
  }

  update(wind: WindSystem, center: THREE.Vector3, dt: number, isSurging: boolean): void {
    const dir = wind.direction;
    this.side.set(-dir.z, 0, dir.x);
    const speed = wind.speed * (isSurging ? 2.4 : 1.65);
    const yaw = Math.atan2(dir.x, dir.z);

    for (let i = 0; i < this.streaks.length; i++) {
      const s = this.streaks[i];
      s.age += dt;
      if (s.age >= s.lifetime) {
        this.respawn(s, center, dir, false);
      }

      const t = s.age / s.lifetime;
      const curl = Math.sin(s.age * 4.2 + s.curlPhase) * 1.6;
      const bob = Math.cos(s.age * 3.0 + s.curlPhase) * 0.45;

      s.pos.x += (dir.x * speed * s.speedMul + this.side.x * curl) * dt;
      s.pos.y += bob * dt;
      s.pos.z += (dir.z * speed * s.speedMul + this.side.z * curl) * dt;

      s.mesh.position.copy(s.pos);
      s.mesh.rotation.set(0, yaw, Math.sin(s.age * 3 + s.curlPhase) * 0.25);

      const fade = Math.sin(t * Math.PI);
      const mat = s.mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = fade * (isSurging ? 0.78 : 0.62);
      mat.color.copy(isSurging ? PALETTE.surgeGold : PALETTE.oceanFoam);
      s.mesh.scale.set(1.25, 1, isSurging ? 1.65 : 1.15);
    }
  }

  private respawn(s: StreakItem, center: THREE.Vector3, dir: THREE.Vector3, randomAge: boolean): void {
    const sideX = -dir.z;
    const sideZ = dir.x;
    const upwind = -34 + Math.random() * 44;
    const lateral = (Math.random() - 0.5) * 64;
    const y = 1.6 + Math.random() * 9.5;

    s.pos.set(
      center.x + dir.x * upwind + sideX * lateral,
      y,
      center.z + dir.z * upwind + sideZ * lateral,
    );
    s.age = randomAge ? Math.random() * s.lifetime : 0;
    s.lifetime = 1.4 + Math.random() * 1.2;
  }
}

function buildRibbonGeometry(): THREE.BufferGeometry {
  const segs = 12;
  const len = 6.2;
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const z = (t - 0.5) * len;
    const halfW = Math.sin(t * Math.PI) * 0.19;
    const curveY = Math.sin(t * Math.PI * 2) * 0.24;
    positions.push(-halfW, curveY, z, halfW, curveY, z);
  }

  for (let i = 0; i < segs; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, c, b, b, c, d);
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(indices);
  return g;
}
