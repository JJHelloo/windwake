import * as THREE from 'three';
import { PALETTE } from '../core/palette';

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

export interface IslandDef {
  id: string;
  name: string;
  subtitle: string;
  center: THREE.Vector3;
  radius: number;
  peakHeight: number;
  style: 'atoll' | 'basalt' | 'arch' | 'forest' | 'windmill' | 'citadel' | 'starlight';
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
}

export interface IslandWorldResult {
  height: number;
  onLand: boolean;
  island: IslandDef | null;
}

/**
 * Great Sea Archipelago — 7 distinct named Wind-Waker-scale islands + 3 Pirate Sea Watchtowers:
 * 1. Outset Haven (Home cove, lighthouse, Harbor Upgrade Shop)
 * 2. Dragonroost Spire (Volcanic terraced cliffs, 4 grapple rings, updrafts)
 * 3. Sunken Temple Arch (Half-submerged monument arches & colonnade)
 * 4. Emerald Forest Isle (Lush canopy & Great Sacred Tree summit)
 * 5. Windfall Windmill Town (Spinning windmills, cliff bazaar & Upgrade Shop)
 * 6. Starlight Atoll (Distant monolith sanctuary & high-value hoard)
 * 7. Tempest Citadel (Volcanic mini-dungeon arena & Tempest Construct Boss!)
 */
export class IslandWorld {
  public readonly group = new THREE.Group();
  public readonly islands: IslandDef[] = [];
  public readonly grappleAnchors: GrappleAnchor[] = [];
  public readonly updrafts: WindUpdraft[] = [];
  public readonly chests: TreasureChest[] = [];
  public readonly elevatedDecks: ElevatedDeck[] = [];
  public readonly shopPoints: HarborShopPoint[] = [];
  public readonly watchtowerPositions: THREE.Vector3[] = [
    new THREE.Vector3(-68, 0, 128),
    new THREE.Vector3(245, 0, 45),
    new THREE.Vector3(-230, 0, -90),
  ];

  private readonly beaconCrystals: THREE.Mesh[] = [];
  private readonly windmillRotors: THREE.Group[] = [];
  private readonly updraftRings: { ring: THREE.Mesh; baseY: number; height: number; phase: number }[] = [];

  constructor(private readonly toonMaterial: THREE.Material) {
    this.buildIsland({
      id: 'outset-haven',
      name: 'Outset Haven',
      subtitle: 'Home Cove & Harbor Shop',
      center: new THREE.Vector3(24, 0, 108),
      radius: 46,
      peakHeight: 16.5,
      style: 'atoll',
      seed: 1.3,
      dockOffset: new THREE.Vector3(0, 0, -50),
      beachOffset: new THREE.Vector3(0, 0, -35),
    });

    this.buildIsland({
      id: 'dragonroost-spire',
      name: 'Dragonroost Spire',
      subtitle: 'Volcanic Grapple Cliffs',
      center: new THREE.Vector3(195, 0, 225),
      radius: 54,
      peakHeight: 33.0,
      style: 'basalt',
      seed: 2.9,
      dockOffset: new THREE.Vector3(-44, 0, -36),
      beachOffset: new THREE.Vector3(-32, 0, -25),
    });

    this.buildIsland({
      id: 'sunken-arch',
      name: 'Sunken Temple Arch',
      subtitle: 'Flooded Ancient Colonnade',
      center: new THREE.Vector3(-170, 0, 225),
      radius: 50,
      peakHeight: 20.5,
      style: 'arch',
      seed: 4.7,
      dockOffset: new THREE.Vector3(38, 0, -38),
      beachOffset: new THREE.Vector3(27, 0, -27),
    });

    this.buildIsland({
      id: 'windfall-town',
      name: 'Windfall Isle',
      subtitle: 'Windmill Cliff & Bazaar',
      center: new THREE.Vector3(275, 0, -110),
      radius: 52,
      peakHeight: 24.0,
      style: 'windmill',
      seed: 6.2,
      dockOffset: new THREE.Vector3(-46, 0, 24),
      beachOffset: new THREE.Vector3(-34, 0, 18),
    });

    this.buildIsland({
      id: 'emerald-forest',
      name: 'Emerald Forest Isle',
      subtitle: 'Sacred Canopy & Updrafts',
      center: new THREE.Vector3(-250, 0, -185),
      radius: 56,
      peakHeight: 25.0,
      style: 'forest',
      seed: 8.4,
      dockOffset: new THREE.Vector3(44, 0, 38),
      beachOffset: new THREE.Vector3(32, 0, 27),
    });

    this.buildIsland({
      id: 'starlight-atoll',
      name: 'Starlight Atoll',
      subtitle: 'Monolith Ring Sanctuary',
      center: new THREE.Vector3(45, 0, -310),
      radius: 44,
      peakHeight: 15.0,
      style: 'starlight',
      seed: 10.1,
      dockOffset: new THREE.Vector3(0, 0, 48),
      beachOffset: new THREE.Vector3(0, 0, 34),
    });

    this.buildIsland({
      id: 'tempest-citadel',
      name: 'Tempest Citadel',
      subtitle: 'Vault of the Gale · Boss Arena',
      center: new THREE.Vector3(-195, 0, 430),
      radius: 60,
      peakHeight: 28.0,
      style: 'citadel',
      seed: 12.6,
      dockOffset: new THREE.Vector3(42, 0, -48),
      beachOffset: new THREE.Vector3(30, 0, -35),
    });

    this.watchtowerPositions.forEach((pos, idx) => this.buildPirateWatchtower(pos, idx));
  }

