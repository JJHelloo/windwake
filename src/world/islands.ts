import * as THREE from 'three';
import type { ProceduralSeaAudio } from '../core/audio';
import { PALETTE } from '../core/palette';
import type { AssetLibrary } from './assetLibrary';
import { ObstacleColliderSet } from './collision';
import {
  createGreatWindmill,
  createHarborMarketPavilion,
  createHarborMaterialPalette,
  createHarborTownhouse,
  createStylizedVillager,
  createTownSquareFountain,
  type AnimatedVillagerRig,
} from './harborArchitecture';
import { createModernTerrainMaterial } from './paintedTextures';
import {
  colorizeGeometry,
  createSculptedPalmTree,
  createWoodenPier,
  mergeColoredGeometries,
} from './sculptedMeshes';
import { SunkenSanctumDungeon } from './sunkenDungeon';

export interface GrappleAnchor {
  id: string;
  position: THREE.Vector3;
  ringMesh: THREE.Mesh;
}

export interface WindUpdraft {
  position: THREE.Vector3;
  radius: number;
  height: number;
  strength: number;
  mesh: THREE.Group;
}

export interface TreasureChest {
  id: string;
  position: THREE.Vector3;
  rewardGold: number;
  rewardLabel: string;
  opened: boolean;
  lidPivot: THREE.Group;
  glowMesh: THREE.Mesh;
}

export interface WindBeaconShrine {
  islandId: string;
  islandName: string;
  position: THREE.Vector3;
  ignited: boolean;
  beamMesh: THREE.Mesh;
  crystalMesh: THREE.Mesh;
}

export interface HarborShopPoint {
  islandId: string;
  islandName: string;
  position: THREE.Vector3;
}

export interface StoryNpc {
  id: string;
  name: string;
  position: THREE.Vector3;
  mesh: THREE.Group;
}

export interface IslandDef {
  id: string;
  name: string;
  subtitle: string;
  center: THREE.Vector3;
  radius: number;
  peakHeight: number;
  style: 'atoll' | 'basalt' | 'arch';
  seed: number;
  dockPosition: THREE.Vector3;
  disembarkPosition: THREE.Vector3;
  shrine: WindBeaconShrine;
  warpUnlocked: boolean;
}

export interface ElevatedDeck {
  center: THREE.Vector3;
  halfWidth: number;
  halfDepth: number;
  topY: number;
  rampStartZ?: number;
  rampEndZ?: number;
  rampEndY?: number;
}

export interface IslandWorldResult {
  height: number;
  onLand: boolean;
  island: IslandDef | null;
}

/**
 * Grand Great Sea Vertical Slice:
 * 1. Windfall Harbor (Outset Cove) — Sprawling 108m Mediterranean coastal town with 5 two-story townhouses,
 *    27m rotating Great Windmill, Town Square Fountain, Harbor Market Pavilion, 5 patrolling/interactive
 *    stylized villagers with quests, cliffside Smuggler's Grotto, & hilltop Wind Beacon.
 * 2. Sunken Temple Arch — 112m monumental ruin island crowned by the 3-chamber Sunken Sanctum Mini-Dungeon.
 * 3. Dragonroost Caldera — 118m volcanic basalt mountain with thermal geysers, spiral grapple rings & Tempest Boss.
 * + 2 Pirate Sea Watchtowers guarding the open sea channels.
 */
export class IslandWorld {
  public readonly group = new THREE.Group();
  public readonly islands: IslandDef[] = [];
  public readonly grappleAnchors: GrappleAnchor[] = [];
  public readonly updrafts: WindUpdraft[] = [];
  public readonly chests: TreasureChest[] = [];
  public readonly elevatedDecks: ElevatedDeck[] = [];
  public readonly shopPoints: HarborShopPoint[] = [];
  public readonly npcs: StoryNpc[] = [];
  public readonly colliders = new ObstacleColliderSet();
  public readonly watchtowerPositions: THREE.Vector3[] = [
    new THREE.Vector3(-125, 0, 255),
    new THREE.Vector3(145, 0, 265),
  ];
  public sunkenDungeon!: SunkenSanctumDungeon;

  public readonly outsetPierSpawn = new THREE.Vector3(0, 1.4, 34);
  public readonly outsetBoatStartPos = new THREE.Vector3(5.6, 0.4, 24);

  private readonly harborMats = createHarborMaterialPalette();
  private readonly beaconCrystals: THREE.Mesh[] = [];
  private readonly npcMarkers: THREE.Object3D[] = [];
  private readonly villagers: { rig: AnimatedVillagerRig; npc: StoryNpc }[] = [];
  private readonly updraftRings: { ring: THREE.Mesh; baseY: number; height: number; phase: number }[] = [];
  private windmillRotor: THREE.Group | null = null;
  private fountainWater: THREE.Mesh | null = null;

