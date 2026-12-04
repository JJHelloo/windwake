import * as THREE from 'three';
import { PALETTE } from '../core/palette';
import type { AnimatedGltfActor, AssetLibrary } from './assetLibrary';
import { ObstacleColliderSet } from './collision';
import {
  colorizeGeometry,
  createNpcMesh,
  createOutsetCottage,
  createSculptedPalmTree,
  createWoodenPier,
  mergeColoredGeometries,
} from './sculptedMeshes';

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
 * Tight, handcrafted 3-Island + 1 Sea Watchtower Vertical Slice:
 * 1. Outset Cove — Sunlit home village with cozy cottages, wooden pier, Elder Maren NPC, Harbor Shop, & starter Beacon
 * 2. Dragonroost Spire — Volcanic stepped cliffs, 4 grapple rings, thermal updrafts, & Tempest Construct summit arena
 * 3. Sunken Temple Arch — Monumental ancient fluted stone temple arches, colonnade, & Tide Beacon
 * + Pirate Watchtower stilt fortress in the central sea channel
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
  public readonly watchtowerPositions: THREE.Vector3[] = [new THREE.Vector3(-68, 0, 148)];

  public readonly outsetPierSpawn = new THREE.Vector3(0, 1.4, 34);
  public readonly outsetBoatStartPos = new THREE.Vector3(5.2, 0.4, 24);

  private readonly beaconCrystals: THREE.Mesh[] = [];
  private readonly npcMarkers: THREE.Object3D[] = [];
  private readonly animatedNpcs: AnimatedGltfActor[] = [];
  private readonly updraftRings: { ring: THREE.Mesh; baseY: number; height: number; phase: number }[] = [];

  constructor(
    private readonly toonMaterial: THREE.Material,
    private readonly assets: AssetLibrary,
  ) {
    this.buildIsland({
      id: 'outset-cove',
      name: 'Outset Cove',
      subtitle: 'Home Village & Pier',
      center: new THREE.Vector3(0, 0, 82),
      radius: 46,
      peakHeight: 16.0,
      style: 'atoll',
      seed: 1.3,
      dockOffset: new THREE.Vector3(5.2, 0, -58),
      beachOffset: new THREE.Vector3(0, 0, -40),
    });

    this.buildIsland({
      id: 'dragonroost-spire',
      name: 'Dragonroost Spire',
      subtitle: 'Volcanic Cliffs & Summit Arena',
      center: new THREE.Vector3(178, 0, 232),
      radius: 56,
      peakHeight: 30.0,
      style: 'basalt',
      seed: 2.9,
      dockOffset: new THREE.Vector3(-52, 0, -44),
      beachOffset: new THREE.Vector3(-34, 0, -28),
    });

    this.buildIsland({
      id: 'sunken-arch',
      name: 'Sunken Temple Arch',
      subtitle: 'Ancient Sea Colonnade',
      center: new THREE.Vector3(-164, 0, 224),
      radius: 50,
      peakHeight: 20.5,
      style: 'arch',
      seed: 4.7,
      dockOffset: new THREE.Vector3(44, 0, -44),
      beachOffset: new THREE.Vector3(28, 0, -28),
    });

    this.buildPirateWatchtower(this.watchtowerPositions[0], 0);
  }

  get bossIsland(): IslandDef {
    return this.islands[1]; // Dragonroost Spire summit hosts the Tempest Construct Boss!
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
      const maxR = isl.radius + 14;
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
    return this.colliders.resolve(pos, vel, actorRadius, actorHeight);
  }

  resolveBoatCollision(boatPos: THREE.Vector3, boatVel: THREE.Vector3): void {
    for (const isl of this.islands) {
      const dx = boatPos.x - isl.center.x;
      const dz = boatPos.z - isl.center.z;
      const dist = Math.hypot(dx, dz);
      // Soft coastal cushioning zone (gentle deceleration near shallow shoals for effortless docking)
      const cushionDist = isl.radius * 1.18;
      const minBoatDist = isl.radius * 1.05;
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
          // Gentle shoal braking as you glide into dock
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
    // If docked near Outset Cove's wooden pier, step straight onto the pier!
    const outset = this.islands[0];
    if (outset && Math.hypot(boatPos.x - 0, boatPos.z - 28) <= 22) {
      return { island: outset, landingPos: this.outsetPierSpawn.clone() };
    }

    let best: { island: IslandDef; landingPos: THREE.Vector3; dist: number } | null = null;
    for (const isl of this.islands) {
      const dx = boatPos.x - isl.center.x;
      const dz = boatPos.z - isl.center.z;
      const dist = Math.hypot(dx, dz);
      if (dist <= isl.radius + 30) {
        const dirX = dx / Math.max(0.01, dist);
        const dirZ = dz / Math.max(0.01, dist);
        const beachR = isl.radius * 0.78;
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
      if (boatPos.distanceTo(wt) < 25) return wt;
    }
    return null;
  }

  findNearbyNpc(pos: THREE.Vector3, maxDist = 5.5): StoryNpc | null {
    for (const npc of this.npcs) {
      if (pos.distanceTo(npc.position) <= maxDist) return npc;
    }
    return null;
  }

  findNearbyShop(pos: THREE.Vector3, maxDist = 7.5): HarborShopPoint | null {
    for (const s of this.shopPoints) {
      if (pos.distanceTo(s.position) <= maxDist) return s;
    }
    return null;
  }

  findNearestGrappleAnchor(fromPos: THREE.Vector3, maxRange = 30): GrappleAnchor | null {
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

  findNearbyUnlitShrine(pos: THREE.Vector3, maxDist = 6.8): WindBeaconShrine | null {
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
    beamMat.opacity = 0.50;
    shrine.beamMesh.scale.set(1.3, 1.0, 1.3);
    (shrine.crystalMesh.material as THREE.MeshBasicMaterial).color.copy(PALETTE.runeCyan);
  }

  findNearbyClosedChest(pos: THREE.Vector3, maxDist = 4.6): TreasureChest | null {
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
      m.position.y = 2.55 + Math.sin(time * 3.5) * 0.16;
    }
    for (const npcActor of this.animatedNpcs) {
      npcActor.update(dt);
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

    this.group.add(new THREE.Mesh(buildIslandTerrainGeometry(tempDef), this.toonMaterial));

    const summitY = evalIslandHeight(tempDef, spec.center.x, spec.center.z);
    const shrinePos = spec.style === 'basalt'
      ? new THREE.Vector3(spec.center.x, summitY, spec.center.z + 18)
      : new THREE.Vector3(spec.center.x, summitY, spec.center.z);
    shrinePos.y = evalIslandHeight(tempDef, shrinePos.x, shrinePos.z);
    tempDef.shrine = this.createWindBeaconShrine(spec.id, spec.name, shrinePos);

    if (spec.style === 'atoll') {
      // Cozy Outset Village: wooden pier with smooth beach ramp, cottages, Elder Maren NPC, Outfitter Shop, curved palms!
      const pierOrigin = new THREE.Vector3(0, 0.25, 40);
      const pier = createWoodenPier(this.toonMaterial, 16);
      pier.position.copy(pierOrigin);
      this.group.add(pier);
      const beachMeetY = evalIslandHeight(tempDef, 0, 44);
      this.elevatedDecks.push({
        center: new THREE.Vector3(0, 0, 34),
        halfWidth: 2.15,
        halfDepth: 10.2,
        topY: 1.25,
        rampStartZ: 39.5,
        rampEndZ: 44.0,
        rampEndY: beachMeetY,
      });

      // Elder Maren standing cleanly on the wooden pier planks (rigged KayKit Mage!)
      const elderPos = new THREE.Vector3(0.3, 1.25, 38.0);
      const elderGroup = new THREE.Group();
      elderGroup.position.copy(elderPos);
      elderGroup.rotation.y = Math.PI;
      const elderActor = this.assets.createAnimatedActor('elder', 1.95);
      if (elderActor) {
        elderGroup.add(elderActor.root);
        this.animatedNpcs.push(elderActor);
      } else {
        elderGroup.add(createNpcMesh(this.toonMaterial, PALETTE.oceanDeep, PALETTE.sailCrimson));
      }
      const elderMarker = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 0),
        new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }),
      );
      elderMarker.position.y = 2.55;
      elderGroup.add(elderMarker);
      this.npcMarkers.push(elderMarker);
      this.group.add(elderGroup);
      this.npcs.push({ id: 'elder-maren', name: 'Elder Maren', position: elderPos, mesh: elderGroup });
      this.colliders.add('npc-elder-maren', elderPos.x, elderPos.z, 0.58, elderPos.y - 0.5, elderPos.y + 2.2);

      // Studio-quality KayKit Medieval Cottages & Lighthouse Tower framing Outset Village!
      const cot1Pos = new THREE.Vector3(-13.5, evalIslandHeight(tempDef, -13.5, 52) - 0.15, 52);
      const cot1 = this.assets.createStaticProp('home_red', 7.4, true) ?? createOutsetCottage(this.toonMaterial, PALETTE.sailCrimson);
      cot1.position.copy(cot1Pos);
      cot1.rotation.y = 2.6;
      this.group.add(cot1);
      this.colliders.add('outset-cottage-red', cot1Pos.x, cot1Pos.z, 3.35, cot1Pos.y - 1, cot1Pos.y + 6.8);

      const cot2Pos = new THREE.Vector3(14.5, evalIslandHeight(tempDef, 14.5, 54) - 0.15, 54);
      const cot2 = this.assets.createStaticProp('home_blue', 7.2, true) ?? createOutsetCottage(this.toonMaterial, PALETTE.oceanMid);
      cot2.position.copy(cot2Pos);
      cot2.rotation.y = -2.5;
      this.group.add(cot2);
      this.colliders.add('outset-cottage-blue', cot2Pos.x, cot2Pos.z, 3.25, cot2Pos.y - 1, cot2Pos.y + 6.6);

      // Outset Cliffside Watchtower / Lighthouse
      const lhPos = new THREE.Vector3(16, evalIslandHeight(tempDef, 16, 86) - 0.2, 86);
      const lh = this.assets.createStaticProp('tower', 12.5, true);
      if (lh) {
        lh.position.copy(lhPos);
        this.group.add(lh);
        this.colliders.add('outset-lighthouse', lhPos.x, lhPos.z, 3.0, lhPos.y - 1, lhPos.y + 12.0);
      }

      // Harbor Outfitter Stall right by the village beach
      this.addHarborShopStall(spec.id, spec.name, new THREE.Vector3(-9, evalIslandHeight(tempDef, -9, 44), 44), 2.8);

      this.addSculptedPalms(tempDef, 9);
      this.addSculptedRuinArch(new THREE.Vector3(0, evalIslandHeight(tempDef, 0, 62), 62), 0);
      this.addGrappleAnchor(`${spec.id}-g1`, new THREE.Vector3(13, summitY - 3.6, 68));
      this.addGrappleAnchor(`${spec.id}-g2`, new THREE.Vector3(-9, summitY + 2.8, 76));
      this.addWindUpdraft(new THREE.Vector3(19, evalIslandHeight(tempDef, 19, 72), 72), 5.8, 22, 16);
      this.addTreasureChest(`${spec.id}-chest`, new THREE.Vector3(-16, evalIslandHeight(tempDef, -16, 92), 92), 150, 'Outset Family Heirloom (+150G)');
    } else if (spec.style === 'basalt') {
      // Dragonroost Spire: Volcanic grapple rings + 4 arena pillars + twin thermal updrafts
      const ringAngles = [-2.5, -1.75, -0.95, -0.25];
      ringAngles.forEach((ang, idx) => {
        const r = spec.radius * (0.60 - idx * 0.12);
        const gx = spec.center.x + Math.cos(ang) * r;
        const gz = spec.center.z + Math.sin(ang) * r;
        this.addGrappleAnchor(`${spec.id}-g${idx}`, new THREE.Vector3(gx, evalIslandHeight(tempDef, gx, gz) + 3.4, gz));
      });
      this.addWindUpdraft(new THREE.Vector3(spec.center.x - 24, evalIslandHeight(tempDef, spec.center.x - 24, spec.center.z - 18), spec.center.z - 18), 6.2, 34, 18);
      this.addWindUpdraft(new THREE.Vector3(spec.center.x + 20, evalIslandHeight(tempDef, spec.center.x + 20, spec.center.z + 12), spec.center.z + 12), 5.8, 30, 17);
      this.addSculptedRuinArch(new THREE.Vector3(spec.center.x, summitY, spec.center.z - 14), 0.25, 1.3);
      this.addTreasureChest(`${spec.id}-chest`, new THREE.Vector3(spec.center.x + 14, evalIslandHeight(tempDef, spec.center.x + 14, spec.center.z - 8), spec.center.z - 8), 240, 'Dragon Crest (+240G)');
    } else {
      // Sunken Temple Arch: Monumental fluted stone arches & curved palms
      this.addSculptedPalms(tempDef, 6);
      this.addSculptedRuinArch(new THREE.Vector3(spec.center.x + 20, 1.5, spec.center.z - 22), -0.7, 1.85);
      this.addSculptedRuinArch(new THREE.Vector3(spec.center.x - 16, evalIslandHeight(tempDef, spec.center.x - 16, spec.center.z - 10), spec.center.z - 10), 0.5, 1.35);
      this.addGrappleAnchor(`${spec.id}-g1`, new THREE.Vector3(spec.center.x + 14, evalIslandHeight(tempDef, spec.center.x + 14, spec.center.z - 14) + 4.0, spec.center.z - 14));
      this.addGrappleAnchor(`${spec.id}-g2`, new THREE.Vector3(spec.center.x - 6, summitY + 3.0, spec.center.z + 8));
      this.addWindUpdraft(new THREE.Vector3(spec.center.x + 16, evalIslandHeight(tempDef, spec.center.x + 16, spec.center.z + 14), spec.center.z + 14), 5.8, 26, 17);
      this.addTreasureChest(`${spec.id}-chest`, new THREE.Vector3(spec.center.x - 14, evalIslandHeight(tempDef, spec.center.x - 14, spec.center.z + 12), spec.center.z + 12), 200, 'Tide Ruby (+200G)');
    }

    this.islands.push(tempDef);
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
    this.group.add(tower);

    this.elevatedDecks.push({ center: pos.clone(), halfWidth: 6.1, halfDepth: 6.1, topY: deckY });
    this.addGrappleAnchor(`watchtower-g-${idx}`, new THREE.Vector3(pos.x + 5.6, deckY + 2.6, pos.z - 5.2));
    this.addTreasureChest(`watchtower-chest-${idx}`, new THREE.Vector3(pos.x - 2.2, deckY, pos.z + 2.2), 240, 'Pirate Hoard (+240G)');
  }

  private addHarborShopStall(islandId: string, islandName: string, pos: THREE.Vector3, yaw: number): void {
    const stall = new THREE.Group();
    stall.position.copy(pos);
    stall.rotation.y = yaw;

    const marketProp = this.assets.createStaticProp('market', 5.2, true);
    if (marketProp) {
      stall.add(marketProp);
    } else {
      const parts: THREE.BufferGeometry[] = [];
      const counter = new THREE.BoxGeometry(4.0, 1.2, 1.8); counter.translate(0, 0.6, 0);
      const awning = new THREE.BoxGeometry(4.6, 0.28, 2.6); awning.rotateX(0.18); awning.translate(0, 3.2, 0.1);
      parts.push(colorizeGeometry(counter, PALETTE.hullCedar), colorizeGeometry(awning, PALETTE.sailCrimson));
      stall.add(new THREE.Mesh(mergeColoredGeometries(parts), this.toonMaterial));
    }

    const keeperActor = this.assets.createAnimatedActor('elder', 1.8);
    if (keeperActor) {
      keeperActor.root.position.set(0, 0, 1.5);
      stall.add(keeperActor.root);
      this.animatedNpcs.push(keeperActor);
    }

    this.group.add(stall);
    this.shopPoints.push({ islandId, islandName, position: pos.clone() });
    this.colliders.add(`shop-${islandId}`, pos.x, pos.z, 2.35, pos.y - 1, pos.y + 4.8);
  }

  private createWindBeaconShrine(islandId: string, islandName: string, pos: THREE.Vector3): WindBeaconShrine {
    const shrineGroup = new THREE.Group();
    shrineGroup.position.copy(pos);

    const parts: THREE.BufferGeometry[] = [];
    const step1 = new THREE.CylinderGeometry(3.2, 3.6, 0.7, 8); step1.translate(0, 0.35, 0);
    const step2 = new THREE.CylinderGeometry(2.2, 2.6, 0.7, 8); step2.translate(0, 1.0, 0);
    const obelisk = new THREE.CylinderGeometry(0.85, 1.35, 3.8, 6); obelisk.translate(0, 3.0, 0);
    parts.push(
      colorizeGeometry(step1, PALETTE.ruinStone),
      colorizeGeometry(step2, PALETTE.ruinStone),
      colorizeGeometry(obelisk, PALETTE.ruinStone),
    );
    shrineGroup.add(new THREE.Mesh(mergeColoredGeometries(parts), this.toonMaterial));

    const crystalMesh = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }));
    crystalMesh.position.y = 6.3;
    this.beaconCrystals.push(crystalMesh);

    const beamMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 1.15, 200, 10, 1, true),
      new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }),
    );
    beamMesh.position.y = 102;
    shrineGroup.add(crystalMesh, beamMesh);
    this.group.add(shrineGroup);
    this.colliders.add(`shrine-${islandId}`, pos.x, pos.z, 2.45, pos.y - 1, pos.y + 5.8);

    return { islandId, islandName, position: pos.clone(), ignited: false, beamMesh, crystalMesh };
  }

  private addGrappleAnchor(id: string, pos: THREE.Vector3): void {
    const g = new THREE.Group();
    g.position.copy(pos);
    const post = new THREE.Mesh(colorizeGeometry(new THREE.CylinderGeometry(0.24, 0.32, 3.2, 7), PALETTE.ruinStone), this.toonMaterial);
    post.position.y = -1.4;
    const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.22, 8, 16), new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }));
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
    const glbChest = this.assets.createStaticProp('chest_gold', 1.45, true);
    if (glbChest) {
      root.add(glbChest);
      root.add(lidPivot);
    } else {
      const body = new THREE.Mesh(colorizeGeometry(new THREE.BoxGeometry(1.75, 0.95, 1.15), PALETTE.hullCedar), this.toonMaterial);
      body.position.y = 0.48;
      lidPivot.position.set(0, 0.96, -0.58);
      const lidGeom = new THREE.CylinderGeometry(0.58, 0.58, 1.78, 8, 1, false, 0, Math.PI);
      lidGeom.rotateZ(Math.PI * 0.5);
      const lid = new THREE.Mesh(colorizeGeometry(lidGeom, PALETTE.sailCrimson), this.toonMaterial);
      lid.position.set(0, 0, 0.58);
      lidPivot.add(lid);
      root.add(body, lidPivot);
    }

    const glowMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold, transparent: true, opacity: 0.78 }));
    glowMesh.position.y = 2.05;
    root.add(glowMesh);
    this.group.add(root);
    this.chests.push({ id, position: pos.clone(), rewardGold, rewardLabel, opened: false, lidPivot, glowMesh });
    this.colliders.add(`chest-${id}`, pos.x, pos.z, 0.92, pos.y - 0.5, pos.y + 1.5);
  }

  private addSculptedRuinArch(pos: THREE.Vector3, yaw: number, scale = 1): void {
    // Register solid colliders for left & right arch pillars while keeping the center archway open to walk through!
    const colOffset = 3.05 * scale;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    this.colliders.add(
      `arch-L-${pos.x.toFixed(0)}-${pos.z.toFixed(0)}`,
      pos.x - cosY * colOffset,
      pos.z + sinY * colOffset,
      0.85 * scale,
      pos.y - 1,
      pos.y + 7.4 * scale,
    );
    this.colliders.add(
      `arch-R-${pos.x.toFixed(0)}-${pos.z.toFixed(0)}`,
      pos.x + cosY * colOffset,
      pos.z - sinY * colOffset,
      0.85 * scale,
      pos.y - 1,
      pos.y + 7.4 * scale,
    );

    const glbArch = this.assets.createStaticProp('arch', 7.8 * scale, true);
    if (glbArch) {
      glbArch.position.copy(pos);
      glbArch.rotation.y = yaw;
      this.group.add(glbArch);

      const torchL = this.assets.createStaticProp('torch', 2.4 * scale, false);
      if (torchL) {
        torchL.position.copy(pos).add(new THREE.Vector3(Math.cos(yaw) * 3.8 * scale, 0, -Math.sin(yaw) * 3.8 * scale));
        this.group.add(torchL);
      }
      return;
    }

    const parts: THREE.BufferGeometry[] = [];
    const colL = new THREE.CylinderGeometry(0.62, 0.76, 7.6, 8); colL.translate(-3.2, 3.6, 0);
    const colR = new THREE.CylinderGeometry(0.62, 0.76, 7.6, 8); colR.translate(3.2, 3.6, 0);
    const lintel = new THREE.BoxGeometry(8.6, 1.3, 1.7); lintel.translate(0, 7.4, 0);
    const cap = new THREE.BoxGeometry(9.2, 0.45, 2.0); cap.translate(0, 8.2, 0);
    parts.push(
      colorizeGeometry(colL, PALETTE.ruinStone),
      colorizeGeometry(colR, PALETTE.ruinStone),
      colorizeGeometry(lintel, PALETTE.ruinStone),
      colorizeGeometry(cap, PALETTE.sailCream),
    );
    const arch = new THREE.Mesh(mergeColoredGeometries(parts), this.toonMaterial);
    arch.position.copy(pos);
    arch.rotation.y = yaw;
    arch.scale.setScalar(scale);
    this.group.add(arch);
  }

  private addSculptedPalms(isl: IslandDef, count: number): void {
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + isl.seed;
      const r = isl.radius * (0.56 + (i % 3) * 0.08);
      const px = isl.center.x + Math.cos(ang) * r;
      const pz = isl.center.z + Math.sin(ang) * r;
      // Keep southern village pier corridor clear on Outset Cove
      if (isl.id === 'outset-cove' && Math.abs(px) < 9 && pz < 62) continue;
      const py = evalIslandHeight(isl, px, pz);
      if (py < 1.1) continue;

      const palm = createSculptedPalmTree(this.toonMaterial, 0.92 + (i % 3) * 0.16);
      palm.position.set(px, py - 0.25, pz);
      palm.rotation.y = ang;
      this.group.add(palm);
      this.colliders.add(`palm-${isl.id}-${i}`, px, pz, 0.45, py - 1, py + 7.2);
    }
  }
}

