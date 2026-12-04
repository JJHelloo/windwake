import * as THREE from 'three';
import type { ProceduralSeaAudio } from '../core/audio';
import { PALETTE } from '../core/palette';
import type { SwordStrikeEvent } from '../player/playerController';
import type { AnimatedGltfActor, AssetLibrary } from './assetLibrary';
import { createTempleToonMaterial, getWindWakerToonRamp } from './paintedTextures';
import { colorizeGeometry, mergeColoredGeometries } from './sculptedMeshes';

export interface DungeonActionPrompt {
  key: string;
  label: string;
  gold?: boolean;
  execute: () => void;
}

export interface DungeonCallbacks {
  onToast: (msg: string, dur?: number) => void;
  onWorldPopup: (pos: THREE.Vector3, text: string, variant: 'crit' | 'parry' | 'rupee' | 'heart') => void;
  onGrantKey: () => void;
  onConsumeKey: () => boolean;
  onVaultRelicClaimed: (worldPos: THREE.Vector3) => void;
  onSpawnSanctumGuardians: (positions: THREE.Vector3[]) => void;
  getSanctumGuardiansAlive: () => number;
}

/**
 * The Sunken Sanctum — A seamless 3-Chamber Zelda Mini-Dungeon built atop Sunken Temple Arch:
 * - Chamber 1 (Hall of the Twin Switches): Push the heavy Rune Block onto the Pressure Plate
 *   AND slash the Wind-Vane Crystal Switch to lower the Gate of Tides.
 * - Chamber 2 (Sanctum Trial Arena): Awakens 2 Sanctum Guardians; defeating them materializes
 *   the Golden Small Key Chest.
 * - Chamber 3 (Inner Vault of the Tide): Unlock the Gilded Sanctum Door with your Small Key
 *   to claim the Ancient Heart Container Relic & reach the Tide Wind Beacon!
 */
export class SunkenSanctumDungeon {
  public readonly group = new THREE.Group();
  public readonly origin: THREE.Vector3;

  // Puzzle state
  public blockOnPlate = false;
  public vaneActivated = false;
  public gate1Open = false;
  public arenaTriggered = false;
  public keyChestSpawned = false;
  public keyChestOpened = false;
  public door2Unlocked = false;
  public vaultRelicClaimed = false;

  // Dynamic meshes
  private readonly pushBlockGroup = new THREE.Group();
  private readonly pushBlockPos = new THREE.Vector3();
  private readonly platePos = new THREE.Vector3();
  private readonly plateRingMat: THREE.MeshBasicMaterial;

  private readonly vanePos = new THREE.Vector3();
  private readonly vaneRotor = new THREE.Group();
  private readonly vaneMat: THREE.MeshBasicMaterial;

  private readonly gate1Mesh: THREE.Mesh;
  private gate1OpenT = 0;

  private readonly keyChestGroup = new THREE.Group();
  private readonly keyChestPos = new THREE.Vector3();

  private readonly door2Mesh: THREE.Mesh;
  private readonly door2Pos = new THREE.Vector3();
  private door2OpenT = 0;

  private readonly relicGroup = new THREE.Group();
  private readonly relicPos = new THREE.Vector3();

  private readonly wallBoxes: { minX: number; maxX: number; minZ: number; maxZ: number; active: () => boolean }[] = [];
  private readonly guardianSpawns: THREE.Vector3[] = [];
  private readonly torches: THREE.Mesh[] = [];
  private readonly propsAnim: AnimatedGltfActor[] = [];