  constructor(
    private readonly toonMaterial: THREE.Material,
    private readonly assets: AssetLibrary,
    private readonly audio: ProceduralSeaAudio,
  ) {
    this.buildIsland({
      id: 'outset-cove',
      name: 'Windfall Harbor',
      subtitle: 'Coastal Town, Windmill & Market',
      center: new THREE.Vector3(0, 0, 144),
      radius: 108,
      peakHeight: 26.0,
      style: 'atoll',
      seed: 1.3,
      dockOffset: new THREE.Vector3(5.6, 0, -120),
      beachOffset: new THREE.Vector3(0, 0, -100),
    });

    this.buildIsland({
      id: 'dragonroost-spire',
      name: 'Dragonroost Caldera',
      subtitle: 'Volcanic Spire & Boss Arena',
      center: new THREE.Vector3(335, 0, 405),
      radius: 118,
      peakHeight: 42.0,
      style: 'basalt',
      seed: 2.9,
      dockOffset: new THREE.Vector3(-106, 0, -86),
      beachOffset: new THREE.Vector3(-74, 0, -58),
    });

    this.buildIsland({
      id: 'sunken-arch',
      name: 'Sunken Temple Arch',
      subtitle: 'Sunken Sanctum Mini-Dungeon',
      center: new THREE.Vector3(-310, 0, 385),
      radius: 112,
      peakHeight: 24.0,
      style: 'arch',
      seed: 4.7,
      dockOffset: new THREE.Vector3(88, 0, -92),
      beachOffset: new THREE.Vector3(58, 0, -64),
    });

    this.watchtowerPositions.forEach((wt, idx) => this.buildPirateWatchtower(wt, idx));
  }

  get bossIsland(): IslandDef {
    return this.islands[1];
  }

  getIslandCoastUniforms(): THREE.Vector4[] {
    return this.islands.map((isl) => new THREE.Vector4(isl.center.x, isl.center.z, isl.radius * 0.96, isl.seed));
  }

  sampleGround(x: number, z: number): IslandWorldResult {
    let bestHeight = -10;
    let bestIsland: IslandDef | null = null;

    for (const isl of this.islands) {
      const dx = x - isl.center.x;
      const dz = z - isl.center.z;
      const maxR = isl.radius + 18;
      if (dx * dx + dz * dz > maxR * maxR) continue;
      const h = evalIslandHeight(isl, x, z);
      if (h > bestHeight) {
        bestHeight = h;
        bestIsland = isl;
      }
    }

    for (const deck of this.elevatedDecks) {
      if (Math.abs(x - deck.center.x) <= deck.halfWidth && Math.abs(z - deck.center.z) <= deck.halfDepth) {
        let deckY = deck.topY;
        if (deck.rampStartZ !== undefined && deck.rampEndZ !== undefined && deck.rampEndY !== undefined && z >= deck.rampStartZ) {
          const t = Math.max(0, Math.min(1, (z - deck.rampStartZ) / Math.max(0.01, deck.rampEndZ - deck.rampStartZ)));
          deckY = THREE.MathUtils.lerp(deck.topY, deck.rampEndY, t);
        }
        if (deckY > bestHeight) bestHeight = deckY;
      }
    }

    return { height: bestHeight, onLand: bestHeight > 0.15, island: bestHeight > 0.15 ? bestIsland : null };
  }

  resolveActorCollision(pos: THREE.Vector3, vel: THREE.Vector3 | null, actorRadius = 0.55, actorHeight = 1.85): boolean {
    const hitStatic = this.colliders.resolve(pos, vel, actorRadius, actorHeight);
    if (this.sunkenDungeon) {
      this.sunkenDungeon.resolveCollision(pos, vel, actorRadius);
    }
    return hitStatic;
  }

  resolveBoatCollision(boatPos: THREE.Vector3, boatVel: THREE.Vector3): void {
    for (const isl of this.islands) {
      const dx = boatPos.x - isl.center.x;
      const dz = boatPos.z - isl.center.z;
      const dist = Math.hypot(dx, dz);
      const cushionDist = isl.radius * 1.15;
      const minBoatDist = isl.radius * 1.04;
      if (dist < cushionDist && dist > 0.01) {
        const nx = dx / dist;
        const nz = dz / dist;
        const inward = boatVel.x * nx + boatVel.z * nz;
        if (dist < minBoatDist) {
          boatPos.x = isl.center.x + nx * minBoatDist;
          boatPos.z = isl.center.z + nz * minBoatDist;
          if (inward < 0) {
            boatVel.x -= nx * inward * 1.04;
            boatVel.z -= nz * inward * 1.04;
          }
        } else if (inward < 0) {
          const shoalT = 1 - (dist - minBoatDist) / Math.max(0.1, cushionDist - minBoatDist);
          const brake = shoalT * 0.04;
          boatVel.x -= nx * inward * brake;
          boatVel.z -= nz * inward * brake;
        }
      }
    }

    for (const wt of this.watchtowerPositions) {
      const tdx = boatPos.x - wt.x;
      const tdz = boatPos.z - wt.z;
      const tDist = Math.hypot(tdx, tdz);
      if (tDist < 10.5 && tDist > 0.01) {
        const nx = tdx / tDist;
        const nz = tdz / tDist;
        boatPos.x = wt.x + nx * 10.5;
        boatPos.z = wt.z + nz * 10.5;
        const inward = boatVel.x * nx + boatVel.z * nz;
        if (inward < 0) {
          boatVel.x -= nx * inward * 1.1;
          boatVel.z -= nz * inward * 1.1;
        }
      }
    }
  }

