import * as THREE from 'three';
import {
  createRoofTileTexture,
  createStuccoWallTexture,
  createTimberTexture,
} from './paintedTextures';

export interface HarborArchitecturePalette {
  stuccoMat: THREE.MeshStandardMaterial;
  stoneMat: THREE.MeshStandardMaterial;
  timberMat: THREE.MeshStandardMaterial;
  roofRedMat: THREE.MeshStandardMaterial;
  roofBlueMat: THREE.MeshStandardMaterial;
  windowGlowMat: THREE.MeshStandardMaterial;
  sailClothMat: THREE.MeshStandardMaterial;
  waterMat: THREE.MeshStandardMaterial;
  goldMat: THREE.MeshStandardMaterial;
}

export function createHarborMaterialPalette(): HarborArchitecturePalette {
  const stuccoTex = createStuccoWallTexture();
  const timberTex = createTimberTexture();
  const roofRedTex = createRoofTileTexture('#C85337', '#832D1B');
  const roofBlueTex = createRoofTileTexture('#2B6FA8', '#17436B');

  return {
    stuccoMat: new THREE.MeshStandardMaterial({ map: stuccoTex, roughness: 0.88, metalness: 0.0 }),
    stoneMat: new THREE.MeshStandardMaterial({ color: '#A9A295', roughness: 0.92, metalness: 0.02 }),
    timberMat: new THREE.MeshStandardMaterial({ map: timberTex, roughness: 0.82, metalness: 0.04 }),
    roofRedMat: new THREE.MeshStandardMaterial({ map: roofRedTex, roughness: 0.72, metalness: 0.04 }),
    roofBlueMat: new THREE.MeshStandardMaterial({ map: roofBlueTex, roughness: 0.72, metalness: 0.04 }),
    windowGlowMat: new THREE.MeshStandardMaterial({
      color: '#FFE599',
      emissive: '#FFBE47',
      emissiveIntensity: 1.35,
      roughness: 0.25,
    }),
    sailClothMat: new THREE.MeshStandardMaterial({
      color: '#FFF6E2',
      roughness: 0.78,
      side: THREE.DoubleSide,
    }),
    waterMat: new THREE.MeshStandardMaterial({
      color: '#34D8E0',
      emissive: '#168A9E',
      emissiveIntensity: 0.4,
      roughness: 0.16,
      metalness: 0.15,
    }),
    goldMat: new THREE.MeshStandardMaterial({ color: '#F5C443', roughness: 0.3, metalness: 0.75 }),
  };
}

