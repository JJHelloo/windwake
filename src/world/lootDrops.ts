import * as THREE from 'three';
import type { ProceduralSeaAudio } from '../core/audio';
import { PALETTE } from '../core/palette';
import type { IslandWorld } from './islands';

export type LootKind = 'rupee_green' | 'rupee_blue' | 'rupee_gold' | 'heart';

interface LootItem {
  kind: LootKind;
  value: number;
  mesh: THREE.Group;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  age: number;
  bounces: number;
}

export interface LootPickupResult {
  kind: LootKind;
  value: number;
  worldPos: THREE.Vector3;
}

/**
 * Physical bouncing, spinning, magnetic Rupee & Recovery Heart drops inspired by The Wind Waker.
 * Drops pop into the air on enemy defeat or chest opening, bounce on island terrain,
 * and zip magnetically into the Hero when nearby.
 */
export class LootDropManager {
  public readonly group = new THREE.Group();
  private readonly items: LootItem[] = [];

  private readonly rupeeGeom: THREE.BufferGeometry;
  private readonly heartGeom: THREE.BufferGeometry;

  constructor(private readonly audio: ProceduralSeaAudio) {
    // Classic elongated hexagonal crystal Rupee silhouette
    const gem = new THREE.OctahedronGeometry(0.32, 0);
    gem.scale(0.68, 1.45, 0.42);
    this.rupeeGeom = gem;

    // Stylized plump floating Recovery Heart crystal
    const heart = new THREE.OctahedronGeometry(0.30, 1);
    heart.scale(1.05, 0.95, 0.55);
    this.heartGeom = heart;
  }

  get activeCount(): number {
    return this.items.length;
  }

  spawnEnemyLoot(origin: THREE.Vector3, isHeavy: boolean, heroMissingHearts: boolean): void {
    const burstCount = isHeavy ? 4 : 3;
    for (let i = 0; i < burstCount; i++) {
      const kind: LootKind =
        i === 0 && isHeavy ? 'rupee_gold' : i === 0 ? 'rupee_blue' : 'rupee_green';
      this.spawnOne(kind, origin, i, burstCount);
    }
    if (heroMissingHearts || Math.random() < 0.55) {
      this.spawnOne('heart', origin, burstCount, burstCount + 1);
    }
  }

  spawnChestShower(origin: THREE.Vector3): void {
    const kinds: LootKind[] = ['rupee_gold', 'rupee_blue', 'rupee_blue', 'rupee_green', 'heart'];
    kinds.forEach((k, idx) => this.spawnOne(k, origin, idx, kinds.length));
  }

  spawnPotDrop(origin: THREE.Vector3, heroMissingHearts: boolean): void {
    if (heroMissingHearts && Math.random() < 0.45) {
      this.spawnOne('heart', origin, 0, 1);
    } else {
      this.spawnOne(Math.random() < 0.25 ? 'rupee_blue' : 'rupee_green', origin, 0, 1);
    }
  }

  private spawnOne(kind: LootKind, origin: THREE.Vector3, idx: number, total: number): void {
    const holder = new THREE.Group();
    const color =
      kind === 'rupee_gold'
        ? PALETTE.surgeGold
        : kind === 'rupee_blue'
          ? PALETTE.runeCyan
          : kind === 'rupee_green'
            ? new THREE.Color('#35E86A')
            : new THREE.Color('#FF4262');

    const core = new THREE.Mesh(
      kind === 'heart' ? this.heartGeom : this.rupeeGeom,
      new THREE.MeshBasicMaterial({ color }),
    );
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.34, 0.46, 12),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.55, depthWrite: false }),
    );
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = -0.35;
    holder.add(core, halo);

    const pos = origin.clone().add(new THREE.Vector3(0, 1.15, 0));
    holder.position.copy(pos);
    this.group.add(holder);

    const angle = (idx / Math.max(1, total)) * Math.PI * 2 + Math.random() * 0.55;
    const speed = 3.2 + Math.random() * 2.4;
    const vel = new THREE.Vector3(Math.cos(angle) * speed, 6.2 + Math.random() * 2.5, Math.sin(angle) * speed);

    const value =
      kind === 'rupee_gold' ? 50 : kind === 'rupee_blue' ? 25 : kind === 'rupee_green' ? 10 : 1;

    this.items.push({ kind, value, mesh: holder, pos, vel, age: 0, bounces: 0 });
  }

  update(
    heroPos: THREE.Vector3,
    heroActive: boolean,
    world: IslandWorld,
    dt: number,
    time: number,
    onCollect: (pickup: LootPickupResult) => void,
  ): void {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];
      it.age += dt;

      // Spin & gently bob once settled
      it.mesh.rotation.y += dt * 3.4;

      // Magnetic zip toward Hero after brief pop-up grace period (0.28s)
      if (heroActive && it.age > 0.28) {
        const target = heroPos.clone().add(new THREE.Vector3(0, 1.0, 0));
        const toHero = target.sub(it.pos);
        const dist = toHero.length();
        if (dist < 1.3) {
          if (it.kind === 'heart') this.audio.playCrosswindChime();
          else this.audio.playCrosswindChime();
          onCollect({ kind: it.kind, value: it.value, worldPos: it.pos.clone() });
          this.group.remove(it.mesh);
          this.items.splice(i, 1);
          continue;
        }
        if (dist < 5.2) {
          toHero.normalize();
          const pullSpeed = THREE.MathUtils.lerp(18, 8, dist / 5.2);
          it.vel.lerp(toHero.multiplyScalar(pullSpeed), Math.min(1, dt * 10));
        }
      }

      // Gravity + ground bounce
      it.vel.y -= 19.5 * dt;
      it.pos.addScaledVector(it.vel, dt);

      const g = world.sampleGround(it.pos.x, it.pos.z);
      const floorY = g.onLand ? g.height + 0.55 : 0.45;
      if (it.pos.y <= floorY) {
        it.pos.y = floorY;
        if (Math.abs(it.vel.y) > 1.8 && it.bounces < 3) {
          it.vel.y = -it.vel.y * 0.48;
          it.vel.x *= 0.65;
          it.vel.z *= 0.65;
          it.bounces++;
        } else {
          it.vel.y = 0;
          it.vel.x *= 1 - Math.min(1, dt * 8);
          it.vel.z *= 1 - Math.min(1, dt * 8);
        }
      }

      const hover = it.bounces >= 2 ? Math.sin(time * 4.5 + i) * 0.1 : 0;
      it.mesh.position.set(it.pos.x, it.pos.y + hover, it.pos.z);

      // Blink before despawn at 22s
      if (it.age > 18) {
        it.mesh.visible = Math.floor(time * 16) % 2 === 0;
      }
      if (it.age > 22) {
        this.group.remove(it.mesh);
        this.items.splice(i, 1);
      }
    }
  }
}