  findDisembarkCandidate(boatPos: THREE.Vector3): { island: IslandDef; landingPos: THREE.Vector3 } | null {
    const outset = this.islands[0];
    if (outset && Math.hypot(boatPos.x - 0, boatPos.z - 28) <= 28) {
      return { island: outset, landingPos: this.outsetPierSpawn.clone() };
    }

    let best: { island: IslandDef; landingPos: THREE.Vector3; dist: number } | null = null;
    for (const isl of this.islands) {
      const dx = boatPos.x - isl.center.x;
      const dz = boatPos.z - isl.center.z;
      const dist = Math.hypot(dx, dz);
      if (dist <= isl.radius + 34) {
        const dirX = dx / Math.max(0.01, dist);
        const dirZ = dz / Math.max(0.01, dist);
        const beachR = isl.radius * 0.84;
        const lx = isl.center.x + dirX * beachR;
        const lz = isl.center.z + dirZ * beachR;
        const landing = new THREE.Vector3(lx, Math.max(1.2, evalIslandHeight(isl, lx, lz) + 0.2), lz);
        this.resolveActorCollision(landing, null, 0.7);
        landing.y = Math.max(1.2, this.sampleGround(landing.x, landing.z).height + 0.15);
        if (!best || dist < best.dist) {
          best = { island: isl, landingPos: landing, dist };
        }
      }
    }
    return best ? { island: best.island, landingPos: best.landingPos } : null;
  }

  findNearbyWatchtower(boatPos: THREE.Vector3): THREE.Vector3 | null {
    for (const wt of this.watchtowerPositions) {
      if (boatPos.distanceTo(wt) < 26) return wt;
    }
    return null;
  }

  findNearbyNpc(pos: THREE.Vector3, maxDist = 5.5): StoryNpc | null {
    for (const npc of this.npcs) {
      if (pos.distanceTo(npc.position) <= maxDist) return npc;
    }
    return null;
  }

  findNearbyShop(pos: THREE.Vector3, maxDist = 8.5): HarborShopPoint | null {
    for (const s of this.shopPoints) {
      if (pos.distanceTo(s.position) <= maxDist) return s;
    }
    return null;
  }

  findNearestGrappleAnchor(fromPos: THREE.Vector3, maxRange = 36): GrappleAnchor | null {
    let best: GrappleAnchor | null = null;
    let bestDistSq = maxRange * maxRange;
    for (const anchor of this.grappleAnchors) {
      const dSq = fromPos.distanceToSquared(anchor.position);
      if (dSq < bestDistSq && dSq > 9) {
        bestDistSq = dSq;
        best = anchor;
      }
    }
    return best;
  }

  findNearbyUnlitShrine(pos: THREE.Vector3, maxDist = 7.2): WindBeaconShrine | null {
    for (const isl of this.islands) {
      if (!isl.shrine.ignited && pos.distanceTo(isl.shrine.position) <= maxDist) return isl.shrine;
    }
    return null;
  }

  igniteShrine(shrine: WindBeaconShrine): void {
    if (shrine.ignited) return;
    shrine.ignited = true;
    const isl = this.islands.find((i) => i.id === shrine.islandId);
    if (isl) isl.warpUnlocked = true;

    const beamMat = shrine.beamMesh.material as THREE.MeshBasicMaterial;
    beamMat.color.copy(PALETTE.runeCyan);
    beamMat.opacity = 0.55;
    shrine.beamMesh.scale.set(1.35, 1.0, 1.35);
    (shrine.crystalMesh.material as THREE.MeshBasicMaterial).color.copy(PALETTE.runeCyan);
  }

  findNearbyClosedChest(pos: THREE.Vector3, maxDist = 4.8): TreasureChest | null {
    for (const c of this.chests) {
      if (!c.opened && pos.distanceTo(c.position) <= maxDist) return c;
    }
    return null;
  }

  openChest(chest: TreasureChest): void {
    if (chest.opened) return;
    chest.opened = true;
    chest.lidPivot.rotation.x = -Math.PI * 0.58;
    chest.glowMesh.visible = false;
  }

  sampleUpdraftLift(pos: THREE.Vector3): number {
    for (const u of this.updrafts) {
      const dx = pos.x - u.position.x;
      const dz = pos.z - u.position.z;
      if (dx * dx + dz * dz <= u.radius * u.radius) {
        const dy = pos.y - u.position.y;
        if (dy >= -1 && dy <= u.height) return u.strength;
      }
    }
    return 0;
  }