function shadowMesh(geom: THREE.BufferGeometry, mat: THREE.Material): THREE.Mesh {
  const m = new THREE.Mesh(geom, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/**
 * Grand Two-Story Windfall Mediterranean Townhouse (~10m wide, 11m tall — real human scale!).
 * Features stone foundation plinth, whitewashed stucco walls, half-timber beam framing,
 * glowing arched windows, wooden eaves, chimney, and overhanging tiled roof.
 */
export function createHarborTownhouse(
  mats: HarborArchitecturePalette,
  roofStyle: 'red' | 'blue' = 'red',
  scale = 1.0,
): THREE.Group {
  const g = new THREE.Group();
  const roofMat = roofStyle === 'red' ? mats.roofRedMat : mats.roofBlueMat;

  // Deep stone retaining foundation (sinks -8.6m below origin so hillside townhouses NEVER overhang slopes!)
  const plinth = shadowMesh(new THREE.BoxGeometry(9.6, 10.0, 7.8), mats.stoneMat);
  plinth.position.y = -3.7;
  g.add(plinth);

  // Main two-story whitewashed stucco body
  const body = shadowMesh(new THREE.BoxGeometry(9.0, 6.2, 7.2), mats.stuccoMat);
  body.position.y = 4.2;
  g.add(body);

  // Half-timber corner posts & mid-story crossbeams
  for (const sx of [-4.45, 4.45]) {
    for (const sz of [-3.55, 3.55]) {
      const post = shadowMesh(new THREE.BoxGeometry(0.42, 6.4, 0.42), mats.timberMat);
      post.position.set(sx, 4.2, sz);
      g.add(post);
    }
  }
  const midBeam = shadowMesh(new THREE.BoxGeometry(9.35, 0.36, 7.55), mats.timberMat);
  midBeam.position.y = 4.35;
  g.add(midBeam);

  // Pitched gabled tiled roof with generous overhanging eaves
  const roofL = shadowMesh(new THREE.BoxGeometry(10.4, 0.36, 5.1), roofMat);
  roofL.position.set(0, 8.75, -1.95);
  roofL.rotation.x = 0.56;
  const roofR = shadowMesh(new THREE.BoxGeometry(10.4, 0.36, 5.1), roofMat);
  roofR.position.set(0, 8.75, 1.95);
  roofR.rotation.x = -0.56;
  const ridge = shadowMesh(new THREE.BoxGeometry(10.55, 0.44, 0.55), mats.timberMat);
  ridge.position.set(0, 10.12, 0);
  g.add(roofL, roofR, ridge);

  // Gable end triangles (stucco)
  const gableGeom = new THREE.ConeGeometry(3.65, 2.75, 4);
  gableGeom.rotateY(Math.PI / 4);
  gableGeom.scale(0.06, 1.0, 1.38);
  for (const gx of [-4.45, 4.45]) {
    const gable = shadowMesh(gableGeom, mats.stuccoMat);
    gable.position.set(gx, 8.65, 0);
    g.add(gable);
  }

  // Front timber doorway & shaded porch awning
  const doorFrame = shadowMesh(new THREE.BoxGeometry(2.1, 3.0, 0.45), mats.timberMat);
  doorFrame.position.set(0, 2.65, 3.62);
  const awning = shadowMesh(new THREE.BoxGeometry(3.2, 0.18, 1.9), roofMat);
  awning.position.set(0, 4.25, 4.35);
  awning.rotation.x = 0.24;
  for (const px of [-1.35, 1.35]) {
    const porchPost = shadowMesh(new THREE.CylinderGeometry(0.11, 0.13, 3.2, 8), mats.timberMat);
    porchPost.position.set(px, 2.65, 5.0);
    g.add(porchPost);
  }
  const steps = shadowMesh(new THREE.BoxGeometry(2.6, 1.2, 1.4), mats.stoneMat);
  steps.position.set(0, 0.6, 4.3);
  g.add(doorFrame, awning, steps);

  // Warm glowing sunlit windows with timber frames on front, back & upper story
  const winCoords: [number, number, number, number][] = [
    [-2.6, 2.8, 3.64, 0],
    [2.6, 2.8, 3.64, 0],
    [-2.4, 5.8, 3.64, 0],
    [0.0, 5.8, 3.64, 0],
    [2.4, 5.8, 3.64, 0],
    [-2.4, 5.8, -3.64, Math.PI],
    [2.4, 5.8, -3.64, Math.PI],
  ];
  for (const [wx, wy, wz, ry] of winCoords) {
    const frame = shadowMesh(new THREE.BoxGeometry(1.32, 1.52, 0.22), mats.timberMat);
    frame.position.set(wx, wy, wz);
    frame.rotation.y = ry;
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 1.22), mats.windowGlowMat);
    glass.position.set(wx, wy, wz + (ry === 0 ? 0.12 : -0.12));
    glass.rotation.y = ry;
    g.add(frame, glass);
  }

  // Tall stone chimney
  const chimney = shadowMesh(new THREE.BoxGeometry(1.35, 4.8, 1.35), mats.stoneMat);
  chimney.position.set(2.9, 9.6, -1.5);
  g.add(chimney);

  g.scale.setScalar(scale);
  return g;
}

/**
 * Iconic Windfall Great Windmill & Lighthouse Tower (~24m tall!) with 4 massive rotating
 * wooden sail blades, stone buttresses, upper timber balcony, and glowing golden lantern core!
 */
