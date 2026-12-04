import * as THREE from 'three';
import type { ProceduralSeaAudio } from '../core/audio';
import { PALETTE } from '../core/palette';
import type { CombatTarget, PlayerController, SwordStrikeEvent } from '../player/playerController';
import type { AnimatedGltfActor, AssetLibrary } from './assetLibrary';
import { evalIslandHeight, makeColoredBox, type IslandDef } from './islands';

interface BossOrb {
  mesh: THREE.Mesh;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  reflected: boolean;
  age: number;
}

/**
 * Multi-phase Wind-Waker-style Dungeon Boss ("Tempest Construct") atop Tempest Citadel:
 * - Phase 1 (100%–50% HP): Orbiting stone-and-wind titan firing parryable energy volleys
 * - Phase 2 (< 50% HP): Expanding jumpable golden Wind Shockwave rings + enraged triple volleys
 * - Deflecting orbs back shatters its guard and stuns it low to the arena floor for melee finishers!
 */
export class TempestConstructBoss implements CombatTarget {
  public readonly id = 'tempest-construct';
  public readonly position = new THREE.Vector3();
  public alive = true;
  public staggered = false;

  public hp = 28;
  public readonly maxHp = 28;
  public readonly group = new THREE.Group();

  private readonly arenaCenter: THREE.Vector3;
  private readonly arenaFloorY: number;
  private readonly bodyGroup = new THREE.Group();
  private readonly shieldOrbit = new THREE.Group();
  private readonly bossActor: AnimatedGltfActor | null;
  private readonly coreMesh: THREE.Mesh;
  private readonly shockwaveMesh: THREE.Mesh;
  private readonly orbs: BossOrb[] = [];

  private orbitAngle = 0;
  private attackCooldown = 2.0;
  private staggerTimer = 0;
  private hitFlashTimer = 0;
  private shockwaveRadius = 0;
  private shockwaveActive = false;