  update(time: number, dt: number): void {
    for (const c of this.beaconCrystals) {
      c.rotation.y += dt * 1.4;
      c.position.y += Math.sin(time * 2.8 + c.position.x) * dt * 0.22;
    }
    for (const a of this.grappleAnchors) {
      a.ringMesh.rotation.y += dt * 1.9;
    }
    for (const m of this.npcMarkers) {
      m.rotation.y += dt * 2.2;
      m.position.y = 2.45 + Math.sin(time * 3.5) * 0.14;
    }
    if (this.windmillRotor) {
      this.windmillRotor.rotation.z -= dt * 0.52;
    }
    if (this.fountainWater) {
      this.fountainWater.position.y = 1.02 + Math.sin(time * 3.4) * 0.04;
    }

    // Animate wandering Windfall Town villagers!
    for (const v of this.villagers) {
      const r = v.rig;
      if (r.patrolRadius > 0.1) {
        const ang = time * r.patrolSpeed + r.patrolPhase;
        const nx = r.basePos.x + Math.cos(ang) * r.patrolRadius;
        const nz = r.basePos.z + Math.sin(ang) * r.patrolRadius;
        const tx = -Math.sin(ang);
        const tz = Math.cos(ang);
        const g = this.sampleGround(nx, nz);
        const ny = g.onLand ? g.height : r.basePos.y;
        r.root.position.set(nx, ny, nz);
        r.root.rotation.y = Math.atan2(tx, tz);
        v.npc.position.set(nx, ny, nz);

        const stride = Math.sin(time * 5.2 + r.patrolPhase) * 0.42;
        r.leftLeg.rotation.x = stride;
        r.rightLeg.rotation.x = -stride;
        r.leftArm.rotation.x = -stride * 0.6;
        r.rightArm.rotation.x = stride * 0.6;
      } else {
        const idle = Math.sin(time * 2.2 + r.patrolPhase) * 0.06;
        r.leftArm.rotation.x = idle;
        r.rightArm.rotation.x = -idle;
      }
    }

    for (const r of this.updraftRings) {
      const cycle = (time * 0.55 + r.phase) % 1;
      r.ring.position.y = r.baseY + cycle * r.height;
      const s = 0.8 + Math.sin(cycle * Math.PI) * 0.35;
      r.ring.scale.set(s, 1, s);
      (r.ring.material as THREE.MeshBasicMaterial).opacity = Math.sin(cycle * Math.PI) * 0.48;
    }
  }