export function createGreatWindmill(mats: HarborArchitecturePalette): { group: THREE.Group; sailRotor: THREE.Group } {
  const g = new THREE.Group();

  // Heavy circular stone base (sinks -3m into cliffside)
  const base = shadowMesh(new THREE.CylinderGeometry(5.2, 6.2, 9.0, 14), mats.stoneMat);
  base.position.y = 1.5;
  g.add(base);

  // Tapered whitewashed stucco tower shaft
  const shaft = shadowMesh(new THREE.CylinderGeometry(3.6, 5.0, 14.0, 14), mats.stuccoMat);
  shaft.position.y = 12.0;
  g.add(shaft);

  // Timber observation walkway balcony ringing the upper tower
  const deck = shadowMesh(new THREE.CylinderGeometry(5.35, 5.1, 0.55, 16), mats.timberMat);
  deck.position.y = 15.8;
  const rail = shadowMesh(new THREE.TorusGeometry(5.1, 0.14, 8, 20), mats.timberMat);
  rail.rotation.x = Math.PI / 2;
  rail.position.y = 16.95;
  g.add(deck, rail);

  // Glowing golden lighthouse lantern chamber + pointed sapphire tiled spire
  const beaconGlass = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 2.6, 12), mats.windowGlowMat);
  beaconGlass.position.y = 20.1;
  const spire = shadowMesh(new THREE.ConeGeometry(4.1, 5.6, 12), mats.roofBlueMat);
  spire.position.y = 23.9;
  const finial = shadowMesh(new THREE.OctahedronGeometry(0.62, 0), mats.goldMat);
  finial.position.y = 27.1;
  g.add(beaconGlass, spire, finial);

  // Huge 4-blade Windmill Rotor mounted facing south-west over the harbor
  const sailRotor = new THREE.Group();
  sailRotor.position.set(0, 16.6, -4.35);

  const hub = shadowMesh(new THREE.CylinderGeometry(0.85, 0.85, 1.35, 10), mats.timberMat);
  hub.rotation.x = Math.PI / 2;
  sailRotor.add(hub);

  for (let i = 0; i < 4; i++) {
    const bladePivot = new THREE.Group();
    bladePivot.rotation.z = (i / 4) * Math.PI * 2;

    const spar = shadowMesh(new THREE.BoxGeometry(0.32, 11.5, 0.28), mats.timberMat);
    spar.position.y = 5.9;
    const cloth = shadowMesh(new THREE.BoxGeometry(2.45, 9.2, 0.08), mats.sailClothMat);
    cloth.position.set(1.28, 6.8, 0.08);
    cloth.rotation.y = 0.18;
    const crossBar1 = shadowMesh(new THREE.BoxGeometry(2.6, 0.16, 0.16), mats.timberMat);
    crossBar1.position.set(1.25, 4.5, 0.04);
    const crossBar2 = crossBar1.clone();
    crossBar2.position.y = 8.6;

    bladePivot.add(spar, cloth, crossBar1, crossBar2);
    sailRotor.add(bladePivot);
  }

  g.add(sailRotor);
  return { group: g, sailRotor };
}

/**
 * Ornate Windfall Town Square Fountain with animated turquoise water basin & golden sea-crest spire.
 */
export function createTownSquareFountain(mats: HarborArchitecturePalette): { group: THREE.Group; waterSurface: THREE.Mesh } {
  const g = new THREE.Group();

  const outerRim = shadowMesh(new THREE.CylinderGeometry(4.4, 4.7, 1.15, 14), mats.stoneMat);
  outerRim.position.y = 0.52;
  const waterSurface = new THREE.Mesh(new THREE.CylinderGeometry(3.85, 3.85, 0.22, 14), mats.waterMat);
  waterSurface.position.y = 1.02;
  const centerPedestal = shadowMesh(new THREE.CylinderGeometry(0.95, 1.35, 3.2, 10), mats.stoneMat);
  centerPedestal.position.y = 1.95;
  const upperBowl = shadowMesh(new THREE.CylinderGeometry(2.0, 0.9, 0.75, 12), mats.stoneMat);
  upperBowl.position.y = 3.5;
  const upperWater = new THREE.Mesh(new THREE.CylinderGeometry(1.72, 1.72, 0.15, 12), mats.waterMat);
  upperWater.position.y = 3.85;
  const crest = shadowMesh(new THREE.OctahedronGeometry(0.65, 0), mats.goldMat);
  crest.position.y = 4.9;

  g.add(outerRim, waterSurface, centerPedestal, upperBowl, upperWater, crest);
  return { group: g, waterSurface };
}

/**
 * Grand Covered Harbor Market Pavilion (replaces tiny miniature market stall!).
 */
