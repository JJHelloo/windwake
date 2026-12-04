import * as THREE from 'three';
import type { ProceduralSeaAudio } from '../core/audio';
import { PALETTE } from '../core/palette';
import { colorizeGeometry, mergeColoredGeometries } from './sculptedMeshes';
import type { OceanWaveSampler } from './oceanSampler';

export interface SunkenTreasureSite {
  id: string;
  position: THREE.Vector3;
  revealed: boolean;
  salvaged: boolean;
  rewardGold: number;
  ringMesh: THREE.Mesh;
  pillarMesh: THREE.Mesh;
}

interface Cannonball {
  mesh: THREE.Mesh;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  age: number;
}

/**
 * Open-sea interactive gameplay systems:
 * - Boat Cannonballs (LMB while sailing) with arc physics & water splashes
 * - Sonar Ping (R) revealing 5 Sunken Treasure Rings for crane/magnet Salvage (F)
 * - Giant 12-segment Sea-Serpent Mini-Boss ("Leviathan of the Wake") patrolling the northern deep
 */
export class SeaEncounters {
  public readonly group = new THREE.Group();
  public readonly treasureSites: SunkenTreasureSite[] = [];
  private readonly cannonballs: Cannonball[] = [];
  private cannonCooldown = 0;

  // Expanding Sonar Ping Ring
  private readonly sonarRing: THREE.Mesh;
  private sonarActive = false;
  private sonarRadius = 0;
  private readonly sonarOrigin = new THREE.Vector3();

  // Giant Sea-Serpent Mini-Boss
  public readonly serpentHeadPos = new THREE.Vector3(12, 0, 290);
  public serpentHp = 12;
  public readonly serpentMaxHp = 12;
  public serpentAlive = true;
  private readonly serpentCenter = new THREE.Vector3(12, 0, 295);
  private serpentAngle = 0;
  private serpentFlashTimer = 0;
  private readonly serpentSegments: THREE.Group[] = [];