  private buildIsland(spec: {
    id: string;
    name: string;
    subtitle: string;
    center: THREE.Vector3;
    radius: number;
    peakHeight: number;
    style: IslandDef['style'];
    seed: number;
    dockOffset: THREE.Vector3;
    beachOffset: THREE.Vector3;
  }): void {
    const tempDef: IslandDef = {
      id: spec.id,
      name: spec.name,
      subtitle: spec.subtitle,
      center: spec.center,
      radius: spec.radius,
      peakHeight: spec.peakHeight,
      style: spec.style,
      seed: spec.seed,
      dockPosition: spec.center.clone().add(spec.dockOffset),
      disembarkPosition: spec.center.clone().add(spec.beachOffset),
      shrine: null as unknown as WindBeaconShrine,
      warpUnlocked: false,
    };
    tempDef.disembarkPosition.y = Math.max(1.2, evalIslandHeight(tempDef, tempDef.disembarkPosition.x, tempDef.disembarkPosition.z) + 0.25);

    const terrainMat = createModernTerrainMaterial(spec.style, spec.center);
    const terrainMesh = new THREE.Mesh(buildIslandTerrainGeometry(tempDef), terrainMat);
    terrainMesh.receiveShadow = true;
    terrainMesh.castShadow = true;
    this.group.add(terrainMesh);

    const summitY = evalIslandHeight(tempDef, spec.center.x, spec.center.z);
    let shrinePos = spec.style === 'basalt'
      ? new THREE.Vector3(spec.center.x, summitY, spec.center.z + 28)
      : new THREE.Vector3(spec.center.x, summitY, spec.center.z);

    if (spec.style === 'arch') {
      this.sunkenDungeon = new SunkenSanctumDungeon(spec.center, summitY, this.audio, this.assets);
      this.group.add(this.sunkenDungeon.group);
      shrinePos = this.sunkenDungeon.beaconWorldPosition;
    } else {
      shrinePos.y = evalIslandHeight(tempDef, shrinePos.x, shrinePos.z);
    }
    tempDef.shrine = this.createWindBeaconShrine(spec.id, spec.name, shrinePos);

    if (spec.style === 'atoll') {
      // === GRAND WINDFALL HARBOR TOWN ===
      const pierOrigin = new THREE.Vector3(0, 0.25, 40);
      const pier = createWoodenPier(this.toonMaterial, 16);
      pier.position.copy(pierOrigin);
      pier.traverse((o) => { if (o instanceof THREE.Mesh) { o.castShadow = true; o.receiveShadow = true; } });
      this.group.add(pier);

      const beachMeetY = evalIslandHeight(tempDef, 0, 44);
      this.elevatedDecks.push({
        center: new THREE.Vector3(0, 0, 34),
        halfWidth: 2.35,
        halfDepth: 10.4,
        topY: 1.25,
        rampStartZ: 39.5,
        rampEndZ: 44.5,
        rampEndY: beachMeetY,
      });

      // Ornate Town Square Fountain in the center of the cobblestone plaza!
      const fountainY = evalIslandHeight(tempDef, 0, 62);
      const fountain = createTownSquareFountain(this.harborMats);
      fountain.group.position.set(0, fountainY, 62);
      this.fountainWater = fountain.waterSurface;
      this.group.add(fountain.group);
      this.colliders.add('windfall-fountain', 0, 62, 4.75, fountainY - 1, fountainY + 5.2);

      // 5 Monumental Two-Story Mediterranean Harbor Townhouses framing the bay & hillside!
      const houses: [string, number, number, number, 'red' | 'blue', number][] = [
        ['house-w1', -21, 58, 1.05, 'red', 1.0],
        ['house-e1', 21, 58, -1.05, 'blue', 1.02],
        ['house-w2', -25, 82, 0.65, 'blue', 0.96],
        ['house-e2', 24, 84, -0.70, 'red', 1.0],
        ['house-upper', -18, 114, 0.35, 'red', 0.94],
      ];
      for (const [id, hx, hz, yaw, roof, sc] of houses) {
        const hy = evalIslandHeight(tempDef, hx, hz);
        const h = createHarborTownhouse(this.harborMats, roof, sc);
        h.position.set(hx, hy, hz);
        h.rotation.y = yaw;
        this.group.add(h);
        this.colliders.add(id, hx, hz, 5.2 * sc, hy - 2, hy + 10.8 * sc);
      }

      // Towering 27m Rotating Great Windfall Windmill overlooking the harbor!
      const wmX = 34;
      const wmZ = 108;
      const wmY = evalIslandHeight(tempDef, wmX, wmZ);
      const wm = createGreatWindmill(this.harborMats);
      wm.group.position.set(wmX, wmY, wmZ);
      wm.group.rotation.y = -0.35;
      this.windmillRotor = wm.sailRotor;
      this.group.add(wm.group);
      this.colliders.add('great-windmill', wmX, wmZ, 5.8, wmY - 2, wmY + 26);

      // Grand Covered Harbor Market Pavilion (Mina's Outfitter Shop!)
      const mktX = -15.5;
      const mktZ = 45.5;
      const mktY = evalIslandHeight(tempDef, mktX, mktZ);
      const market = createHarborMarketPavilion(this.harborMats);
      market.position.set(mktX, mktY, mktZ);
      market.rotation.y = 0.32;
      this.group.add(market);
      this.shopPoints.push({ islandId: spec.id, islandName: spec.name, position: new THREE.Vector3(mktX, mktY, mktZ) });
      this.colliders.add('harbor-market', mktX, mktZ, 4.4, mktY - 1, mktY + 5.8);

      // 5 Sleek Stylized Villagers (Elder Maren stands to the side of the pier so the walkway is wide open!)
      this.addVillagerNpc('elder-maren', 'Elder Maren', '#1E3F7A', '#E8B838', '#E2E6EE', new THREE.Vector3(-1.35, 1.25, 37.8), 2.35, 1.04, 0, 0);
      this.addVillagerNpc('captain-brine', 'Captain Brine', '#9B2B2B', '#FFD147', '#C8BEB0', new THREE.Vector3(-12.0, evalIslandHeight(tempDef, -12, 53), 53), 0.5, 1.05, 3.2, 0.38);
      this.addVillagerNpc('scholar-tessa', 'Scholar Tessa', '#2B7A78', '#FFF5DC', '#4A3122', new THREE.Vector3(0, fountainY, 62), 0, 0.96, 7.6, 0.24);
      this.addVillagerNpc('pip-lookout', 'Pip the Lookout', '#2F9E44', '#FF9F1C', '#E8B838', new THREE.Vector3(24, evalIslandHeight(tempDef, 24, 98), 98), -2.2, 0.80, 2.8, 0.52);
      this.addVillagerNpc('fisher-otto', 'Fisherman Otto', '#3A6EA5', '#E67E22', '#6C584C', new THREE.Vector3(16, evalIslandHeight(tempDef, 16, 44), 44), -2.6, 1.02, 0, 0);

      // Western Smuggler's Grotto Arch & Hidden Treasure Chest
      this.addSculptedRuinArch(new THREE.Vector3(-42, evalIslandHeight(tempDef, -42, 114), 114), 0.75, 1.35);
      this.addTreasureChest(`${spec.id}-grotto`, new THREE.Vector3(-46, evalIslandHeight(tempDef, -46, 122), 122), 220, "Smuggler's Relic (+220G)");

      // Main Hillside Archway, Grapple Rings up to the Great Windmill & Ridge, Thermal Updraft, & Spyglass Chest!
      this.addSculptedPalms(tempDef, 24);
      this.addSculptedRuinArch(new THREE.Vector3(0, evalIslandHeight(tempDef, 0, 88), 88), 0, 1.25);
      this.addGrappleAnchor(`${spec.id}-g1`, new THREE.Vector3(26, wmY + 12.5, 102));
      this.addGrappleAnchor(`${spec.id}-g2`, new THREE.Vector3(-14, summitY + 2.4, 130));
      this.addWindUpdraft(new THREE.Vector3(29, evalIslandHeight(tempDef, 29, 90), 90), 6.5, 28, 17);
      this.addTreasureChest(`${spec.id}-chest`, new THREE.Vector3(38, evalIslandHeight(tempDef, 38, 128), 128), 150, "Grandfather's Spyglass & +150G");
    } else if (spec.style === 'basalt') {
      const ringAngles = [-2.5, -1.85, -1.15, -0.45, 0.2];
      ringAngles.forEach((ang, idx) => {
        const r = spec.radius * (0.64 - idx * 0.09);
        const gx = spec.center.x + Math.cos(ang) * r;
        const gz = spec.center.z + Math.sin(ang) * r;
        this.addGrappleAnchor(`${spec.id}-g${idx}`, new THREE.Vector3(gx, evalIslandHeight(tempDef, gx, gz) + 3.8, gz));
      });
      this.addWindUpdraft(new THREE.Vector3(spec.center.x - 44, evalIslandHeight(tempDef, spec.center.x - 44, spec.center.z - 32), spec.center.z - 32), 7.2, 42, 19);
      this.addWindUpdraft(new THREE.Vector3(spec.center.x + 36, evalIslandHeight(tempDef, spec.center.x + 36, spec.center.z + 20), spec.center.z + 20), 6.8, 38, 18);
      this.addSculptedRuinArch(new THREE.Vector3(spec.center.x, summitY, spec.center.z - 26), 0.25, 1.55);
      this.addTreasureChest(`${spec.id}-chest`, new THREE.Vector3(spec.center.x + 24, evalIslandHeight(tempDef, spec.center.x + 24, spec.center.z - 16), spec.center.z - 16), 260, 'Dragon Crest (+260G)');
    } else {
      // Sunken Temple Arch: Ceremonial colonnade leading straight into the 3-chamber Sunken Sanctum!
      this.addSculptedPalms(tempDef, 14);
      this.addSculptedRuinArch(new THREE.Vector3(spec.center.x, summitY, spec.center.z - 22), 0, 1.55);
      this.addSculptedRuinArch(new THREE.Vector3(spec.center.x, evalIslandHeight(tempDef, spec.center.x, spec.center.z - 46), spec.center.z - 46), 0, 1.75);
      this.addGrappleAnchor(`${spec.id}-g1`, new THREE.Vector3(spec.center.x + 16, summitY + 2.8, spec.center.z - 28));
      this.addGrappleAnchor(`${spec.id}-g2`, new THREE.Vector3(spec.center.x - 16, summitY + 2.8, spec.center.z - 28));
      this.addWindUpdraft(new THREE.Vector3(spec.center.x + 28, evalIslandHeight(tempDef, spec.center.x + 28, spec.center.z - 34), spec.center.z - 34), 6.5, 28, 18);
      this.addTreasureChest(`${spec.id}-chest`, new THREE.Vector3(spec.center.x - 32, evalIslandHeight(tempDef, spec.center.x - 32, spec.center.z + 20), spec.center.z + 20), 220, 'Tide Ruby (+220G)');
    }

    this.islands.push(tempDef);
  }