  get citadelIsland(): IslandDef {
    return this.islands.find((i) => i.id === 'tempest-citadel') ?? this.islands[0];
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
        if (deck.topY > bestHeight) bestHeight = deck.topY;
      }
    }

    return { height: bestHeight, onLand: bestHeight > 0.15, island: bestHeight > 0.15 ? bestIsland : null };
  }

  resolveBoatCollision(boatPos: THREE.Vector3, boatVel: THREE.Vector3): void {
    for (const isl of this.islands) {
      const dx = boatPos.x - isl.center.x;
      const dz = boatPos.z - isl.center.z;
      const dist = Math.hypot(dx, dz);
      const minBoatDist = isl.radius * 0.84;
      if (dist < minBoatDist && dist > 0.01) {
        const nx = dx / dist;
        const nz = dz / dist;
        boatPos.x = isl.center.x + nx * minBoatDist;
        boatPos.z = isl.center.z + nz * minBoatDist;
        const inward = boatVel.x * nx + boatVel.z * nz;
        if (inward < 0) {
          boatVel.x -= nx * inward * 1.15;
          boatVel.z -= nz * inward * 1.15;
        }
      }
    }

    for (const wt of this.watchtowerPositions) {
      const tdx = boatPos.x - wt.x;
      const tdz = boatPos.z - wt.z;
      const tDist = Math.hypot(tdx, tdz);
      if (tDist < 9.5 && tDist > 0.01) {
        const nx = tdx / tDist;
        const nz = tdz / tDist;
        boatPos.x = wt.x + nx * 9.5;
        boatPos.z = wt.z + nz * 9.5;
        const inward = boatVel.x * nx + boatVel.z * nz;
        if (inward < 0) {
          boatVel.x -= nx * inward * 1.1;
          boatVel.z -= nz * inward * 1.1;
        }
      }
    }
  }

  findDisembarkCandidate(boatPos: THREE.Vector3): { island: IslandDef; landingPos: THREE.Vector3 } | null {
    let best: { island: IslandDef; landingPos: THREE.Vector3; dist: number } | null = null;
    for (const isl of this.islands) {
      const dx = boatPos.x - isl.center.x;
      const dz = boatPos.z - isl.center.z;
      const dist = Math.hypot(dx, dz);
      if (dist <= isl.radius + 26) {
        const dirX = dx / Math.max(0.01, dist);
        const dirZ = dz / Math.max(0.01, dist);
        const beachR = isl.radius * 0.72;
        const lx = isl.center.x + dirX * beachR;
        const lz = isl.center.z + dirZ * beachR;
        const ly = Math.max(1.2, evalIslandHeight(isl, lx, lz) + 0.25);
        if (!best || dist < best.dist) {
          best = { island: isl, landingPos: new THREE.Vector3(lx, ly, lz), dist };
        }
      }
    }
    return best ? { island: best.island, landingPos: best.landingPos } : null;
  }

  findNearbyWatchtower(boatPos: THREE.Vector3): THREE.Vector3 | null {
    for (const wt of this.watchtowerPositions) {
      if (boatPos.distanceTo(wt) < 24) return wt;
    }
    return null;
  }

  findNearbyShop(pos: THREE.Vector3, maxDist = 8.5): HarborShopPoint | null {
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
    beamMat.opacity = 0.52;
    shrine.beamMesh.scale.set(1.35, 1.0, 1.35);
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

  update(time: number, dt: number, windSpeed = 12): void {
    for (const c of this.beaconCrystals) {
      c.rotation.y += dt * 1.4;
      c.position.y += Math.sin(time * 2.8 + c.position.x) * dt * 0.22;
    }
    for (const a of this.grappleAnchors) {
      a.ringMesh.rotation.y += dt * 1.9;
    }
    for (const rotor of this.windmillRotors) {
      rotor.rotation.z -= dt * (0.65 + windSpeed * 0.08);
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
    const shrinePos = spec.style === 'citadel'
      ? new THREE.Vector3(spec.center.x, summitY, spec.center.z + 22)
      : new THREE.Vector3(spec.center.x, summitY, spec.center.z);
    shrinePos.y = evalIslandHeight(tempDef, shrinePos.x, shrinePos.z);
    tempDef.shrine = this.createWindBeaconShrine(spec.id, spec.name, shrinePos);

    if (spec.style === 'atoll') {
      this.addPalmTrees(tempDef, 7);
      this.addRuinArch(new THREE.Vector3(spec.center.x, evalIslandHeight(tempDef, spec.center.x, spec.center.z - 22), spec.center.z - 22), 0);
      this.addHarborShopStall(spec.id, spec.name, new THREE.Vector3(spec.center.x - 10, evalIslandHeight(tempDef, spec.center.x - 10, spec.center.z - 28), spec.center.z - 28), 0.3);
      this.addGrappleAnchor(`${spec.id}-g1`, new THREE.Vector3(spec.center.x + 12, summitY - 4.2, spec.center.z - 16));
      this.addGrappleAnchor(`${spec.id}-g2`, new THREE.Vector3(spec.center.x - 8, summitY + 2.8, spec.center.z - 6));
      this.addWindUpdraft(new THREE.Vector3(spec.center.x + 19, evalIslandHeight(tempDef, spec.center.x + 19, spec.center.z - 12), spec.center.z - 12), 5.5, 22, 16);
      this.addTreasureChest(`${spec.id}-chest`, new THREE.Vector3(spec.center.x - 16, evalIslandHeight(tempDef, spec.center.x - 16, spec.center.z + 10), spec.center.z + 10), 120, 'Sunlit Relic (+120G)');
    } else if (spec.style === 'basalt') {
      const ringAngles = [-2.4, -1.7, -0.9, -0.2];
      ringAngles.forEach((ang, idx) => {
        const r = spec.radius * (0.58 - idx * 0.13);
        const gx = spec.center.x + Math.cos(ang) * r;
        const gz = spec.center.z + Math.sin(ang) * r;
        this.addGrappleAnchor(`${spec.id}-g${idx}`, new THREE.Vector3(gx, evalIslandHeight(tempDef, gx, gz) + 3.4, gz));
      });
      this.addWindUpdraft(new THREE.Vector3(spec.center.x - 24, evalIslandHeight(tempDef, spec.center.x - 24, spec.center.z - 16), spec.center.z - 16), 6.2, 34, 18);
      this.addWindUpdraft(new THREE.Vector3(spec.center.x + 18, evalIslandHeight(tempDef, spec.center.x + 18, spec.center.z + 14), spec.center.z + 14), 5.8, 30, 17);
      this.addRuinArch(new THREE.Vector3(spec.center.x, summitY, spec.center.z - 8), 0.4);
      this.addTreasureChest(`${spec.id}-chest`, new THREE.Vector3(spec.center.x + 11, evalIslandHeight(tempDef, spec.center.x + 11, spec.center.z - 6), spec.center.z - 6), 200, 'Dragon Crest (+200G)');
    } else if (spec.style === 'arch') {
      this.addPalmTrees(tempDef, 4);
      this.addRuinArch(new THREE.Vector3(spec.center.x + 22, 1.5, spec.center.z - 24), -0.7, 1.85);
      this.addRuinArch(new THREE.Vector3(spec.center.x - 18, evalIslandHeight(tempDef, spec.center.x - 18, spec.center.z - 12), spec.center.z - 12), 0.5, 1.35);
      this.addGrappleAnchor(`${spec.id}-g1`, new THREE.Vector3(spec.center.x + 14, evalIslandHeight(tempDef, spec.center.x + 14, spec.center.z - 14) + 4.2, spec.center.z - 14));
      this.addGrappleAnchor(`${spec.id}-g2`, new THREE.Vector3(spec.center.x - 6, summitY + 3.0, spec.center.z + 8));
      this.addWindUpdraft(new THREE.Vector3(spec.center.x + 15, evalIslandHeight(tempDef, spec.center.x + 15, spec.center.z + 15), spec.center.z + 15), 5.8, 26, 17);
      this.addTreasureChest(`${spec.id}-chest`, new THREE.Vector3(spec.center.x - 14, evalIslandHeight(tempDef, spec.center.x - 14, spec.center.z + 12), spec.center.z + 12), 180, 'Tide Ruby (+180G)');
    } else if (spec.style === 'windmill') {
      // Windfall Isle: Iconic spinning lighthouse windmill + colorful village cottages + Bazaar Shop!
      this.addWindmillTower(new THREE.Vector3(spec.center.x + 10, evalIslandHeight(tempDef, spec.center.x + 10, spec.center.z - 8), spec.center.z - 8));
      this.addWindmillTower(new THREE.Vector3(spec.center.x - 16, evalIslandHeight(tempDef, spec.center.x - 16, spec.center.z + 10), spec.center.z + 10), 0.78);
      this.addHarborShopStall(spec.id, spec.name, new THREE.Vector3(spec.center.x - 24, evalIslandHeight(tempDef, spec.center.x - 24, spec.center.z + 10), spec.center.z + 10), -1.1);
      this.addGrappleAnchor(`${spec.id}-g1`, new THREE.Vector3(spec.center.x - 14, evalIslandHeight(tempDef, spec.center.x - 14, spec.center.z - 12) + 4.5, spec.center.z - 12));
      this.addGrappleAnchor(`${spec.id}-g2`, new THREE.Vector3(spec.center.x + 6, summitY + 3.5, spec.center.z + 8));
      this.addWindUpdraft(new THREE.Vector3(spec.center.x + 22, evalIslandHeight(tempDef, spec.center.x + 22, spec.center.z + 12), spec.center.z + 12), 6.0, 28, 17);
      this.addTreasureChest(`${spec.id}-chest`, new THREE.Vector3(spec.center.x + 16, evalIslandHeight(tempDef, spec.center.x + 16, spec.center.z + 14), spec.center.z + 14), 220, 'Windfall Emerald (+220G)');
    } else if (spec.style === 'forest') {
      // Emerald Forest Isle: Giant Sacred Tree canopy + lush woods + glide updrafts
      this.addGiantSacredTree(new THREE.Vector3(spec.center.x - 10, evalIslandHeight(tempDef, spec.center.x - 10, spec.center.z - 8), spec.center.z - 8));
      this.addPalmTrees(tempDef, 10);
      this.addGrappleAnchor(`${spec.id}-g1`, new THREE.Vector3(spec.center.x + 18, evalIslandHeight(tempDef, spec.center.x + 18, spec.center.z + 14) + 5.0, spec.center.z + 14));
      this.addGrappleAnchor(`${spec.id}-g2`, new THREE.Vector3(spec.center.x - 4, summitY + 3.2, spec.center.z + 10));
      this.addWindUpdraft(new THREE.Vector3(spec.center.x + 14, evalIslandHeight(tempDef, spec.center.x + 14, spec.center.z - 18), spec.center.z - 18), 6.5, 32, 18);
      this.addTreasureChest(`${spec.id}-chest`, new THREE.Vector3(spec.center.x - 18, evalIslandHeight(tempDef, spec.center.x - 18, spec.center.z + 12), spec.center.z + 12), 210, 'Forest Amber (+210G)');
    } else if (spec.style === 'starlight') {
      // Starlight Atoll: Ring of 6 glowing monolith pillars
      for (let m = 0; m < 6; m++) {
        const a = (m / 6) * Math.PI * 2;
        const mx = spec.center.x + Math.cos(a) * 18;
        const mz = spec.center.z + Math.sin(a) * 18;
        const my = evalIslandHeight(tempDef, mx, mz);
        const pillar = new THREE.Mesh(makeColoredBox(2.0, 9.5, 2.0, PALETTE.ruinStone), this.toonMaterial);
        pillar.position.set(mx, my + 4.5, mz);
        this.group.add(pillar);
        if (m % 2 === 0) this.addGrappleAnchor(`${spec.id}-g${m}`, new THREE.Vector3(mx, my + 9.5, mz));
      }
      this.addWindUpdraft(new THREE.Vector3(spec.center.x + 12, evalIslandHeight(tempDef, spec.center.x + 12, spec.center.z + 20), spec.center.z + 20), 5.5, 24, 16);
      this.addTreasureChest(`${spec.id}-chest`, new THREE.Vector3(spec.center.x, evalIslandHeight(tempDef, spec.center.x, spec.center.z + 12), spec.center.z + 12), 280, 'Starlight Sapphire (+280G)');
    } else if (spec.style === 'citadel') {
      // Tempest Citadel: Flat monumental boss arena ringed by 4 towering grapple pillars & updrafts!
      for (let c = 0; c < 4; c++) {
        const a = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
        const px = spec.center.x + Math.cos(a) * 24;
        const pz = spec.center.z + Math.sin(a) * 24;
        const py = evalIslandHeight(tempDef, px, pz);
        const col = new THREE.Mesh(makeColoredBox(3.0, 14.0, 3.0, PALETTE.basaltDark), this.toonMaterial);
        col.position.set(px, py + 6.5, pz);
        this.group.add(col);
        this.addGrappleAnchor(`${spec.id}-g${c}`, new THREE.Vector3(px, py + 12.2, pz));
      }
      this.addWindUpdraft(new THREE.Vector3(spec.center.x + 26, evalIslandHeight(tempDef, spec.center.x + 26, spec.center.z - 18), spec.center.z - 18), 6.5, 34, 19);
      this.addWindUpdraft(new THREE.Vector3(spec.center.x - 26, evalIslandHeight(tempDef, spec.center.x - 26, spec.center.z - 18), spec.center.z - 18), 6.5, 34, 19);
      this.addTreasureChest(`${spec.id}-chest`, new THREE.Vector3(spec.center.x - 14, evalIslandHeight(tempDef, spec.center.x - 14, spec.center.z + 18), spec.center.z + 18), 350, 'Tempest Crown (+350G)');
    }

    this.islands.push(tempDef);
  }

  private buildPirateWatchtower(pos: THREE.Vector3, idx: number): void {
    const deckY = 10.2;
    const towerGroup = new THREE.Group();
    towerGroup.position.set(pos.x, 0, pos.z);

    const stiltGeom = makeColoredBox(0.95, 16, 0.95, PALETTE.hullKeel);
    for (const [ox, oz] of [[-4.5, -4.5], [4.5, -4.5], [-4.5, 4.5], [4.5, 4.5]]) {
      const leg = new THREE.Mesh(stiltGeom, this.toonMaterial);
      leg.position.set(ox, 4.0, oz);
      towerGroup.add(leg);
    }

    const deckMesh = new THREE.Mesh(makeColoredBox(12.2, 1.1, 12.2, PALETTE.woodTower), this.toonMaterial);
    deckMesh.position.set(0, deckY - 0.55, 0);
    towerGroup.add(deckMesh);

    const railGeom = makeColoredBox(12.4, 1.2, 0.6, PALETTE.hullCedar);
    const r1 = new THREE.Mesh(railGeom, this.toonMaterial); r1.position.set(0, deckY + 0.6, -5.8);
    const r2 = new THREE.Mesh(railGeom, this.toonMaterial); r2.position.set(0, deckY + 0.6, 5.8);
    const pole = new THREE.Mesh(makeColoredBox(0.35, 8.5, 0.35, PALETTE.hullTrim), this.toonMaterial);
    pole.position.set(-4.6, deckY + 4.2, -4.6);
    const flag = new THREE.Mesh(makeColoredBox(3.4, 1.8, 0.14, PALETTE.sailCrimson), this.toonMaterial);
    flag.position.set(-2.9, deckY + 7.2, -4.6);
    towerGroup.add(r1, r2, pole, flag);
    this.group.add(towerGroup);

    this.elevatedDecks.push({ center: pos.clone(), halfWidth: 6.1, halfDepth: 6.1, topY: deckY });
    this.addGrappleAnchor(`watchtower-g-${idx}`, new THREE.Vector3(pos.x + 5.6, deckY + 2.6, pos.z - 5.2));
    this.addTreasureChest(`watchtower-chest-${idx}`, new THREE.Vector3(pos.x - 2.2, deckY, pos.z + 2.2), 240, 'Pirate Hoard (+240G)');
  }

  private addHarborShopStall(islandId: string, islandName: string, pos: THREE.Vector3, yaw: number): void {
    const stall = new THREE.Group();
    stall.position.copy(pos);
    stall.rotation.y = yaw;

    const counter = new THREE.Mesh(makeColoredBox(4.2, 1.3, 2.0, PALETTE.hullCedar), this.toonMaterial);
    counter.position.y = 0.65;
    const awning = new THREE.Mesh(makeColoredBox(4.8, 0.35, 2.8, PALETTE.sailCrimson), this.toonMaterial);
    awning.position.set(0, 3.3, 0.1);
    awning.rotation.x = 0.18;
    const stripe = new THREE.Mesh(makeColoredBox(1.8, 0.38, 2.85, PALETTE.surgeGold), this.toonMaterial);
    stripe.position.set(0, 3.32, 0.1);
    stripe.rotation.x = 0.18;
    const postL = new THREE.Mesh(makeColoredBox(0.24, 3.2, 0.24, PALETTE.hullTrim), this.toonMaterial);
    postL.position.set(-1.9, 1.6, 0.8);
    const postR = new THREE.Mesh(makeColoredBox(0.24, 3.2, 0.24, PALETTE.hullTrim), this.toonMaterial);
    postR.position.set(1.9, 1.6, 0.8);
    // Friendly shopkeeper silhouette
    const keeper = new THREE.Mesh(makeColoredBox(0.65, 1.35, 0.55, PALETTE.oceanShallow), this.toonMaterial);
    keeper.position.set(0, 1.55, -0.35);
    const lantern = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }));
    lantern.position.set(0, 4.4, 0.2);

    stall.add(counter, awning, stripe, postL, postR, keeper, lantern);
    this.group.add(stall);
    this.shopPoints.push({ islandId, islandName, position: pos.clone() });
  }

  private addWindmillTower(pos: THREE.Vector3, yaw = 0): void {
    const tower = new THREE.Group();
    tower.position.copy(pos);
    tower.rotation.y = yaw;

    const body = new THREE.Mesh(makeColoredBox(4.4, 13.5, 4.4, PALETTE.sailCream), this.toonMaterial);
    body.position.y = 6.5;
    const roof = new THREE.Mesh(makeColoredBox(5.2, 2.2, 5.2, PALETTE.sailCrimson), this.toonMaterial);
    roof.position.y = 14.2;

    const rotor = new THREE.Group();
    rotor.position.set(0, 11.4, 2.45);
    const hub = new THREE.Mesh(makeColoredBox(0.9, 0.9, 0.9, PALETTE.surgeGold), this.toonMaterial);
    rotor.add(hub);
    for (let i = 0; i < 4; i++) {
      const bladePivot = new THREE.Group();
      bladePivot.rotation.z = (i * Math.PI) / 2;
      const spar = new THREE.Mesh(makeColoredBox(0.3, 6.2, 0.22, PALETTE.hullCedar), this.toonMaterial);
      spar.position.y = 3.1;
      const sail = new THREE.Mesh(makeColoredBox(1.55, 4.8, 0.12, PALETTE.sailCream), this.toonMaterial);
      sail.position.set(0.75, 3.4, 0.08);
      bladePivot.add(spar, sail);
      rotor.add(bladePivot);
    }

    tower.add(body, roof, rotor);
    this.group.add(tower);
    this.windmillRotors.push(rotor);
  }

  private addGiantSacredTree(pos: THREE.Vector3): void {
    const tree = new THREE.Group();
    tree.position.copy(pos);
    const trunk = new THREE.Mesh(makeColoredBox(5.8, 16.0, 5.8, PALETTE.hullCedar), this.toonMaterial);
    trunk.position.y = 7.5;
    const canopyA = new THREE.Mesh(makeColoredBox(18.0, 6.5, 18.0, PALETTE.grassLush), this.toonMaterial);
    canopyA.position.y = 16.5;
    const canopyB = new THREE.Mesh(makeColoredBox(13.0, 5.0, 13.0, PALETTE.grassBright), this.toonMaterial);
    canopyB.position.y = 21.5;
    tree.add(trunk, canopyA, canopyB);
    this.group.add(tree);
  }

  private createWindBeaconShrine(islandId: string, islandName: string, pos: THREE.Vector3): WindBeaconShrine {
    const shrineGroup = new THREE.Group();
    shrineGroup.position.copy(pos);

    const base = new THREE.Mesh(makeColoredBox(5.2, 1.1, 5.2, PALETTE.ruinStone), this.toonMaterial);
    base.position.y = 0.55;
    const pillar = new THREE.Mesh(makeColoredBox(2.2, 3.8, 2.2, PALETTE.ruinStone), this.toonMaterial);
    pillar.position.y = 2.8;
    const crystalMesh = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }));
    crystalMesh.position.y = 6.2;
    this.beaconCrystals.push(crystalMesh);

    const beamMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 1.25, 220, 10, 1, true),
      new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }),
    );
    beamMesh.position.y = 110;
    shrineGroup.add(base, pillar, crystalMesh, beamMesh);
    this.group.add(shrineGroup);

    return { islandId, islandName, position: pos.clone(), ignited: false, beamMesh, crystalMesh };
  }

  private addGrappleAnchor(id: string, pos: THREE.Vector3): void {
    const g = new THREE.Group();
    g.position.copy(pos);
    const post = new THREE.Mesh(makeColoredBox(0.55, 3.2, 0.55, PALETTE.ruinStone), this.toonMaterial);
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
      const ring = new THREE.Mesh(
        ringGeom,
        new THREE.MeshBasicMaterial({ color: PALETTE.runeCyan, transparent: true, opacity: 0.35, depthWrite: false }),
      );
      group.add(ring);
      this.updraftRings.push({ ring, baseY: 0.6, height, phase: i * 0.25 });
    }
    this.group.add(group);
    this.updrafts.push({ position: pos.clone(), radius, height, strength, mesh: group });
  }

  private addTreasureChest(id: string, pos: THREE.Vector3, rewardGold: number, rewardLabel: string): void {
    const root = new THREE.Group();
    root.position.copy(pos);
    const body = new THREE.Mesh(makeColoredBox(1.8, 1.0, 1.2, PALETTE.hullCedar), this.toonMaterial);
    body.position.y = 0.5;
    const trim = new THREE.Mesh(makeColoredBox(1.88, 0.22, 1.28, PALETTE.surgeGold), this.toonMaterial);
    trim.position.y = 0.92;
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 1.0, -0.6);
    const lid = new THREE.Mesh(makeColoredBox(1.84, 0.45, 1.24, PALETTE.sailCrimson), this.toonMaterial);
    lid.position.set(0, 0.22, 0.6);
    lidPivot.add(lid);
    const glowMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold, transparent: true, opacity: 0.75 }),
    );
    glowMesh.position.y = 2.1;
    root.add(body, trim, lidPivot, glowMesh);
    this.group.add(root);
    this.chests.push({ id, position: pos.clone(), rewardGold, rewardLabel, opened: false, lidPivot, glowMesh });
  }

  private addRuinArch(pos: THREE.Vector3, yaw: number, scale = 1): void {
    const g = new THREE.Group();
    g.position.copy(pos);
    g.rotation.y = yaw;
    g.scale.setScalar(scale);
    const left = new THREE.Mesh(makeColoredBox(1.4, 7.5, 1.4, PALETTE.ruinStone), this.toonMaterial); left.position.set(-3.2, 3.6, 0);
    const right = new THREE.Mesh(makeColoredBox(1.4, 7.5, 1.4, PALETTE.ruinStone), this.toonMaterial); right.position.set(3.2, 3.6, 0);
    const lintel = new THREE.Mesh(makeColoredBox(8.6, 1.5, 1.8, PALETTE.ruinStone), this.toonMaterial); lintel.position.set(0, 7.5, 0);
    g.add(left, right, lintel);
    this.group.add(g);
  }

  private addPalmTrees(isl: IslandDef, count: number): void {
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + isl.seed;
      const r = isl.radius * (0.48 + (i % 3) * 0.08);
      const px = isl.center.x + Math.cos(ang) * r;
      const pz = isl.center.z + Math.sin(ang) * r;
      const py = evalIslandHeight(isl, px, pz);
      if (py < 1.2) continue;

      const tree = new THREE.Group();
      tree.position.set(px, py - 0.2, pz);
      tree.rotation.y = ang;
      const trunk = new THREE.Mesh(makeColoredBox(0.55, 6.2, 0.55, PALETTE.hullCedar), this.toonMaterial);
      trunk.position.set(0.4, 3.0, 0);
      trunk.rotation.z = -0.14;
      tree.add(trunk);
      for (let f = 0; f < 5; f++) {
        const frond = new THREE.Mesh(makeColoredBox(2.8, 0.22, 0.85, PALETTE.grassLush), this.toonMaterial);
        const fa = (f / 5) * Math.PI * 2;
        frond.position.set(0.85 + Math.cos(fa) * 1.35, 5.9, Math.sin(fa) * 1.35);
        frond.rotation.y = -fa;
        frond.rotation.z = -0.28;
        tree.add(frond);
      }
      this.group.add(tree);
    }
  }
}

