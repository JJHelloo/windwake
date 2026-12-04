import * as THREE from 'three';
import type { ProceduralSeaAudio } from '../core/audio';
import { PALETTE } from '../core/palette';
import type { SwordStrikeEvent } from '../player/playerController';
import type { WindSystem } from '../sailing/windSystem';
import { evalIslandHeight, type IslandDef } from './islands';
import { getWindWakerToonRamp } from './paintedTextures';
import { colorizeGeometry, mergeColoredGeometries } from './sculptedMeshes';

export type BreakableKind = 'pot' | 'bush';

interface BreakableItem {
  kind: BreakableKind;
  position: THREE.Vector3;
  mesh: THREE.Group;
  broken: boolean;
}

interface DebrisShard {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  rotVel: THREE.Vector3;
  age: number;
}

/**
 * Brings islands to life with:
 * - 1,000+ instanced wind-swaying cel-shaded grass tufts
 * - Sunlit wildflower meadow patches
 * - Outset Village fences, harbor lanterns & coastal boulders
 * - Interactive smashable terracotta Clay Pots & cuttable Grass Bushes that pop Rupees & Hearts!
 */
export class WorldFoliageAndProps {
  public readonly group = new THREE.Group();
  private readonly breakables: BreakableItem[] = [];
  private readonly debris: DebrisShard[] = [];
  private grassUniforms: { uTime: { value: number }; uWindDir: { value: THREE.Vector2 } } | null = null;

  constructor(private readonly audio: ProceduralSeaAudio) {}

  buildForIslands(islands: IslandDef[], toonMat: THREE.Material): void {
    this.buildSwayingGrassAndFlowers(islands);

    const outset = islands[0];
    if (outset) {
      this.buildOutsetVillageDetails(outset, toonMat);

      // Hand-placed smashable terracotta Clay Pots & cuttable Grass Bushes framing Windfall Town Square!
      const villagePots: [number, number, BreakableKind][] = [
        [-6.2, 46.5, 'pot'],
        [-7.3, 47.4, 'pot'],
        [5.8, 46.5, 'pot'],
        [7.0, 47.5, 'bush'],
        [-11.5, 56, 'pot'],
        [11.8, 57, 'pot'],
        [-9.2, 66, 'bush'],
        [9.4, 67, 'pot'],
        [-6.0, 74, 'pot'],
        [6.5, 75, 'bush'],
        [-14.5, 62, 'pot'],
        [15.2, 63, 'bush'],
      ];
      for (const [vx, vz, kind] of villagePots) {
        const vy = evalIslandHeight(outset, vx, vz);
        this.spawnBreakable(kind, new THREE.Vector3(vx, vy, vz));
      }
    }

    // Populate smashable clay pots & cuttable bushes across all islands
    for (const isl of islands) {
      const potCount = isl.style === 'atoll' ? 10 : 6;
      for (let i = 0; i < potCount; i++) {
        const ang = (i / potCount) * Math.PI * 2 + isl.seed * 0.7;
        const r = isl.radius * (isl.style === 'atoll' ? 0.34 + (i % 3) * 0.14 : 0.46 + (i % 2) * 0.12);
        const px = isl.center.x + Math.cos(ang) * r;
        const pz = isl.center.z + Math.sin(ang) * r;
        if (isl.style === 'atoll' && Math.abs(px) < 4 && pz < 50) continue;
        const py = evalIslandHeight(isl, px, pz);
        if (py < 1.2) continue;
        this.spawnBreakable(i % 2 === 0 ? 'pot' : 'bush', new THREE.Vector3(px, py, pz));
      }
    }
  }

