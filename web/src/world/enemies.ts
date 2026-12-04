import * as THREE from 'three';
import type { ProceduralSeaAudio } from '../core/audio';
import { PALETTE } from '../core/palette';
import type { CombatTarget, PlayerController, SwordStrikeEvent } from '../player/playerController';
import { evalIslandHeight, makeColoredBox, type IslandWorld } from './islands';

export type EnemyKind = 'charger' | 'turret';

interface EnemyInstance extends CombatTarget {
  kind: EnemyKind;
  homePos: THREE.Vector3;
  velocity: THREE.Vector3;
  yawRad: number;
  hp: number;
  maxHp: number;
  state: 'idle' | 'chase' | 'windup' | 'attack' | 'stagger' | 'recover';
  stateTimer: number;
  hitFlashTimer: number;
  root: THREE.Group;
  telegraphMesh: THREE.Mesh;
  hpFillMesh: THREE.Mesh;
}

interface EnergyOrb {
  mesh: THREE.Mesh;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  reflected: boolean;
  owner: EnemyInstance;
  age: number;
}

/**
 * Manages the 2 enemy archetypes across all 3 islands + Pirate Watchtower:
 * - Shell Charger: Armored melee bruiser with 0.6s glowing wind-up telegraph & parryable charge
 * - Rune Turret: Hovering obelisk with 0.75s laser telegraph & deflectable magenta energy orbs
 */
export class EnemyManager {
  public readonly group = new THREE.Group();
  public readonly enemies: EnemyInstance[] = [];
  private readonly orbs: EnergyOrb[] = [];
  private readonly lockReticle: THREE.Mesh;
  private readonly hitSparks: { mesh: THREE.Mesh; vel: THREE.Vector3; age: number }[] = [];