export function evalIslandHeight(isl: IslandDef, x: number, z: number): number {
  const dx = x - isl.center.x;
  const dz = z - isl.center.z;
  const dist = Math.hypot(dx, dz);
  const angle = Math.atan2(dz, dx);

  const organicRad = isl.radius * (1 + 0.10 * Math.sin(angle * 3 + isl.seed) + 0.05 * Math.cos(angle * 5 - isl.seed * 1.7));
  const norm = dist / organicRad;
  if (norm >= 1.18) return -5;
  if (norm >= 1.0) return -5 * ((norm - 1.0) / 0.18);

  const baseProfile = Math.max(0, 1 - norm * norm);
  let raw = Math.pow(baseProfile, isl.style === 'basalt' || isl.style === 'citadel' ? 0.68 : 0.92) * isl.peakHeight;

  if (isl.style === 'citadel') {
    // Wide flat elevated volcanic Boss Arena plateau at the top of Tempest Citadel
    if (norm < 0.56) {
      raw = isl.peakHeight * 0.84;
    } else {
      const step = 4.5;
      const band = Math.floor(raw / step);
      const frac = (raw % step) / step;
      raw = (band + smoothstep(0.65, 0.95, frac)) * step;
    }
  } else if (isl.style === 'basalt') {
    const step = 4.2;
    const band = Math.floor(raw / step);
    const frac = (raw % step) / step;
    raw = (band + smoothstep(0.68, 0.96, frac)) * step;
  } else if (isl.style === 'arch' || isl.style === 'windmill') {
    const step = 3.6;
    const band = Math.floor(raw / step);
    const frac = (raw % step) / step;
    raw = (band + smoothstep(0.55, 0.92, frac)) * step;
  } else if (norm < 0.24) {
    raw = Math.max(raw, isl.peakHeight * 0.92);
  }

  return raw + 0.5;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function buildIslandTerrainGeometry(isl: IslandDef): THREE.BufferGeometry {
  const segs = 40;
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
    if (y < 2.5) col = PALETTE.sandWarm;
    else if (isl.style === 'citadel') col = ny < 0.78 ? PALETTE.basaltDark : PALETTE.rockSlate;
    else if (ny < 0.72) col = isl.style === 'basalt' ? PALETTE.basaltDark : PALETTE.rockSlate;
    else if (isl.style === 'arch' && y > 13.5) col = PALETTE.ruinStone;
    else if (isl.style === 'starlight' && y > 10) col = PALETTE.ruinStone;
    else col = y > 12 ? PALETTE.grassBright : PALETTE.grassLush;

    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }

  nonIdx.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return nonIdx;
}

export function makeColoredBox(w: number, h: number, d: number, col: THREE.Color): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(w, h, d).toNonIndexed();
  const count = g.getAttribute('position').count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}