  constructor(
    terraceCenter: THREE.Vector3,
    floorY: number,
    private readonly audio: ProceduralSeaAudio,
    assets: AssetLibrary,
  ) {
    this.origin = new THREE.Vector3(terraceCenter.x, floorY, terraceCenter.z);
    this.group.position.copy(this.origin);

    const templeMat = createTempleToonMaterial();
    const accentMat = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: getWindWakerToonRamp() });

    // Grand carved flagstone sanctuary floor spanning all 3 chambers (X: -14..+14, Z: -20..+24)
    const floorGeom = colorizeGeometry(new THREE.BoxGeometry(28, 0.8, 46), new THREE.Color('#E3DEC8'));
    const floorMesh = new THREE.Mesh(floorGeom, templeMat);
    floorMesh.position.set(0, -0.36, 2);
    floorMesh.receiveShadow = true;
    this.group.add(floorMesh);

    // Outer West & East Sanctum walls (solid!)
    this.addWallSegment(-13.5, 2, 1.8, 44, 5.2, templeMat);
    this.addWallSegment(13.5, 2, 1.8, 44, 5.2, templeMat);
    // North Vault back wall
    this.addWallSegment(0, 24.2, 28, 1.8, 5.8, templeMat);

    // Partition Wall 1 (between Chamber 1 & Chamber 2 at local Z = -3) with central 6m doorway
    this.addWallSegment(-8.5, -3, 10, 1.6, 5.2, templeMat);
    this.addWallSegment(8.5, -3, 10, 1.6, 5.2, templeMat);

    // Partition Wall 2 (between Chamber 2 & Chamber 3 at local Z = +12) with central 6m doorway
    this.addWallSegment(-8.5, 12, 10, 1.6, 5.2, templeMat);
    this.addWallSegment(8.5, 12, 10, 1.6, 5.2, templeMat);

    // Decorative monumental entrance pillars & glowing braziers
    for (const [px, pz] of [
      [-6.5, -19.5], [6.5, -19.5],
      [-4.2, -3.6], [4.2, -3.6],
      [-4.2, 11.4], [4.2, 11.4],
    ]) {
      const pillar = assets.createStaticProp('pillar', 6.4, true);
      if (pillar) {
        pillar.position.set(px, 0, pz);
        this.group.add(pillar);
      }
      const flame = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.36, 0),
        new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }),
      );
      flame.position.set(px, 6.7, pz);
      this.group.add(flame);
      this.torches.push(flame);
    }

    // === CHAMBER 1 (Z: -19 .. -4): PUSH-BLOCK + PRESSURE PLATE + WIND VANE ===
    this.platePos.set(-6.0, 0.06, -9.5);
    const plateBase = new THREE.Mesh(
      colorizeGeometry(new THREE.CylinderGeometry(1.75, 1.95, 0.16, 8), PALETTE.ruinStone),
      accentMat,
    );
    plateBase.position.copy(this.platePos);
    plateBase.receiveShadow = true;
    this.plateRingMat = new THREE.MeshBasicMaterial({ color: PALETTE.runeCyan, side: THREE.DoubleSide });
    const plateRing = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.6, 16), this.plateRingMat);
    plateRing.rotation.x = -Math.PI / 2;
    plateRing.position.set(this.platePos.x, 0.16, this.platePos.z);
    this.group.add(plateBase, plateRing);

    // Heavy Pushable Rune Block (starts 5.2m south of the plate so player pushes it north!)
    this.pushBlockPos.set(-6.0, 0, -14.8);
    this.pushBlockGroup.position.copy(this.pushBlockPos);
    const blockParts: THREE.BufferGeometry[] = [];
    const blockCore = new THREE.BoxGeometry(2.2, 2.2, 2.2);
    blockCore.translate(0, 1.1, 0);
    const blockTrim = new THREE.BoxGeometry(2.38, 0.3, 2.38);
    blockTrim.translate(0, 2.08, 0);
    blockParts.push(colorizeGeometry(blockCore, new THREE.Color('#6F8CA8')), colorizeGeometry(blockTrim, PALETTE.surgeGold));
    const blockMesh = new THREE.Mesh(mergeColoredGeometries(blockParts), templeMat);
    blockMesh.castShadow = true;
    blockMesh.receiveShadow = true;
    const runeMark = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.MeshBasicMaterial({ color: PALETTE.runeCyan }),
    );
    runeMark.position.y = 2.65;
    this.pushBlockGroup.add(blockMesh, runeMark);
    this.group.add(this.pushBlockGroup);

    // Wind-Vane Crystal Switch on the east side of Chamber 1 (slash with sword to activate!)
    this.vanePos.set(6.5, 0, -10.5);
    const vaneStand = new THREE.Mesh(
      colorizeGeometry(new THREE.CylinderGeometry(0.55, 0.85, 1.9, 6), PALETTE.ruinStone),
      accentMat,
    );
    vaneStand.position.set(this.vanePos.x, 0.95, this.vanePos.z);
    vaneStand.castShadow = true;
    this.group.add(vaneStand);

    this.vaneRotor.position.set(this.vanePos.x, 2.45, this.vanePos.z);
    this.vaneMat = new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold });
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), this.vaneMat);
    const finGeom = new THREE.BoxGeometry(2.4, 0.22, 0.35);
    const fin1 = new THREE.Mesh(finGeom, this.vaneMat);
    const fin2 = new THREE.Mesh(finGeom, this.vaneMat);
    fin2.rotation.y = Math.PI / 2;
    this.vaneRotor.add(crystal, fin1, fin2);
    this.group.add(this.vaneRotor);

    // Gate 1 (Gate of Tides blocking Z = -3 until both Chamber 1 switches are active!)
    const gate1Geom = colorizeGeometry(new THREE.BoxGeometry(6.6, 4.8, 0.9), new THREE.Color('#2E6F9E'));
    this.gate1Mesh = new THREE.Mesh(gate1Geom, accentMat);
    this.gate1Mesh.position.set(0, 2.4, -3);
    this.gate1Mesh.castShadow = true;
    this.group.add(this.gate1Mesh);
    this.wallBoxes.push({ minX: -3.5, maxX: 3.5, minZ: -3.9, maxZ: -2.1, active: () => !this.gate1Open });

    // === CHAMBER 2 (Z: -2 .. +11): TRIAL ARENA & SMALL KEY CHEST ===
    this.guardianSpawns.push(
      this.toWorld(new THREE.Vector3(-6.2, 0, 4.5)),
      this.toWorld(new THREE.Vector3(6.2, 0, 5.5)),
    );

    this.keyChestPos.set(0, 0, 4.5);
    this.keyChestGroup.position.copy(this.keyChestPos);
    const chestModel = assets.createStaticProp('chest_gold', 1.6, true);
    if (chestModel) {
      this.keyChestGroup.add(chestModel);
    } else {
      const box = new THREE.Mesh(colorizeGeometry(new THREE.BoxGeometry(1.8, 1.1, 1.2), PALETTE.surgeGold), accentMat);
      box.position.y = 0.55;
      this.keyChestGroup.add(box);
    }
    const keyHalo = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.5, 0),
      new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }),
    );
    keyHalo.position.y = 2.3;
    this.keyChestGroup.add(keyHalo);
    this.keyChestGroup.visible = false;
    this.group.add(this.keyChestGroup);

    // Door 2 (Locked Golden Sanctum Door at Z = +12 — requires Small Key!)
    this.door2Pos.set(0, 0, 12);
    const door2Geom = colorizeGeometry(new THREE.BoxGeometry(6.6, 5.0, 1.0), PALETTE.surgeGold);
    this.door2Mesh = new THREE.Mesh(door2Geom, accentMat);
    this.door2Mesh.position.set(0, 2.5, 12);
    this.door2Mesh.castShadow = true;
    this.group.add(this.door2Mesh);
    this.wallBoxes.push({ minX: -3.5, maxX: 3.5, minZ: 11.1, maxZ: 12.9, active: () => !this.door2Unlocked });

    // === CHAMBER 3 (Z: +13 .. +23): INNER VAULT HEART CONTAINER RELIC ===
    this.relicPos.set(0, 0, 17.2);
    this.relicGroup.position.copy(this.relicPos);
    const plinth = new THREE.Mesh(
      colorizeGeometry(new THREE.CylinderGeometry(1.4, 1.7, 0.85, 8), PALETTE.ruinStone),
      accentMat,
    );
    plinth.position.y = 0.42;
    const heartRelic = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.72, 1),
      new THREE.MeshBasicMaterial({ color: '#FF4262' }),
    );
    heartRelic.position.y = 1.9;
    this.relicGroup.add(plinth, heartRelic);
    this.group.add(this.relicGroup);
  }

  get beaconWorldPosition(): THREE.Vector3 {
    return this.toWorld(new THREE.Vector3(0, 0, 21.0));
  }

  toWorld(local: THREE.Vector3): THREE.Vector3 {
    return local.clone().add(this.origin);
  }

  /**
   * Keeps Hero & Enemies solidly bounded by Sunken Sanctum walls, closed gates, and the Push-Block!
   */
  resolveCollision(pos: THREE.Vector3, vel: THREE.Vector3 | null, actorRadius = 0.56): void {
    const lx = pos.x - this.origin.x;
    const ly = pos.y - this.origin.y;
    const lz = pos.z - this.origin.z;

    // Only apply dungeon wall collision when inside the Sanctum vertical bounds (can still paraglide over!)
    if (ly < -1.5 || ly > 5.4) return;
    if (lx < -18 || lx > 18 || lz < -24 || lz > 28) return;

    let outLx = lx;
    let outLz = lz;

    for (const box of this.wallBoxes) {
      if (!box.active()) continue;
      const closestX = Math.max(box.minX, Math.min(outLx, box.maxX));
      const closestZ = Math.max(box.minZ, Math.min(outLz, box.maxZ));
      const dx = outLx - closestX;
      const dz = outLz - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < actorRadius * actorRadius) {
        if (distSq > 0.00001) {
          const dist = Math.sqrt(distSq);
          const nx = dx / dist;
          const nz = dz / dist;
          const push = actorRadius - dist;
          outLx += nx * push;
          outLz += nz * push;
          if (vel) {
            const inward = vel.x * nx + vel.z * nz;
            if (inward < 0) {
              vel.x -= nx * inward;
              vel.z -= nz * inward;
            }
          }
        } else {
          // Inside box fallback: push out along nearest edge
          const dMinX = Math.abs(outLx - box.minX);
          const dMaxX = Math.abs(box.maxX - outLx);
          const dMinZ = Math.abs(outLz - box.minZ);
          const dMaxZ = Math.abs(box.maxZ - outLz);
          const minEdge = Math.min(dMinX, dMaxX, dMinZ, dMaxZ);
          if (minEdge === dMinX) outLx = box.minX - actorRadius;
          else if (minEdge === dMaxX) outLx = box.maxX + actorRadius;
          else if (minEdge === dMinZ) outLz = box.minZ - actorRadius;
          else outLz = box.maxZ + actorRadius;
        }
      }
    }

    // Solid Push-Block collider
    const bHalf = 1.15;
    const bClosestX = Math.max(this.pushBlockPos.x - bHalf, Math.min(outLx, this.pushBlockPos.x + bHalf));
    const bClosestZ = Math.max(this.pushBlockPos.z - bHalf, Math.min(outLz, this.pushBlockPos.z + bHalf));
    const bdx = outLx - bClosestX;
    const bdz = outLz - bClosestZ;
    const bDistSq = bdx * bdx + bdz * bdz;
    if (bDistSq < actorRadius * actorRadius && bDistSq > 0.00001) {
      const dist = Math.sqrt(bDistSq);
      const nx = bdx / dist;
      const nz = bdz / dist;
      outLx += nx * (actorRadius - dist);
      outLz += nz * (actorRadius - dist);
    }

    pos.x = this.origin.x + outLx;
    pos.z = this.origin.z + outLz;
  }

  handleSwordStrike(strike: SwordStrikeEvent, cb: DungeonCallbacks): void {
    if (this.vaneActivated) return;
    const vaneWorld = this.toWorld(this.vanePos);
    const dist = Math.hypot(strike.origin.x - vaneWorld.x, strike.origin.z - vaneWorld.z);
    if (dist <= strike.range + 1.8 && Math.abs(strike.origin.y - vaneWorld.y) < 3.0) {
      this.vaneActivated = true;
      this.vaneMat.color.copy(PALETTE.runeCyan);
      this.audio.playParryClang();
      cb.onWorldPopup(vaneWorld.clone().add(new THREE.Vector3(0, 3.0, 0)), 'WIND VANE LIT!', 'parry');
      cb.onToast('CHAMBER 1: WIND VANE SPINNING!', 1.5);
      this.checkGate1Unlock(cb);
    }
  }

  update(
    heroPos: THREE.Vector3,
    heroActive: boolean,
    smallKeysHeld: number,
    dt: number,
    time: number,
    cb: DungeonCallbacks,
  ): DungeonActionPrompt | null {
    // Animate torches, wind-vane rotor, and floating relic
    for (let i = 0; i < this.torches.length; i++) {
      const s = 0.88 + Math.sin(time * 9 + i) * 0.16;
      this.torches[i].scale.set(s, s * 1.3, s);
    }
    this.vaneRotor.rotation.y += dt * (this.vaneActivated ? 9.5 : 0.7);
    if (!this.vaultRelicClaimed) {
      this.relicGroup.children[1].rotation.y += dt * 2.4;
      this.relicGroup.children[1].position.y = 1.9 + Math.sin(time * 3.2) * 0.18;
    }
    for (const a of this.propsAnim) a.update(dt);

    // Smooth gate/door lowering animations
    if (this.gate1Open && this.gate1OpenT < 1) {
      this.gate1OpenT = Math.min(1, this.gate1OpenT + dt * 1.1);
      this.gate1Mesh.position.y = THREE.MathUtils.lerp(2.4, -2.6, this.gate1OpenT);
    }
    if (this.door2Unlocked && this.door2OpenT < 1) {
      this.door2OpenT = Math.min(1, this.door2OpenT + dt * 1.1);
      this.door2Mesh.position.y = THREE.MathUtils.lerp(2.5, -2.7, this.door2OpenT);
    }

    if (!heroActive) return null;

    const lx = heroPos.x - this.origin.x;
    const ly = heroPos.y - this.origin.y;
    const lz = heroPos.z - this.origin.z;
    if (Math.abs(ly) > 5.0 || Math.abs(lx) > 18 || lz < -24 || lz > 28) return null;

    // Auto-push Rune Block gently when walking right up against its south face OR via [F] prompt!
    if (!this.blockOnPlate) {
      const distToBlock = Math.hypot(lx - this.pushBlockPos.x, lz - this.pushBlockPos.z);
      if (distToBlock < 2.25 && lz < this.pushBlockPos.z - 0.6) {
        this.pushBlockPos.z = Math.min(this.platePos.z, this.pushBlockPos.z + dt * 3.8);
        this.pushBlockGroup.position.copy(this.pushBlockPos);
        if (Math.abs(this.pushBlockPos.z - this.platePos.z) < 0.25) {
          this.seatBlockOnPlate(cb);
        }
      }
    }

    // Chamber 2 Ambush Trigger once player crosses Gate 1 into Chamber 2!
    if (this.gate1Open && !this.arenaTriggered && lz > -0.5 && lz < 10.5) {
      this.arenaTriggered = true;
      cb.onSpawnSanctumGuardians(this.guardianSpawns);
      cb.onToast('SANCTUM TRIAL — DEFEAT THE GUARDIANS FOR THE SMALL KEY!', 2.2);
    }

    // Spawn Small Key Chest once both Sanctum Guardians are vanquished!
    if (this.arenaTriggered && !this.keyChestSpawned && cb.getSanctumGuardiansAlive() === 0) {
      this.keyChestSpawned = true;
      this.keyChestGroup.visible = true;
      this.audio.playTreasureFanfare();
      cb.onToast('TRIAL CLEARED! THE SANCTUM KEY CHEST APPEARED!', 2.2);
    }

    // Contextual Zelda Action Prompts inside the Sunken Sanctum:
    if (!this.blockOnPlate && Math.hypot(lx - this.pushBlockPos.x, lz - this.pushBlockPos.z) < 3.6) {
      return {
        key: 'F',
        label: 'Push Rune Block',
        execute: () => {
          this.pushBlockPos.z = Math.min(this.platePos.z, this.pushBlockPos.z + 2.75);
          this.pushBlockGroup.position.copy(this.pushBlockPos);
          this.audio.playHitImpact(false);
          if (Math.abs(this.pushBlockPos.z - this.platePos.z) < 0.35) {
            this.seatBlockOnPlate(cb);
          }
        },
      };
    }

    if (this.keyChestSpawned && !this.keyChestOpened && Math.hypot(lx - this.keyChestPos.x, lz - this.keyChestPos.z) < 3.6) {
      return {
        key: 'F',
        label: 'Open Key Chest',
        gold: true,
        execute: () => {
          this.keyChestOpened = true;
          this.keyChestGroup.children[this.keyChestGroup.children.length - 1].visible = false;
          this.audio.playTreasureFanfare();
          cb.onGrantKey();
          cb.onWorldPopup(this.toWorld(this.keyChestPos).add(new THREE.Vector3(0, 2.2, 0)), '🔑 SMALL KEY!', 'crit');
          cb.onToast('OBTAINED SANCTUM SMALL KEY! UNLOCK THE NORTH DOOR!', 2.2);
        },
      };
    }

    if (!this.door2Unlocked && Math.hypot(lx - this.door2Pos.x, lz - this.door2Pos.z) < 4.4) {
      if (smallKeysHeld > 0) {
        return {
          key: 'F',
          label: 'Unlock Sanctum Door',
          gold: true,
          execute: () => {
            if (cb.onConsumeKey()) {
              this.door2Unlocked = true;
              this.audio.playWarpMelody();
              cb.onToast('SANCTUM INNER VAULT UNLOCKED!', 2.0);
            }
          },
        };
      }
      return {
        key: '🔑',
        label: 'Locked — Needs Small Key',
        execute: () => cb.onToast('DEFEAT CHAMBER 2 GUARDIANS FOR THE SMALL KEY!', 1.6),
      };
    }

    if (this.door2Unlocked && !this.vaultRelicClaimed && Math.hypot(lx - this.relicPos.x, lz - this.relicPos.z) < 3.8) {
      return {
        key: 'F',
        label: 'Claim Heart Container',
        gold: true,
        execute: () => {
          this.vaultRelicClaimed = true;
          this.relicGroup.children[1].visible = false;
          this.audio.playWarpMelody();
          cb.onVaultRelicClaimed(this.toWorld(this.relicPos));
        },
      };
    }

    return null;
  }

  private seatBlockOnPlate(cb: DungeonCallbacks): void {
    if (this.blockOnPlate) return;
    this.blockOnPlate = true;
    this.pushBlockPos.set(this.platePos.x, 0, this.platePos.z);
    this.pushBlockGroup.position.copy(this.pushBlockPos);
    this.plateRingMat.color.copy(PALETTE.surgeGold);
    this.audio.playCrosswindChime();
    cb.onWorldPopup(this.toWorld(this.platePos).add(new THREE.Vector3(0, 2.8, 0)), 'SWITCH LOCKED!', 'crit');
    cb.onToast('CHAMBER 1: RUNE PLATE ACTIVATED!', 1.5);
    this.checkGate1Unlock(cb);
  }

  private checkGate1Unlock(cb: DungeonCallbacks): void {
    if (!this.gate1Open && this.blockOnPlate && this.vaneActivated) {
      this.gate1Open = true;
      this.audio.playTreasureFanfare();
      cb.onToast('★ GATE OF TIDES OPENED — ENTER THE SANCTUM TRIAL! ★', 2.4);
    }
  }

  private addWallSegment(cx: number, cz: number, w: number, d: number, h: number, mat: THREE.Material): void {
    const geom = colorizeGeometry(new THREE.BoxGeometry(w, h, d), new THREE.Color('#D5CEBA'));
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(cx, h * 0.5, cz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.group.add(mesh);
    this.wallBoxes.push({
      minX: cx - w * 0.5,
      maxX: cx + w * 0.5,
      minZ: cz - d * 0.5,
      maxZ: cz + d * 0.5,
      active: () => true,
    });
  }
}