  constructor(
    private readonly toonMaterial: THREE.Material,
    private readonly audio: ProceduralSeaAudio,
  ) {
    // 1. Expanding cyan Sonar Ring
    const ringGeom = new THREE.RingGeometry(0.92, 1.0, 48);
    ringGeom.rotateX(-Math.PI / 2);
    this.sonarRing = new THREE.Mesh(
      ringGeom,
      new THREE.MeshBasicMaterial({ color: PALETTE.runeCyan, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false }),
    );
    this.sonarRing.visible = false;
    this.group.add(this.sonarRing);

    // 2. Twelve Sunken Treasure Sites scattered across the Great Sea lanes
    const spots: [number, number, number][] = [
      [-42, 62, 120],
      [98, 120, 150],
      [82, 235, 180],
      [-112, 165, 160],
      [14, 245, 220],
      [180, -30, 175],
      [155, -210, 210],
      [-120, -140, 190],
      [-80, -275, 230],
      [-260, 60, 200],
      [-60, 360, 260],
      [275, 130, 240],
    ];
    spots.forEach(([x, z, gold], idx) => {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(2.6, 3.8, 24),
        new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold, side: THREE.DoubleSide, transparent: true, opacity: 0.78, depthWrite: false }),
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, 0.2, z);
      ring.visible = idx === 0; // First sunken treasure is already shimmering nearby as a visual hook!

      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 1.3, 38, 10, 1, true),
        new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false }),
      );
      pillar.position.set(x, 19, z);
      pillar.visible = idx === 0;

      this.group.add(ring, pillar);
      this.treasureSites.push({
        id: `salvage-${idx}`,
        position: new THREE.Vector3(x, 0, z),
        revealed: idx === 0,
        salvaged: false,
        rewardGold: gold,
        ringMesh: ring,
        pillarMesh: pillar,
      });
    });

    // 3. Sculpted 12-segment sleek curved Sea-Serpent Mini-Boss ("Leviathan of the Wake")
    for (let i = 0; i < 12; i++) {
      const seg = new THREE.Group();
      const parts: THREE.BufferGeometry[] = [];
      const radius = i === 0 ? 1.85 : Math.max(0.55, 1.65 - i * 0.10);

      // Smooth tapered organic body hull (Icosahedron / Capsule-like ellipsoid)
      const hull = new THREE.IcosahedronGeometry(radius, 1);
      hull.scale(0.95, 0.88, 1.55);
      parts.push(colorizeGeometry(hull, i % 2 === 0 ? PALETTE.serpentTeal : PALETTE.serpentBelly));

      // Swept pointed dorsal fin
      const fin = new THREE.ConeGeometry(radius * 0.42, radius * 1.45, 4);
      fin.scale(0.28, 1.0, 1.15);
      fin.rotateX(-0.35);
      fin.translate(0, radius * 1.12, -0.15);
      parts.push(colorizeGeometry(fin, PALETTE.serpentSpine));

      if (i === 0) {
        // Sculpted Dragonhead Snout + Curved Golden Horns + Whiskers
        const snout = new THREE.ConeGeometry(1.35, 3.2, 7);
        snout.rotateX(Math.PI * 0.5);
        snout.translate(0, -0.1, 2.3);
        parts.push(colorizeGeometry(snout, PALETTE.serpentTeal));

        for (const sx of [-1, 1]) {
          const horn = new THREE.ConeGeometry(0.32, 2.8, 6);
          horn.rotateX(-0.55);
          horn.rotateZ(-sx * 0.35);
          horn.translate(sx * 1.15, 1.85, -0.35);
          parts.push(colorizeGeometry(horn, PALETTE.surgeGold));
        }

        const eyes = new THREE.Mesh(
          new THREE.BoxGeometry(2.4, 0.48, 0.35),
          new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }),
        );
        eyes.position.set(0, 0.52, 1.85);
        seg.add(eyes);
      }

      seg.add(new THREE.Mesh(mergeColoredGeometries(parts), this.toonMaterial));
      this.group.add(seg);
      this.serpentSegments.push(seg);
    }
  }

  triggerSonarPing(origin: THREE.Vector3): number {
    this.sonarActive = true;
    this.sonarRadius = 3;
    this.sonarOrigin.set(origin.x, 0.35, origin.z);
    this.sonarRing.visible = true;
    this.sonarRing.position.copy(this.sonarOrigin);
    this.audio.playSonarPing();

    let newlyRevealed = 0;
    for (const site of this.treasureSites) {
      if (!site.salvaged && !site.revealed && site.position.distanceTo(this.sonarOrigin) <= 185) {
        site.revealed = true;
        site.ringMesh.visible = true;
        site.pillarMesh.visible = true;
        newlyRevealed++;
      }
    }
    return newlyRevealed;
  }

  findSalvageCandidate(boatPos: THREE.Vector3): SunkenTreasureSite | null {
    for (const site of this.treasureSites) {
      if (!site.salvaged && site.revealed) {
        const d = Math.hypot(boatPos.x - site.position.x, boatPos.z - site.position.z);
        if (d <= 15) return site;
      }
    }
    return null;
  }

  salvageSite(site: SunkenTreasureSite): void {
    if (site.salvaged) return;
    site.salvaged = true;
    site.ringMesh.visible = false;
    site.pillarMesh.visible = false;
    this.audio.playTreasureFanfare();
  }

  public cannonDamage = 2;

  setSerpentDefeated(): void {
    this.serpentAlive = false;
    this.serpentHp = 0;
    this.serpentSegments.forEach((seg) => (seg.visible = false));
  }

  fireBoatCannon(boatPos: THREE.Vector3, boatForward: THREE.Vector3, boatVel: THREE.Vector3): boolean {
    if (this.cannonCooldown > 0) return false;
    this.cannonCooldown = 0.48;

    const start = boatPos.clone().add(new THREE.Vector3(boatForward.x * 2.8, 1.6, boatForward.z * 2.8));
    const mesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.45, 1),
      new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }),
    );
    mesh.position.copy(start);
    this.group.add(mesh);

    const vel = new THREE.Vector3(
      boatForward.x * 52 + boatVel.x * 0.45,
      8.5,
      boatForward.z * 52 + boatVel.z * 0.45,
    );

    this.cannonballs.push({ mesh, pos: start, vel, age: 0 });
    this.audio.playCannonFire();
    return true;
  }

  update(
    boatPos: THREE.Vector3,
    ocean: OceanWaveSampler,
    dt: number,
    time: number,
    callbacks: {
      onCannonHitEnemy: (pos: THREE.Vector3) => boolean;
      onSerpentHit: (killed: boolean) => void;
      onCannonSplash: (pos: THREE.Vector3) => void;
    },
  ): void {
    if (this.cannonCooldown > 0) this.cannonCooldown = Math.max(0, this.cannonCooldown - dt);

    // 1. Expanding Sonar Ping Ring
    if (this.sonarActive) {
      this.sonarRadius += dt * 95;
      const t = this.sonarRadius / 185;
      this.sonarRing.scale.setScalar(this.sonarRadius);
      this.sonarRing.position.y = ocean.sample(this.sonarOrigin.x, this.sonarOrigin.z).height + 0.35;
      (this.sonarRing.material as THREE.MeshBasicMaterial).opacity = Math.max(0, (1 - t) * 0.72);
      if (t >= 1) {
        this.sonarActive = false;
        this.sonarRing.visible = false;
      }
    }

    // 2. Bob revealed sunken treasure rings on the live ocean surface
    for (const site of this.treasureSites) {
      if (site.salvaged || !site.revealed) continue;
      const wy = ocean.sample(site.position.x, site.position.z).height;
      site.ringMesh.position.y = wy + 0.16;
      const pulse = 1 + Math.sin(time * 4 + site.position.x) * 0.12;
      site.ringMesh.scale.setScalar(pulse);
    }

    // 3. Giant 12-segment Sea-Serpent patrol & wave undulation
    if (this.serpentAlive) {
      this.serpentAngle += dt * 0.42;
      if (this.serpentFlashTimer > 0) this.serpentFlashTimer = Math.max(0, this.serpentFlashTimer - dt);

      const patrolR = 54;
      for (let i = 0; i < this.serpentSegments.length; i++) {
        const seg = this.serpentSegments[i];
        const a = this.serpentAngle - i * 0.085;
        const sx = this.serpentCenter.x + Math.cos(a) * patrolR;
        const sz = this.serpentCenter.z + Math.sin(a) * patrolR;
        const wy = ocean.sample(sx, sz).height;
        // Dramatic sea-serpent vertical undulation rising gracefully out of the swells!
        const arch = Math.sin(time * 2.8 - i * 0.55) * 4.4 + (i === 0 ? 1.8 : 0.4);
        seg.position.set(sx, wy + arch, sz);

        const nextA = a + 0.05;
        const nx = this.serpentCenter.x + Math.cos(nextA) * patrolR;
        const nz = this.serpentCenter.z + Math.sin(nextA) * patrolR;
        seg.rotation.y = Math.atan2(nx - sx, nz - sz);

        if (this.serpentFlashTimer > 0) {
          seg.scale.setScalar(1 + Math.sin(this.serpentFlashTimer * 45) * 0.18);
        } else {
          seg.scale.setScalar(1);
        }

        if (i === 0) {
          this.serpentHeadPos.copy(seg.position);
        }
      }
    }

    // 4. Boat Cannonballs (hit enemies, Sea-Serpent, or splash into waves!)
    for (let i = this.cannonballs.length - 1; i >= 0; i--) {
      const cb = this.cannonballs[i];
      cb.age += dt;
      cb.vel.y -= 17.5 * dt;
      cb.pos.addScaledVector(cb.vel, dt);
      cb.mesh.position.copy(cb.pos);

      let remove = cb.age > 3.6;

      // Check Sea-Serpent segments
      if (this.serpentAlive) {
        for (let s = 0; s < this.serpentSegments.length; s++) {
          if (cb.pos.distanceTo(this.serpentSegments[s].position) < 4.0) {
            this.serpentHp = Math.max(0, this.serpentHp - this.cannonDamage);
            this.serpentFlashTimer = 0.28;
            this.audio.playHitImpact(true);
            const killed = this.serpentHp <= 0;
            if (killed) {
              this.serpentAlive = false;
              this.serpentSegments.forEach((seg) => (seg.visible = false));
              this.audio.playTreasureFanfare();
            }
            callbacks.onSerpentHit(killed);
            remove = true;
            break;
          }
        }
      }

      // Check island / watchtower enemies
      if (!remove && callbacks.onCannonHitEnemy(cb.pos)) {
        remove = true;
      }

      // Ocean impact splash
      const wy = ocean.sample(cb.pos.x, cb.pos.z).height;
      if (!remove && cb.pos.y <= wy) {
        callbacks.onCannonSplash(cb.pos);
        if (cb.pos.distanceTo(boatPos) < 90) this.audio.playSplash(0.5);
        remove = true;
      }

      if (remove) {
        this.group.remove(cb.mesh);
        this.cannonballs.splice(i, 1);
      }
    }
  }
}