  private addVillagerNpc(
    id: string,
    name: string,
    coatHex: string,
    accentHex: string,
    hairHex: string,
    basePos: THREE.Vector3,
    yaw: number,
    heightScale: number,
    patrolRadius: number,
    patrolSpeed: number,
  ): void {
    const v = createStylizedVillager(coatHex, accentHex, hairHex, heightScale);
    v.root.position.copy(basePos);
    v.root.rotation.y = yaw;

    const marker = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.18, 0),
      new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }),
    );
    marker.position.y = 2.45;
    v.root.add(marker);
    this.npcMarkers.push(marker);
    this.group.add(v.root);

    const npc: StoryNpc = { id, name, position: basePos.clone(), mesh: v.root };
    this.npcs.push(npc);
    if (patrolRadius <= 0.1) {
      this.colliders.add(`npc-${id}`, basePos.x, basePos.z, 0.56, basePos.y - 0.5, basePos.y + 2.2);
    }
    this.villagers.push({
      rig: {
        ...v,
        basePos: basePos.clone(),
        patrolRadius,
        patrolPhase: Math.abs(basePos.x * 0.37 + basePos.z * 0.19),
        patrolSpeed,
      },
      npc,
    });
  }

  private buildPirateWatchtower(pos: THREE.Vector3, idx: number): void {
    const deckY = 10.2;
    const parts: THREE.BufferGeometry[] = [];

    for (const [ox, oz] of [[-4.5, -4.5], [4.5, -4.5], [-4.5, 4.5], [4.5, 4.5]]) {
      const leg = new THREE.CylinderGeometry(0.45, 0.58, 16, 7);
      leg.translate(ox, 4.0, oz);
      parts.push(colorizeGeometry(leg, PALETTE.hullKeel));
    }
    const deck = new THREE.BoxGeometry(12.2, 1.1, 12.2); deck.translate(0, deckY - 0.55, 0);
    parts.push(colorizeGeometry(deck, PALETTE.woodTower));
    const pole = new THREE.CylinderGeometry(0.16, 0.2, 8.5, 7); pole.translate(-4.6, deckY + 4.2, -4.6);
    parts.push(colorizeGeometry(pole, PALETTE.hullTrim));
    const flag = new THREE.ConeGeometry(1.1, 3.6, 4); flag.scale(0.15, 1, 1); flag.rotateZ(-Math.PI * 0.5); flag.translate(-2.8, deckY + 7.2, -4.6);
    parts.push(colorizeGeometry(flag, PALETTE.sailCrimson));

    const tower = new THREE.Mesh(mergeColoredGeometries(parts), this.toonMaterial);
    tower.position.set(pos.x, 0, pos.z);
    tower.castShadow = true;
    tower.receiveShadow = true;
    this.group.add(tower);

    this.elevatedDecks.push({ center: pos.clone(), halfWidth: 6.1, halfDepth: 6.1, topY: deckY });
    this.addGrappleAnchor(`watchtower-g-${idx}`, new THREE.Vector3(pos.x + 5.6, deckY + 2.6, pos.z - 5.2));
    this.addTreasureChest(`watchtower-chest-${idx}`, new THREE.Vector3(pos.x - 2.2, deckY, pos.z + 2.2), 240, 'Pirate Hoard (+240G)');
  }

  private createWindBeaconShrine(islandId: string, islandName: string, pos: THREE.Vector3): WindBeaconShrine {
    const shrineGroup = new THREE.Group();
    shrineGroup.position.copy(pos);

    const parts: THREE.BufferGeometry[] = [];
    const step1 = new THREE.CylinderGeometry(3.4, 3.8, 0.7, 8); step1.translate(0, 0.35, 0);
    const step2 = new THREE.CylinderGeometry(2.3, 2.7, 0.7, 8); step2.translate(0, 1.0, 0);
    const obelisk = new THREE.CylinderGeometry(0.9, 1.4, 4.2, 6); obelisk.translate(0, 3.1, 0);
    parts.push(
      colorizeGeometry(step1, PALETTE.ruinStone),
      colorizeGeometry(step2, PALETTE.ruinStone),
      colorizeGeometry(obelisk, PALETTE.ruinStone),
    );
    const shrineMesh = new THREE.Mesh(mergeColoredGeometries(parts), this.toonMaterial);
    shrineMesh.castShadow = true;
    shrineMesh.receiveShadow = true;
    shrineGroup.add(shrineMesh);

    const crystalMesh = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }));
    crystalMesh.position.y = 6.5;
    this.beaconCrystals.push(crystalMesh);

    const beamMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 1.15, 220, 10, 1, true),
      new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false }),
    );
    beamMesh.position.y = 112;
    shrineGroup.add(crystalMesh, beamMesh);
    this.group.add(shrineGroup);
    this.colliders.add(`shrine-${islandId}`, pos.x, pos.z, 2.55, pos.y - 1, pos.y + 6.0);

    return { islandId, islandName, position: pos.clone(), ignited: false, beamMesh, crystalMesh };
  }

  private addGrappleAnchor(id: string, pos: THREE.Vector3): void {
    const g = new THREE.Group();
    g.position.copy(pos);
    const post = new THREE.Mesh(colorizeGeometry(new THREE.CylinderGeometry(0.24, 0.32, 3.2, 7), PALETTE.ruinStone), this.toonMaterial);
    post.position.y = -1.4;
    post.castShadow = true;
    const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.22, 8, 16), new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }));
    g.add(post, ringMesh);
    this.group.add(g);
    this.grappleAnchors.push({ id, position: pos.clone(), ringMesh });
  }

  private addWindUpdraft(pos: THREE.Vector3, radius: number, height: number, strength: number): void {
    const group = new THREE.Group();
    group.position.copy(pos);
    for (let i = 0; i < 4; i++) {
      const ringGeom = new THREE.TorusGeometry(radius * 0.72, 0.14, 6, 20);
      ringGeom.rotateX(Math.PI / 2);
      const ring = new THREE.Mesh(ringGeom, new THREE.MeshBasicMaterial({ color: PALETTE.runeCyan, transparent: true, opacity: 0.35, depthWrite: false }));
      group.add(ring);
      this.updraftRings.push({ ring, baseY: 0.6, height, phase: i * 0.25 });
    }
    this.group.add(group);
    this.updrafts.push({ position: pos.clone(), radius, height, strength, mesh: group });
  }

  private addTreasureChest(id: string, pos: THREE.Vector3, rewardGold: number, rewardLabel: string): void {
    const root = new THREE.Group();
    root.position.copy(pos);

    const lidPivot = new THREE.Group();
    const glbChest = this.assets.createStaticProp('chest_gold', 1.55, false);
    if (glbChest) {
      root.add(glbChest, lidPivot);
    } else {
      const body = new THREE.Mesh(colorizeGeometry(new THREE.BoxGeometry(1.75, 0.95, 1.15), PALETTE.hullCedar), this.toonMaterial);
      body.position.y = 0.48;
      body.castShadow = true;
      lidPivot.position.set(0, 0.96, -0.58);
      const lidGeom = new THREE.CylinderGeometry(0.58, 0.58, 1.78, 8, 1, false, 0, Math.PI);
      lidGeom.rotateZ(Math.PI * 0.5);
      const lid = new THREE.Mesh(colorizeGeometry(lidGeom, PALETTE.sailCrimson), this.toonMaterial);
      lid.position.set(0, 0, 0.58);
      lidPivot.add(lid);
      root.add(body, lidPivot);
    }

    const glowMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold, transparent: true, opacity: 0.85 }));
    glowMesh.position.y = 2.15;
    root.add(glowMesh);
    this.group.add(root);
    this.chests.push({ id, position: pos.clone(), rewardGold, rewardLabel, opened: false, lidPivot, glowMesh });
    this.colliders.add(`chest-${id}`, pos.x, pos.z, 0.95, pos.y - 0.5, pos.y + 1.6);
  }

  private addSculptedRuinArch(pos: THREE.Vector3, yaw: number, scale = 1): void {
    const colOffset = 3.25 * scale;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    this.colliders.add(
      `arch-L-${pos.x.toFixed(0)}-${pos.z.toFixed(0)}`,
      pos.x - cosY * colOffset,
      pos.z + sinY * colOffset,
      0.9 * scale,
      pos.y - 1,
      pos.y + 8.0 * scale,
    );
    this.colliders.add(
      `arch-R-${pos.x.toFixed(0)}-${pos.z.toFixed(0)}`,
      pos.x + cosY * colOffset,
      pos.z - sinY * colOffset,
      0.9 * scale,
      pos.y - 1,
      pos.y + 8.0 * scale,
    );

    const parts: THREE.BufferGeometry[] = [];
    const colL = new THREE.CylinderGeometry(0.68, 0.86, 8.2, 10); colL.translate(-3.3, 4.0, 0);
    const colR = new THREE.CylinderGeometry(0.68, 0.86, 8.2, 10); colR.translate(3.3, 4.0, 0);
    const lintel = new THREE.BoxGeometry(9.0, 1.35, 1.85); lintel.translate(0, 8.0, 0);
    const cap = new THREE.BoxGeometry(9.6, 0.52, 2.2); cap.translate(0, 8.85, 0);
    parts.push(
      colorizeGeometry(colL, PALETTE.ruinStone),
      colorizeGeometry(colR, PALETTE.ruinStone),
      colorizeGeometry(lintel, PALETTE.ruinStone),
      colorizeGeometry(cap, PALETTE.sailCream),
    );
    const arch = new THREE.Mesh(mergeColoredGeometries(parts), this.harborMats.stoneMat);
    arch.position.copy(pos);
    arch.rotation.y = yaw;
    arch.scale.setScalar(scale);
    arch.castShadow = true;
    arch.receiveShadow = true;
    this.group.add(arch);
  }

  private addSculptedPalms(isl: IslandDef, count: number): void {
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + isl.seed;
      const r = isl.radius * (0.48 + (i % 4) * 0.11);
      const px = isl.center.x + Math.cos(ang) * r;
      const pz = isl.center.z + Math.sin(ang) * r;
      // Keep Windfall Town Square & Main Harbor Plaza unobstructed
      if (isl.id === 'outset-cove' && Math.abs(px) < 28 && pz < 95) continue;
      if (isl.id === 'sunken-arch' && Math.hypot(px - isl.center.x, pz - isl.center.z) < 42) continue;
      const py = evalIslandHeight(isl, px, pz);
      if (py < 1.2) continue;

      const palm = createSculptedPalmTree(this.toonMaterial, 1.15 + (i % 3) * 0.28);
      palm.position.set(px, py - 0.3, pz);
      palm.rotation.y = ang;
      palm.traverse((o) => { if (o instanceof THREE.Mesh) { o.castShadow = true; o.receiveShadow = true; } });
      this.group.add(palm);
      this.colliders.add(`palm-${isl.id}-${i}`, px, pz, 0.52, py - 1, py + 9.0);
    }
  }
}