  constructor(
    world: IslandWorld,
    private readonly toonMaterial: THREE.Material,
    private readonly audio: ProceduralSeaAudio,
  ) {
    // Rotating golden diamond Lock-On Reticle
    const retGeom = new THREE.RingGeometry(0.95, 1.25, 4);
    this.lockReticle = new THREE.Mesh(
      retGeom,
      new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold, side: THREE.DoubleSide, depthTest: false }),
    );
    this.lockReticle.visible = false;
    this.group.add(this.lockReticle);

    // Spawn balanced encounters across all 7 islands + all 3 Pirate Watchtowers
    for (const isl of world.islands) {
      if (isl.style === 'citadel') continue; // Tempest Citadel is guarded by the Tempest Construct Boss!
      const c1x = isl.center.x - 10;
      const c1z = isl.center.z - 14;
      this.spawnEnemy('charger', `${isl.id}-c1`, new THREE.Vector3(c1x, evalIslandHeight(isl, c1x, c1z), c1z));

      if (isl.style === 'atoll') {
        const c2x = isl.center.x + 8;
        const c2z = isl.center.z + 6;
        this.spawnEnemy('charger', `${isl.id}-c2`, new THREE.Vector3(c2x, evalIslandHeight(isl, c2x, c2z), c2z));
      } else {
        const t1x = isl.center.x + 9;
        const t1z = isl.center.z - 8;
        this.spawnEnemy('turret', `${isl.id}-t1`, new THREE.Vector3(t1x, evalIslandHeight(isl, t1x, t1z) + 1.5, t1z));
        const t2x = isl.center.x - 7;
        const t2z = isl.center.z + 11;
        this.spawnEnemy('turret', `${isl.id}-t2`, new THREE.Vector3(t2x, evalIslandHeight(isl, t2x, t2z) + 1.5, t2z));
      }
    }

    world.watchtowerPositions.forEach((wt, idx) => {
      this.spawnEnemy('turret', `watchtower-t-${idx}`, new THREE.Vector3(wt.x + 1.5, 11.7, wt.z - 1.5));
    });
  }

  get targets(): CombatTarget[] {
    return this.enemies;
  }

  get defeatedCount(): number {
    return this.enemies.filter((e) => !e.alive).length;
  }

  handleSwordStrike(
    strike: SwordStrikeEvent,
    onHitFeedback: (killed: boolean, enemyKind: EnemyKind, heavy: boolean) => void,
  ): void {
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const toE = e.position.clone().sub(strike.origin);
      const horizDist = Math.hypot(toE.x, toE.z);
      const vertDist = Math.abs(toE.y);
      if (horizDist > strike.range + 1.1 || vertDist > 3.2) continue;

      const dirX = toE.x / Math.max(0.01, horizDist);
      const dirZ = toE.z / Math.max(0.01, horizDist);
      const dot = dirX * strike.forward.x + dirZ * strike.forward.z;
      if (dot < -0.15 && horizDist > 1.4) continue;

      const dmg = strike.damage * (e.staggered ? 1.5 : 1.0);
      this.damageEnemy(e, dmg, dirX * strike.knockback, dirZ * strike.knockback, onHitFeedback, strike.isFinisher || strike.isCounter);
    }
  }

  hitEnemyByProjectile(
    pos: THREE.Vector3,
    radius: number,
    damage: number,
    onHitFeedback: (killed: boolean, enemyKind: EnemyKind, heavy: boolean) => void,
  ): boolean {
    for (const e of this.enemies) {
      if (!e.alive) continue;
      if (e.position.distanceTo(pos) <= radius + 1.6) {
        this.damageEnemy(e, damage, 0, 0, onHitFeedback, true);
        return true;
      }
    }
    return false;
  }

  update(
    player: PlayerController,
    world: IslandWorld,
    camera: THREE.Camera,
    dt: number,
    time: number,
    onHitFeedback: (killed: boolean, enemyKind: EnemyKind, heavy: boolean) => void,
  ): void {
    // Lock-on reticle tracking
    if (player.isActive && player.lockedTarget && player.lockedTarget.alive) {
      this.lockReticle.visible = true;
      this.lockReticle.position.copy(player.lockedTarget.position).add(new THREE.Vector3(0, 1.8, 0));
      this.lockReticle.lookAt(camera.position);
      this.lockReticle.rotation.z = time * 2.4;
    } else {
      this.lockReticle.visible = false;
    }

    // Update enemies
    for (const e of this.enemies) {
      if (!e.alive) continue;

      if (e.hitFlashTimer > 0) {
        e.hitFlashTimer = Math.max(0, e.hitFlashTimer - dt);
        e.root.scale.setScalar(1 + Math.sin(e.hitFlashTimer * 40) * 0.12);
      } else {
        e.root.scale.setScalar(1);
      }

      // Billboard HP bar toward camera
      e.hpFillMesh.parent?.lookAt(camera.position);

      const distToPlayer = player.isActive ? e.position.distanceTo(player.position) : 999;

      if (e.state === 'stagger') {
        e.stateTimer -= dt;
        e.root.rotation.z = Math.sin(time * 24) * 0.25;
        e.telegraphMesh.visible = false;
        if (e.stateTimer <= 0) {
          e.staggered = false;
          e.state = 'idle';
          e.root.rotation.z = 0;
        }
        this.integrateEnemyGround(e, world, dt);
        continue;
      }

      if (e.kind === 'charger') {
        this.updateCharger(e, player, world, distToPlayer, dt, time);
      } else {
        this.updateTurret(e, player, distToPlayer, dt, time);
      }
    }

    // Update energy orbs (can be parried back at turrets!)
    for (let i = this.orbs.length - 1; i >= 0; i--) {
      const orb = this.orbs[i];
      orb.age += dt;
      orb.pos.addScaledVector(orb.vel, dt);
      orb.mesh.position.copy(orb.pos);

      let remove = orb.age > 4.5;
      if (!orb.reflected && player.isActive && orb.pos.distanceTo(player.position.clone().add(new THREE.Vector3(0, 1.0, 0))) < 1.65) {
        const res = player.receiveIncomingAttack(orb.pos, 1);
        if (res === 'parried') {
          orb.reflected = true;
          const backDir = orb.owner.position.clone().add(new THREE.Vector3(0, 1.1, 0)).sub(orb.pos).normalize();
          orb.vel.copy(backDir.multiplyScalar(28));
          (orb.mesh.material as THREE.MeshBasicMaterial).color.copy(PALETTE.runeCyan);
          orb.age = 0;
        } else if (res === 'hit') {
          this.spawnSparks(orb.pos, PALETTE.orbMagenta, 8);
          remove = true;
        }
      } else if (orb.reflected && orb.owner.alive && orb.pos.distanceTo(orb.owner.position.clone().add(new THREE.Vector3(0, 1.0, 0))) < 2.2) {
        this.damageEnemy(orb.owner, 6, 0, 0, onHitFeedback, true);
        remove = true;
      }

      if (remove) {
        this.group.remove(orb.mesh);
        this.orbs.splice(i, 1);
      }
    }

    // Update sparks
    for (let i = this.hitSparks.length - 1; i >= 0; i--) {
      const s = this.hitSparks[i];
      s.age += dt;
      s.mesh.position.addScaledVector(s.vel, dt);
      s.vel.y -= 16 * dt;
      s.mesh.scale.setScalar(Math.max(0.01, 1 - s.age / 0.35));
      if (s.age >= 0.35) {
        this.group.remove(s.mesh);
        this.hitSparks.splice(i, 1);
      }
    }
  }

  private updateCharger(
    e: EnemyInstance,
    player: PlayerController,
    world: IslandWorld,
    distToPlayer: number,
    dt: number,
    time: number,
  ): void {
    const aggroRange = 24;
    if (e.state === 'idle') {
      e.telegraphMesh.visible = false;
      e.velocity.multiplyScalar(1 - Math.min(1, dt * 6));
      if (distToPlayer < aggroRange) e.state = 'chase';
    } else if (e.state === 'chase') {
      e.telegraphMesh.visible = false;
      if (distToPlayer > aggroRange * 1.4) {
        e.state = 'idle';
      } else {
        const dx = player.position.x - e.position.x;
        const dz = player.position.z - e.position.z;
        e.yawRad = Math.atan2(dx, dz);
        e.velocity.x = Math.sin(e.yawRad) * 5.2;
        e.velocity.z = Math.cos(e.yawRad) * 5.2;
        if (distToPlayer < 9.5) {
          e.state = 'windup';
          e.stateTimer = 0.62;
          e.velocity.set(0, 0, 0);
        }
      }
    } else if (e.state === 'windup') {
      // Unmistakable crimson pulsing anticipation ring + shaking body!
      const dx = player.position.x - e.position.x;
      const dz = player.position.z - e.position.z;
      e.yawRad = Math.atan2(dx, dz);
      e.telegraphMesh.visible = true;
      const pulse = 1.15 + Math.sin(time * 28) * 0.25;
      e.telegraphMesh.scale.setScalar(pulse);
      e.stateTimer -= dt;
      if (e.stateTimer <= 0) {
        e.state = 'attack';
        e.stateTimer = 0.45;
        e.telegraphMesh.visible = false;
        e.velocity.x = Math.sin(e.yawRad) * 16.5;
        e.velocity.z = Math.cos(e.yawRad) * 16.5;
      }
    } else if (e.state === 'attack') {
      e.stateTimer -= dt;
      if (distToPlayer < 2.25) {
        const res = player.receiveIncomingAttack(e.position, 1);
        if (res === 'parried') {
          e.state = 'stagger';
          e.staggered = true;
          e.stateTimer = 2.6;
          e.velocity.x = -Math.sin(e.yawRad) * 6;
          e.velocity.z = -Math.cos(e.yawRad) * 6;
          this.spawnSparks(e.position.clone().add(new THREE.Vector3(0, 1.2, 0)), PALETTE.surgeGold, 12);
          return;
        } else {
          e.state = 'recover';
          e.stateTimer = 0.85;
        }
      }
      if (e.stateTimer <= 0) {
        e.state = 'recover';
        e.stateTimer = 0.75;
      }
    } else if (e.state === 'recover') {
      e.velocity.multiplyScalar(1 - Math.min(1, dt * 6));
      e.stateTimer -= dt;
      if (e.stateTimer <= 0) e.state = 'chase';
    }

    this.integrateEnemyGround(e, world, dt);
  }

  private updateTurret(
    e: EnemyInstance,
    player: PlayerController,
    distToPlayer: number,
    dt: number,
    time: number,
  ): void {
    e.root.position.y = e.homePos.y + Math.sin(time * 2.5 + e.homePos.x) * 0.28;
    e.position.y = e.root.position.y;

    if (!player.isActive || distToPlayer > 34) {
      e.telegraphMesh.visible = false;
      e.state = 'idle';
      e.root.rotation.y += dt * 0.8;
      return;
    }

    const dx = player.position.x - e.position.x;
    const dz = player.position.z - e.position.z;
    e.yawRad = Math.atan2(dx, dz);
    e.root.rotation.y = e.yawRad;

    if (e.state === 'idle' || e.state === 'recover') {
      e.telegraphMesh.visible = false;
      e.stateTimer -= dt;
      if (e.stateTimer <= 0) {
        e.state = 'windup';
        e.stateTimer = 0.78;
      }
    } else if (e.state === 'windup') {
      e.telegraphMesh.visible = true;
      e.telegraphMesh.scale.set(1, 1, Math.min(28, distToPlayer));
      e.stateTimer -= dt;
      if (e.stateTimer <= 0) {
        e.telegraphMesh.visible = false;
        this.fireOrb(e, player.position.clone().add(new THREE.Vector3(0, 1.1, 0)));
        e.state = 'recover';
        e.stateTimer = 2.2;
      }
    }
  }

  private fireOrb(turret: EnemyInstance, targetPos: THREE.Vector3): void {
    const startPos = turret.position.clone().add(new THREE.Vector3(0, 1.3, 0));
    const dir = targetPos.sub(startPos).normalize();
    const orbMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.52, 1),
      new THREE.MeshBasicMaterial({ color: PALETTE.orbMagenta }),
    );
    orbMesh.position.copy(startPos);
    this.group.add(orbMesh);
    this.orbs.push({
      mesh: orbMesh,
      pos: startPos,
      vel: dir.multiplyScalar(17.5),
      reflected: false,
      owner: turret,
      age: 0,
    });
  }

  private integrateEnemyGround(e: EnemyInstance, world: IslandWorld, dt: number): void {
    e.position.x += e.velocity.x * dt;
    e.position.z += e.velocity.z * dt;
    const g = world.sampleGround(e.position.x, e.position.z);
    if (!g.onLand) {
      // Keep island bruisers on dry land
      const backX = e.homePos.x - e.position.x;
      const backZ = e.homePos.z - e.position.z;
      const len = Math.hypot(backX, backZ) || 1;
      e.position.x += (backX / len) * 1.5;
      e.position.z += (backZ / len) * 1.5;
      e.velocity.set(0, 0, 0);
    } else {
      e.position.y = g.height;
    }
    e.root.position.copy(e.position);
    e.root.rotation.y = e.yawRad;
  }

  private damageEnemy(
    e: EnemyInstance,
    damage: number,
    kbX: number,
    kbZ: number,
    onHitFeedback: (killed: boolean, enemyKind: EnemyKind, heavy: boolean) => void,
    heavy: boolean,
  ): void {
    e.hp = Math.max(0, e.hp - damage);
    e.hitFlashTimer = 0.22;
    e.velocity.x += kbX;
    e.velocity.z += kbZ;
    this.audio.playHitImpact(heavy);
    this.spawnSparks(e.position.clone().add(new THREE.Vector3(0, 1.2, 0)), heavy ? PALETTE.surgeGold : PALETTE.runeCyan, heavy ? 12 : 7);

    const ratio = e.hp / e.maxHp;
    e.hpFillMesh.scale.x = Math.max(0.001, ratio);

    if (e.hp <= 0) {
      e.alive = false;
      e.root.visible = false;
      this.spawnSparks(e.position.clone().add(new THREE.Vector3(0, 1.3, 0)), PALETTE.surgeGold, 16);
      onHitFeedback(true, e.kind, true);
    } else {
      onHitFeedback(false, e.kind, heavy);
    }
  }

  private spawnSparks(pos: THREE.Vector3, color: THREE.Color, count: number): void {
    const geom = new THREE.OctahedronGeometry(0.18, 0);
    const mat = new THREE.MeshBasicMaterial({ color });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geom, mat);
      m.position.copy(pos);
      this.group.add(m);
      this.hitSparks.push({
        mesh: m,
        vel: new THREE.Vector3((Math.random() - 0.5) * 11, 3 + Math.random() * 7, (Math.random() - 0.5) * 11),
        age: 0,
      });
    }
  }

  private spawnEnemy(kind: EnemyKind, id: string, pos: THREE.Vector3): void {
    const root = new THREE.Group();
    root.position.copy(pos);

    let telegraphMesh: THREE.Mesh;
    if (kind === 'charger') {
      // Horned crimson-armored Shell Charger
      const body = new THREE.Mesh(makeColoredBox(1.55, 1.15, 1.85, PALETTE.enemyCarapace), this.toonMaterial);
      body.position.y = 0.78;
      const shell = new THREE.Mesh(makeColoredBox(1.72, 0.55, 1.65, PALETTE.sailCrimson), this.toonMaterial);
      shell.position.y = 1.32;
      const hornL = new THREE.Mesh(makeColoredBox(0.24, 0.24, 0.95, PALETTE.surgeGold), this.toonMaterial);
      hornL.position.set(-0.55, 0.95, 1.18);
      const hornR = new THREE.Mesh(makeColoredBox(0.24, 0.24, 0.95, PALETTE.surgeGold), this.toonMaterial);
      hornR.position.set(0.55, 0.95, 1.18);
      const eyes = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 0.22, 0.14),
        new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }),
      );
      eyes.position.set(0, 0.95, 0.96);
      root.add(body, shell, hornL, hornR, eyes);

      telegraphMesh = new THREE.Mesh(
        new THREE.RingGeometry(1.15, 1.75, 16),
        new THREE.MeshBasicMaterial({ color: PALETTE.enemyTelegraph, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }),
      );
      telegraphMesh.rotation.x = -Math.PI / 2;
      telegraphMesh.position.y = 0.12;
      telegraphMesh.visible = false;
      root.add(telegraphMesh);
    } else {
      // Ancient Hovering Rune Turret
      const obelisk = new THREE.Mesh(makeColoredBox(1.3, 2.4, 1.3, PALETTE.basaltDark), this.toonMaterial);
      obelisk.position.y = 1.2;
      const core = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.7, 0),
        new THREE.MeshBasicMaterial({ color: PALETTE.orbMagenta }),
      );
      core.position.y = 1.35;
      root.add(obelisk, core);

      // Visible glowing laser telegraph beam (+Z)
      const beamGeom = new THREE.BoxGeometry(0.14, 0.14, 1);
      beamGeom.translate(0, 0, 0.5);
      telegraphMesh = new THREE.Mesh(
        beamGeom,
        new THREE.MeshBasicMaterial({ color: PALETTE.orbMagenta, transparent: true, opacity: 0.85 }),
      );
      telegraphMesh.position.set(0, 1.35, 0.5);
      telegraphMesh.visible = false;
      root.add(telegraphMesh);
    }

    // Floating world-space health bar
    const hpGroup = new THREE.Group();
    hpGroup.position.set(0, kind === 'charger' ? 2.4 : 3.1, 0);
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.22), new THREE.MeshBasicMaterial({ color: '#102442', side: THREE.DoubleSide }));
    const hpFillMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 0.14), new THREE.MeshBasicMaterial({ color: '#FF4B4B', side: THREE.DoubleSide }));
    hpFillMesh.position.z = 0.02;
    hpGroup.add(bg, hpFillMesh);
    root.add(hpGroup);

    this.group.add(root);

    this.enemies.push({
      id,
      kind,
      position: pos.clone(),
      homePos: pos.clone(),
      velocity: new THREE.Vector3(),
      yawRad: 0,
      hp: kind === 'charger' ? 6 : 5,
      maxHp: kind === 'charger' ? 6 : 5,
      alive: true,
      staggered: false,
      state: 'idle',
      stateTimer: 1.0,
      hitFlashTimer: 0,
      root,
      telegraphMesh,
      hpFillMesh,
    });
  }
}