  spawnBreakable(kind: BreakableKind, pos: THREE.Vector3): void {
    const g = new THREE.Group();
    g.position.copy(pos);

    const mat = new THREE.MeshToonMaterial({
      vertexColors: true,
      gradientMap: getWindWakerToonRamp(),
    });

    if (kind === 'pot') {
      const parts: THREE.BufferGeometry[] = [];
      const belly = new THREE.SphereGeometry(0.46, 9, 7);
      belly.scale(1.0, 1.15, 1.0);
      belly.translate(0, 0.48, 0);
      const neck = new THREE.CylinderGeometry(0.28, 0.34, 0.25, 9);
      neck.translate(0, 0.96, 0);
      const lip = new THREE.TorusGeometry(0.29, 0.06, 6, 12);
      lip.rotateX(Math.PI / 2);
      lip.translate(0, 1.08, 0);
      const band = new THREE.CylinderGeometry(0.47, 0.47, 0.14, 9);
      band.translate(0, 0.56, 0);
      parts.push(
        colorizeGeometry(belly, new THREE.Color('#C96C3E')),
        colorizeGeometry(neck, new THREE.Color('#B35B30')),
        colorizeGeometry(lip, new THREE.Color('#E38B59')),
        colorizeGeometry(band, PALETTE.sailCream),
      );
      const mesh = new THREE.Mesh(mergeColoredGeometries(parts), mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      g.add(mesh);
    } else {
      const parts: THREE.BufferGeometry[] = [];
      const p1 = new THREE.IcosahedronGeometry(0.62, 1);
      p1.scale(1.15, 0.85, 1.15);
      p1.translate(0, 0.45, 0);
      const p2 = new THREE.IcosahedronGeometry(0.42, 0);
      p2.translate(0.32, 0.62, 0.18);
      const p3 = new THREE.IcosahedronGeometry(0.40, 0);
      p3.translate(-0.28, 0.58, -0.20);
      parts.push(
        colorizeGeometry(p1, new THREE.Color('#2CA84F')),
        colorizeGeometry(p2, PALETTE.grassBright),
        colorizeGeometry(p3, PALETTE.grassLush),
      );
      const mesh = new THREE.Mesh(mergeColoredGeometries(parts), mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      g.add(mesh);
    }

    this.group.add(g);
    this.breakables.push({ kind, position: pos.clone(), mesh: g, broken: false });
  }

  handleSwordStrike(
    strike: SwordStrikeEvent,
    onBroken: (pos: THREE.Vector3, kind: BreakableKind) => void,
  ): void {
    for (const item of this.breakables) {
      if (item.broken) continue;
      const dist = Math.hypot(item.position.x - strike.origin.x, item.position.z - strike.origin.z);
      if (dist > strike.range + 0.9 || Math.abs(item.position.y - strike.origin.y) > 2.4) continue;

      item.broken = true;
      item.mesh.visible = false;
      this.audio.playHitImpact(false);
      this.spawnDebris(item.position, item.kind);
      onBroken(item.position.clone(), item.kind);
    }
  }

  update(wind: WindSystem, time: number, dt: number): void {
    if (this.grassUniforms) {
      this.grassUniforms.uTime.value = time;
      this.grassUniforms.uWindDir.value.set(wind.direction.x, wind.direction.z);
    }

    for (let i = this.debris.length - 1; i >= 0; i--) {
      const d = this.debris[i];
      d.age += dt;
      d.vel.y -= 18 * dt;
      d.mesh.position.addScaledVector(d.vel, dt);
      d.mesh.rotation.x += d.rotVel.x * dt;
      d.mesh.rotation.y += d.rotVel.y * dt;
      d.mesh.scale.setScalar(Math.max(0.01, 1 - d.age / 0.55));
      if (d.age >= 0.55) {
        this.group.remove(d.mesh);
        this.debris.splice(i, 1);
      }
    }
  }

  private spawnDebris(pos: THREE.Vector3, kind: BreakableKind): void {
    const color = kind === 'pot' ? new THREE.Color('#D17242') : PALETTE.grassBright;
    const geom = kind === 'pot' ? new THREE.TetrahedronGeometry(0.18, 0) : new THREE.OctahedronGeometry(0.16, 0);
    const mat = new THREE.MeshBasicMaterial({ color });
    for (let i = 0; i < 9; i++) {
      const m = new THREE.Mesh(geom, mat);
      m.position.copy(pos).add(new THREE.Vector3((Math.random() - 0.5) * 0.4, 0.5 + Math.random() * 0.3, (Math.random() - 0.5) * 0.4));
      this.group.add(m);
      this.debris.push({
        mesh: m,
        vel: new THREE.Vector3((Math.random() - 0.5) * 8, 3.5 + Math.random() * 4.5, (Math.random() - 0.5) * 8),
        rotVel: new THREE.Vector3(Math.random() * 10, Math.random() * 10, Math.random() * 10),
        age: 0,
      });
    }
  }

  private buildSwayingGrassAndFlowers(islands: IslandDef[]): void {
    // 3-blade stylized cel tuft geometry
    const bladeParts: THREE.BufferGeometry[] = [];
    for (const [ox, oz, ry, tilt, h] of [
      [0, 0, 0, 0.14, 0.72],
      [-0.14, 0.08, 2.1, 0.22, 0.58],
      [0.14, -0.06, -2.0, 0.20, 0.64],
    ]) {
      const cone = new THREE.ConeGeometry(0.085, h, 3);
      cone.translate(0, h * 0.5, 0);
      cone.rotateZ(tilt);
      cone.rotateY(ry);
      cone.translate(ox, 0, oz);
      bladeParts.push(colorizeGeometry(cone, PALETTE.grassBright));
    }
    const tuftGeom = mergeColoredGeometries(bladeParts);

    const grassUniforms = {
      uTime: { value: 0 },
      uWindDir: { value: new THREE.Vector2(1, 0) },
    };
    this.grassUniforms = grassUniforms;

    const grassMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.85,
      metalness: 0.0,
    });
    grassMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = grassUniforms.uTime;
      shader.uniforms.uWindDir = grassUniforms.uWindDir;
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
           uniform float uTime;
           uniform vec2 uWindDir;`,
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
           vec4 instWorld = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
           float swayAmt = smoothstep(0.05, 0.65, position.y);
           float gust = sin(uTime * 3.1 + instWorld.x * 0.22 + instWorld.z * 0.18) * 0.20 + 0.10;
           transformed.x += uWindDir.x * gust * swayAmt;
           transformed.z += uWindDir.y * gust * swayAmt;`,
        );
    };

    const grassMatrices: THREE.Matrix4[] = [];
    const flowerPositions: { pos: THREE.Vector3; col: THREE.Color }[] = [];
    const dummy = new THREE.Object3D();

    let seed = 4242;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const flowerPalette = [PALETTE.surgeGold, new THREE.Color('#FFF6D6'), new THREE.Color('#FF7A7A'), new THREE.Color('#7CE8FF')];

    for (const isl of islands) {
      const targetCount = isl.style === 'atoll' ? 1200 : isl.style === 'arch' ? 750 : 480;
      for (let i = 0; i < targetCount * 2 && grassMatrices.length < 2800; i++) {
        const ang = rand() * Math.PI * 2;
        const r = Math.sqrt(rand()) * isl.radius * 0.86;
        const gx = isl.center.x + Math.cos(ang) * r;
        const gz = isl.center.z + Math.sin(ang) * r;

        // Keep Windfall Town Square cobblestone plaza & main road clear!
        if (isl.style === 'atoll') {
          if (Math.hypot(gx, gz - 62) < 16.5) continue;
          const roadCenter = Math.sin((gz - 36) * 0.042) * 5.0;
          if (Math.abs(gx - roadCenter) < 4.5 && gz > 34 && gz < 120) continue;
        }
        if (isl.style === 'arch' && Math.hypot(gx - isl.center.x, gz - isl.center.z) < 28) continue;

        const gy = evalIslandHeight(isl, gx, gz);
        if (gy < 2.85) continue;

        // Skip very steep cliff faces
        const hDx = Math.abs(evalIslandHeight(isl, gx + 0.8, gz) - gy);
        const hDz = Math.abs(evalIslandHeight(isl, gx, gz + 0.8) - gy);
        if (hDx > 0.72 || hDz > 0.72) continue;

        dummy.position.set(gx, gy - 0.04, gz);
        dummy.rotation.set(0, rand() * Math.PI * 2, 0);
        const s = 0.85 + rand() * 0.8;
        dummy.scale.set(s, s * (0.85 + rand() * 0.55), s);
        dummy.updateMatrix();
        grassMatrices.push(dummy.matrix.clone());

        if (isl.style !== 'basalt' && rand() < 0.16) {
          flowerPositions.push({
            pos: new THREE.Vector3(gx, gy + 0.22, gz),
            col: flowerPalette[Math.floor(rand() * flowerPalette.length)],
          });
        }
      }
    }

    const grassInst = new THREE.InstancedMesh(tuftGeom, grassMat, grassMatrices.length);
    grassInst.receiveShadow = true;
    grassMatrices.forEach((m, idx) => grassInst.setMatrixAt(idx, m));
    grassInst.instanceMatrix.needsUpdate = true;
    this.group.add(grassInst);

    // Instanced Wildflowers
    if (flowerPositions.length > 0) {
      const fGeom = new THREE.DodecahedronGeometry(0.16, 0);
      const fMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF' });
      const fInst = new THREE.InstancedMesh(fGeom, fMat, flowerPositions.length);
      flowerPositions.forEach((f, idx) => {
        dummy.position.copy(f.pos);
        dummy.rotation.set(0, idx * 0.7, 0);
        dummy.scale.set(1.2, 0.55, 1.2);
        dummy.updateMatrix();
        fInst.setMatrixAt(idx, dummy.matrix);
        fInst.setColorAt(idx, f.col);
      });
      fInst.instanceMatrix.needsUpdate = true;
      if (fInst.instanceColor) fInst.instanceColor.needsUpdate = true;
      this.group.add(fInst);
    }
  }

  private buildOutsetVillageDetails(outset: IslandDef, toonMat: THREE.Material): void {
    // Cozy warm wooden harbor lantern posts framing Windfall Pier & Town Square
    const lanternPositions: [number, number][] = [
      [-4.8, 43],
      [4.8, 43],
      [-11.5, 52],
      [11.5, 52],
      [-11.5, 72],
      [11.5, 72],
      [-6.2, 92],
      [6.2, 92],
    ];

    for (const [lx, lz] of lanternPositions) {
      const ly = evalIslandHeight(outset, lx, lz);
      const postGroup = new THREE.Group();
      postGroup.position.set(lx, ly, lz);

      const postGeom = colorizeGeometry(new THREE.CylinderGeometry(0.11, 0.14, 3.0, 6), PALETTE.hullKeel);
      postGeom.translate(0, 1.5, 0);
      const armGeom = colorizeGeometry(new THREE.BoxGeometry(0.85, 0.12, 0.12), PALETTE.hullCedar);
      armGeom.translate(0.32, 2.85, 0);
      const postMesh = new THREE.Mesh(mergeColoredGeometries([postGeom, armGeom]), toonMat);
      postMesh.castShadow = true;
      postMesh.receiveShadow = true;

      const lamp = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.26, 0),
        new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }),
      );
      lamp.position.set(0.68, 2.55, 0);

      postGroup.add(postMesh, lamp);
      postGroup.rotation.y = lx < 0 ? 0 : Math.PI;
      this.group.add(postGroup);
    }

    // Sculpted coastal rock clusters framing Windfall Harbor beaches & cove cliffs
    const boulderMat = new THREE.MeshStandardMaterial({ color: '#7D8288', roughness: 0.92, metalness: 0.02 });
    for (const [bx, bz, s] of [
      [-32, 44, 3.6],
      [34, 46, 4.2],
      [-48, 86, 4.8],
      [46, 82, 4.0],
      [-38, 128, 4.5],
      [42, 134, 4.2],
    ]) {
      const by = evalIslandHeight(outset, bx, bz);
      const rockGeom = colorizeGeometry(new THREE.DodecahedronGeometry(s, 0), PALETTE.rockSlate);
      rockGeom.scale(1.25, 0.78, 1.05);
      const rock = new THREE.Mesh(rockGeom, boulderMat);
      rock.position.set(bx, by + s * 0.25, bz);
      rock.rotation.set(0.2, bx * 0.3, 0.1);
      rock.castShadow = true;
      rock.receiveShadow = true;
      this.group.add(rock);
    }
  }
}