export function createHarborMarketPavilion(mats: HarborArchitecturePalette): THREE.Group {
  const g = new THREE.Group();

  const deck = shadowMesh(new THREE.BoxGeometry(9.2, 1.4, 5.8), mats.stoneMat);
  deck.position.y = 0.2;
  g.add(deck);

  for (const px of [-4.1, 0, 4.1]) {
    for (const pz of [-2.4, 2.4]) {
      const col = shadowMesh(new THREE.CylinderGeometry(0.18, 0.22, 4.6, 8), mats.timberMat);
      col.position.set(px, 3.0, pz);
      g.add(col);
    }
  }

  // Swept red & cream market canopy roof
  const roof = shadowMesh(new THREE.BoxGeometry(10.2, 0.28, 6.8), mats.roofRedMat);
  roof.position.set(0, 5.45, 0);
  roof.rotation.x = 0.12;
  const counter = shadowMesh(new THREE.BoxGeometry(6.8, 1.3, 1.5), mats.timberMat);
  counter.position.set(0, 1.55, -0.5);
  const crate1 = shadowMesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), mats.timberMat);
  crate1.position.set(-3.2, 1.45, 1.4);
  const barrel = shadowMesh(new THREE.CylinderGeometry(0.55, 0.55, 1.25, 10), mats.timberMat);
  barrel.position.set(3.2, 1.52, 1.4);

  // Hanging golden market lanterns
  for (const lx of [-2.8, 2.8]) {
    const lantern = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), mats.windowGlowMat);
    lantern.position.set(lx, 4.65, 2.35);
    g.add(lantern);
  }

  g.add(roof, counter, crate1, barrel);
  return g;
}

/**
 * Sleek heroic-proportioned Stylized Villager (matches our new modern Hero silhouette — zero chibi bobble-head!).
 */
export interface AnimatedVillagerRig {
  root: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  basePos: THREE.Vector3;
  patrolRadius: number;
  patrolPhase: number;
  patrolSpeed: number;
}

export function createStylizedVillager(
  coatHex: string,
  accentHex: string,
  hairHex: string,
  heightScale = 1.0,
): {
  root: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
} {
  const root = new THREE.Group();
  const coatMat = new THREE.MeshStandardMaterial({ color: coatHex, roughness: 0.72 });
  const accentMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.70 });
  const skinMat = new THREE.MeshStandardMaterial({ color: '#F0C29A', roughness: 0.65 });
  const hairMat = new THREE.MeshStandardMaterial({ color: hairHex, roughness: 0.68 });
  const bootMat = new THREE.MeshStandardMaterial({ color: '#4A2F1C', roughness: 0.8 });

  const buildLeg = (x: number) => {
    const p = new THREE.Group();
    p.position.set(x, 0.82, 0);
    const leg = shadowMesh(new THREE.CapsuleGeometry(0.095, 0.34, 5, 8), accentMat);
    leg.position.y = -0.24;
    const boot = shadowMesh(new THREE.CylinderGeometry(0.105, 0.09, 0.36, 8), bootMat);
    boot.position.y = -0.60;
    p.add(leg, boot);
    return p;
  };
  const leftLeg = buildLeg(-0.14);
  const rightLeg = buildLeg(0.14);

  const torso = shadowMesh(new THREE.CylinderGeometry(0.22, 0.28, 0.80, 10), coatMat);
  torso.scale.set(1.05, 1.0, 0.78);
  torso.position.y = 1.15;
  const scarf = shadowMesh(new THREE.TorusGeometry(0.17, 0.055, 7, 12), accentMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 1.54;

  const head = shadowMesh(new THREE.SphereGeometry(0.175, 12, 10), skinMat);
  head.scale.set(0.95, 1.06, 0.95);
  head.position.y = 1.75;
  const hair = shadowMesh(new THREE.SphereGeometry(0.186, 10, 8), hairMat);
  hair.position.set(0, 1.80, -0.03);
  const hatBrim = shadowMesh(new THREE.CylinderGeometry(0.29, 0.31, 0.05, 12), accentMat);
  hatBrim.position.y = 1.89;
  const hatCrown = shadowMesh(new THREE.CylinderGeometry(0.15, 0.19, 0.18, 10), coatMat);
  hatCrown.position.y = 1.99;

  const buildArm = (x: number) => {
    const p = new THREE.Group();
    p.position.set(x, 1.46, 0);
    const arm = shadowMesh(new THREE.CapsuleGeometry(0.068, 0.38, 5, 8), coatMat);
    arm.position.y = -0.24;
    p.add(arm);
    return p;
  };
  const leftArm = buildArm(-0.27);
  const rightArm = buildArm(0.27);

  root.add(leftLeg, rightLeg, torso, scarf, head, hair, hatBrim, hatCrown, leftArm, rightArm);
  root.scale.setScalar(heightScale);
  return { root, leftLeg, rightLeg, leftArm, rightArm };
}