  constructor(
    citadel: IslandDef,
    toonMaterial: THREE.Material,
    private readonly audio: ProceduralSeaAudio,
    assets: AssetLibrary,
  ) {
    this.arenaFloorY = evalIslandHeight(citadel, citadel.center.x, citadel.center.z);
    this.arenaCenter = new THREE.Vector3(citadel.center.x, this.arenaFloorY, citadel.center.z);
    this.position.set(this.arenaCenter.x, this.arenaFloorY + 4.5, this.arenaCenter.z);

    // Towering rigged KayKit Armored Titan Knight + orbiting rune shield plates!
    this.bossActor = assets.createAnimatedActor('boss_knight', 5.8);
    if (this.bossActor) {
      // Keep only the 2H Greatsword & Spike Shield visible on the Boss Knight!
      this.bossActor.hideMeshesMatching(['1h_sword', 'badge_shield', 'rectangle_shield', 'round_shield']);
      this.bossActor.root.position.y = -2.6;
      this.bodyGroup.add(this.bossActor.root);
    } else {
      const torso = new THREE.Mesh(makeColoredBox(3.8, 5.2, 3.2, PALETTE.basaltDark), toonMaterial);
      this.bodyGroup.add(torso);
    }

    this.coreMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.95, 0),
      new THREE.MeshBasicMaterial({ color: PALETTE.runeCyan }),
    );
    this.coreMesh.position.set(0, 3.8, 0);
    this.bodyGroup.add(this.coreMesh);

    // 4 orbiting rune shield plates
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const plate = new THREE.Mesh(makeColoredBox(1.4, 2.6, 0.45, PALETTE.ruinStone), toonMaterial);
      plate.position.set(Math.cos(a) * 4.4, 0, Math.sin(a) * 4.4);
      plate.rotation.y = -a + Math.PI / 2;
      this.shieldOrbit.add(plate);
    }
    this.bodyGroup.add(this.shieldOrbit);
    this.bodyGroup.position.copy(this.position);
    this.group.add(this.bodyGroup);

    // Phase 2 jumpable golden Wind Shockwave ring
    const swGeom = new THREE.RingGeometry(0.86, 1.0, 40);
    swGeom.rotateX(-Math.PI / 2);
    this.shockwaveMesh = new THREE.Mesh(
      swGeom,
      new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold, side: THREE.DoubleSide, transparent: true, opacity: 0.8, depthWrite: false }),
    );
    this.shockwaveMesh.visible = false;
    this.group.add(this.shockwaveMesh);
  }

  get isPhase2(): boolean {
    return this.hp <= this.maxHp * 0.5;
  }

  get hpRatio(): number {
    return Math.max(0, this.hp / this.maxHp);
  }

  setDefeated(): void {
    this.alive = false;
    this.hp = 0;
    this.bodyGroup.visible = false;
    this.shockwaveMesh.visible = false;
  }

  handleSwordStrike(strike: SwordStrikeEvent, onBossDamaged: (killed: boolean) => void): void {
    if (!this.alive) return;
    const d = this.position.distanceTo(strike.origin);
    if (d > strike.range + 3.4) return;
    const dmg = strike.damage * (this.staggered ? 1.8 : 0.75);
    this.applyDamage(dmg, onBossDamaged);
  }

  update(
    player: PlayerController,
    dt: number,
    time: number,
    onBossDamaged: (killed: boolean) => void,
    onPhase2Start: () => void,
  ): boolean {
    if (!this.alive) return false;

    const playerDist = player.isActive ? player.position.distanceTo(this.arenaCenter) : 999;
    const engaged = player.isActive && playerDist < 48;

    this.coreMesh.rotation.y += dt * 2.5;
    this.shieldOrbit.rotation.y += dt * (this.staggered ? 0.3 : this.isPhase2 ? 2.4 : 1.3);
    if (this.bossActor) {
      this.bossActor.play(this.staggered ? 'hit' : engaged ? 'attack' : 'idle');
      this.bossActor.update(dt);
    }

    if (this.hitFlashTimer > 0) {
      this.hitFlashTimer = Math.max(0, this.hitFlashTimer - dt);
      this.bodyGroup.scale.setScalar(1 + Math.sin(this.hitFlashTimer * 40) * 0.14);
    } else {
      this.bodyGroup.scale.setScalar(1);
    }

    if (this.staggered) {
      this.staggerTimer -= dt;
      // Drops low to arena floor so player can rush in and unleash sword combos!
      this.position.y = THREE.MathUtils.lerp(this.position.y, this.arenaFloorY + 2.1, Math.min(1, dt * 6));
      this.bodyGroup.rotation.z = Math.sin(time * 18) * 0.2;
      if (this.staggerTimer <= 0) {
        this.staggered = false;
        this.bodyGroup.rotation.z = 0;
      }
    } else {
      this.orbitAngle += dt * (this.isPhase2 ? 0.82 : 0.48);
      const orbitR = engaged ? 11.5 : 7.0;
      const targetX = this.arenaCenter.x + Math.cos(this.orbitAngle) * orbitR;
      const targetZ = this.arenaCenter.z + Math.sin(this.orbitAngle) * orbitR;
      const targetY = this.arenaFloorY + 4.4 + Math.sin(time * 2.2) * 0.9;

      this.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), Math.min(1, dt * 3));
      if (engaged) {
        const yaw = Math.atan2(player.position.x - this.position.x, player.position.z - this.position.z);
        this.bodyGroup.rotation.y = yaw;
      }

      if (engaged) {
        this.attackCooldown -= dt;
        if (this.attackCooldown <= 0) {
          if (this.isPhase2 && Math.random() < 0.45 && !this.shockwaveActive) {
            this.triggerShockwave();
            this.attackCooldown = 2.6;
          } else {
            this.fireOrbVolley(player.position, this.isPhase2 ? 3 : 1);
            this.attackCooldown = this.isPhase2 ? 2.4 : 3.0;
          }
        }
      }
    }

    this.bodyGroup.position.copy(this.position);

    // Expanding Phase 2 Wind Shockwave (jump or paraglider over it!)
    if (this.shockwaveActive) {
      this.shockwaveRadius += dt * 16.5;
      this.shockwaveMesh.scale.setScalar(this.shockwaveRadius);
      this.shockwaveMesh.position.set(this.position.x, this.arenaFloorY + 0.5, this.position.z);
      if (player.isActive) {
        const distXZ = Math.hypot(player.position.x - this.position.x, player.position.z - this.position.z);
        const heightAboveFloor = player.position.y - this.arenaFloorY;
        if (Math.abs(distXZ - this.shockwaveRadius) < 1.3 && heightAboveFloor < 1.35) {
          player.receiveIncomingAttack(this.position, 1);
        }
      }
      if (this.shockwaveRadius > 29) {
        this.shockwaveActive = false;
        this.shockwaveMesh.visible = false;
      }
    }

    // Update parryable boss orbs
    for (let i = this.orbs.length - 1; i >= 0; i--) {
      const orb = this.orbs[i];
      orb.age += dt;
      orb.pos.addScaledVector(orb.vel, dt);
      orb.mesh.position.copy(orb.pos);

      let remove = orb.age > 5.0;
      if (!orb.reflected && player.isActive && orb.pos.distanceTo(player.position.clone().add(new THREE.Vector3(0, 1.1, 0))) < 1.8) {
        const res = player.receiveIncomingAttack(orb.pos, 1);
        if (res === 'parried') {
          orb.reflected = true;
          const back = this.position.clone().sub(orb.pos).normalize();
          orb.vel.copy(back.multiplyScalar(34));
          (orb.mesh.material as THREE.MeshBasicMaterial).color.copy(PALETTE.runeCyan);
          orb.age = 0;
        } else if (res === 'hit') {
          remove = true;
        }
      } else if (orb.reflected && orb.pos.distanceTo(this.position) < 3.6) {
        const wasPhase1 = !this.isPhase2;
        this.staggered = true;
        this.staggerTimer = 4.2;
        this.applyDamage(5, onBossDamaged);
        if (wasPhase1 && this.isPhase2 && this.alive) onPhase2Start();
        remove = true;
      }

      if (remove) {
        this.group.remove(orb.mesh);
        this.orbs.splice(i, 1);
      }
    }

    return engaged;
  }

  private triggerShockwave(): void {
    this.shockwaveActive = true;
    this.shockwaveRadius = 2.0;
    this.shockwaveMesh.visible = true;
    this.audio.playSurgeActivate();
  }

  private fireOrbVolley(playerPos: THREE.Vector3, count: number): void {
    const origin = this.position.clone();
    const baseDir = playerPos.clone().add(new THREE.Vector3(0, 1.1, 0)).sub(origin).normalize();
    for (let i = 0; i < count; i++) {
      const spread = (i - (count - 1) * 0.5) * 0.24;
      const dir = baseDir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), spread);
      const mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.68, 1),
        new THREE.MeshBasicMaterial({ color: PALETTE.orbMagenta }),
      );
      mesh.position.copy(origin);
      this.group.add(mesh);
      this.orbs.push({ mesh, pos: origin.clone(), vel: dir.multiplyScalar(18.5), reflected: false, age: 0 });
    }
    this.audio.playSonarPing();
  }

  private applyDamage(dmg: number, onBossDamaged: (killed: boolean) => void): void {
    this.hp = Math.max(0, this.hp - dmg);
    this.hitFlashTimer = 0.25;
    this.audio.playHitImpact(true);
    const killed = this.hp <= 0;
    if (killed) {
      this.setDefeated();
      this.audio.playWarpMelody();
    }
    onBossDamaged(killed);
  }
}