export function evalIslandHeight(isl: IslandDef, x: number, z: number): number {
  const dx = x - isl.center.x;
  const dz = z - isl.center.z;
  const dist = Math.hypot(dx, dz);
  const angle = Math.atan2(dz, dx);

  const organicRad = isl.radius * (1 + 0.08 * Math.sin(angle * 3 + isl.seed) + 0.04 * Math.cos(angle * 5 - isl.seed * 1.7));
  const norm = dist / organicRad;
  if (norm >= 1.18) return -5;
  if (norm >= 1.0) return -5 * ((norm - 1.0) / 0.18);

  const baseProfile = Math.max(0, 1 - norm * norm);
  let raw = Math.pow(baseProfile, isl.style === 'basalt' ? 0.72 : 1.05) * isl.peakHeight;

  if (isl.style === 'basalt') {
    if (norm < 0.44) {
      raw = isl.peakHeight * 0.84;
    } else {
      const step = 4.6;
      const band = Math.floor(raw / step);
      const frac = (raw % step) / step;
      raw = (band + smoothstep(0.66, 0.95, frac)) * step;
    }
  } else if (isl.style === 'arch') {
    const onSouthApproach = dz < -12 && Math.abs(dx) < 18;
    if (norm < 0.48) {
      raw = isl.peakHeight * 0.74;
    } else if (onSouthApproach) {
      const rampT = smoothstep(0.95, 0.46, norm);
      raw = rampT * isl.peakHeight * 0.74;
    } else {
      const step = 3.8;
      const band = Math.floor(raw / step);
      const frac = (raw % step) / step;
      raw = (band + smoothstep(0.56, 0.92, frac)) * step;
    }
  } else {
    // Windfall Harbor: spacious sunlit harbor town terrace (z: 40..78) gently rising into rolling green hills!
    const townPlazaBlend = smoothstep(isl.center.z - 40, isl.center.z - 86, z);
    const gentleHill = Math.pow(baseProfile, 1.32) * isl.peakHeight;
    raw = THREE.MathUtils.lerp(gentleHill, Math.min(gentleHill, 2.35), townPlazaBlend * 0.88);
    if (norm < 0.20) {
      const summitT = smoothstep(0.20, 0.09, norm);
      raw = THREE.MathUtils.lerp(raw, isl.peakHeight * 0.90, summitT);
    }
  }

  return raw + 0.45;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function buildIslandTerrainGeometry(isl: IslandDef): THREE.BufferGeometry {
  const segs = 84;
  const extent = (isl.radius + 14) * 2;
  const plane = new THREE.PlaneGeometry(extent, extent, segs, segs);
  plane.rotateX(-Math.PI / 2);

  const pos = plane.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const wx = pos.getX(i) + isl.center.x;
    const wz = pos.getZ(i) + isl.center.z;
    pos.setXYZ(i, wx, evalIslandHeight(isl, wx, wz), wz);
  }

  plane.computeVertexNormals();
  return plane;
}

export function makeColoredBox(w: number, h: number, d: number, col: THREE.Color): THREE.BufferGeometry {
  return colorizeGeometry(new THREE.BoxGeometry(w, h, d), col);
}