export function evalIslandHeight(isl: IslandDef, x: number, z: number): number {
  const dx = x - isl.center.x;
  const dz = z - isl.center.z;
  const dist = Math.hypot(dx, dz);
  const angle = Math.atan2(dz, dx);

  const organicRad = isl.radius * (1 + 0.09 * Math.sin(angle * 3 + isl.seed) + 0.04 * Math.cos(angle * 5 - isl.seed * 1.7));
  const norm = dist / organicRad;
  if (norm >= 1.18) return -5;
  if (norm >= 1.0) return -5 * ((norm - 1.0) / 0.18);

  const baseProfile = Math.max(0, 1 - norm * norm);
  let raw = Math.pow(baseProfile, isl.style === 'basalt' ? 0.70 : 0.95) * isl.peakHeight;

  if (isl.style === 'basalt') {
    if (norm < 0.50) {
      raw = isl.peakHeight * 0.84; // Flat volcanic summit arena for Tempest Construct!
    } else {
      const step = 4.2;
      const band = Math.floor(raw / step);
      const frac = (raw % step) / step;
      raw = (band + smoothstep(0.66, 0.95, frac)) * step;
    }
  } else if (isl.style === 'arch') {
    const step = 3.5;
    const band = Math.floor(raw / step);
    const frac = (raw % step) / step;
    raw = (band + smoothstep(0.56, 0.92, frac)) * step;
  } else {
    // Outset Cove: wide flat sunlit village beach on south side + gentle hilltop
    if (z < isl.center.z - 22 && norm > 0.52) {
      raw = Math.min(raw, 1.85);
    }
    if (norm < 0.24) raw = Math.max(raw, isl.peakHeight * 0.92);
  }

  return raw + 0.45;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function buildIslandTerrainGeometry(isl: IslandDef): THREE.BufferGeometry {
  const segs = 46;
  const extent = (isl.radius + 10) * 2;
  const plane = new THREE.PlaneGeometry(extent, extent, segs, segs);
  plane.rotateX(-Math.PI / 2);

  const pos = plane.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const wx = pos.getX(i) + isl.center.x;
    const wz = pos.getZ(i) + isl.center.z;
    pos.setXYZ(i, wx, evalIslandHeight(isl, wx, wz), wz);
  }

  const nonIdx = plane.toNonIndexed();
  nonIdx.computeVertexNormals();
  const pAttr = nonIdx.getAttribute('position');
  const nAttr = nonIdx.getAttribute('normal');
  const colors = new Float32Array(pAttr.count * 3);

  for (let i = 0; i < pAttr.count; i++) {
    const y = pAttr.getY(i);
    const ny = nAttr.getY(i);
    let col: THREE.Color;
    if (y < 2.4) col = PALETTE.sandWarm;
    else if (ny < 0.72) col = isl.style === 'basalt' ? PALETTE.basaltDark : PALETTE.rockSlate;
    else if (isl.style === 'arch' && y > 13.5) col = PALETTE.ruinStone;
    else col = y > 11.5 ? PALETTE.grassBright : PALETTE.grassLush;

    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }

  nonIdx.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return nonIdx;
}

export function makeColoredBox(w: number, h: number, d: number, col: THREE.Color): THREE.BufferGeometry {
  return colorizeGeometry(new THREE.BoxGeometry(w, h, d), col);
}
