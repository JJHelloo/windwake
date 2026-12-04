import * as THREE from 'three';
import { PALETTE } from '../core/palette';
import type { AnimatedGltfActor, AssetLibrary } from '../world/assetLibrary';
import { colorizeGeometry, mergeColoredGeometries } from '../world/sculptedMeshes';

export interface HeroRig {
  root: THREE.Group;
  bodyPivot: THREE.Group;
  actor: AnimatedGltfActor | null;
  // Modern articulated heroic-proportioned rig pivots (BotW / Rime / Wind Waker HD silhouette)
  torsoPivot: THREE.Group;
  headPivot: THREE.Group;
  leftLegPivot: THREE.Group;
  rightLegPivot: THREE.Group;
  leftArmPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  capePivot: THREE.Group;
  capTailPivot: THREE.Group;
  swordGlowMat: THREE.MeshStandardMaterial;
  shieldGlow: THREE.Mesh;
  gliderGroup: THREE.Group;
  slashArcMesh: THREE.Mesh;
  slashArcMat: THREE.MeshBasicMaterial;
  grappleLine: THREE.Line;
  grappleLinePositions: Float32Array;
}

/**
 * Sleek modern stylized Hero rig (athletic 1.82m BotW / Rime / Wind Waker HD proportions):
 * - Replaces chunky chibi KayKit bobble-head with a clean heroic silhouette
 * - Belted emerald adventurer tunic, windswept flowing scarf/cape, swept golden hair + hero cap
 * - Gleaming PBR metallic Gale Broadsword with emissive rune fuller (blooms on combo/counter!)
 * - Carved Cobalt & Gold Sea-Crest Kite Shield
 * - Full procedural athletic animation: sprint stride, torso counter-twist, 3-hit sword combo arcs,
 *   shield parry brace, directional dodge roll/flip, jump tuck, and wind-whipped cape & cap physics.
 */
export function buildHeroRig(toonMaterial: THREE.Material, _assets: AssetLibrary): HeroRig {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const clothMat = (hex: string, roughness = 0.72) =>
    new THREE.MeshStandardMaterial({ color: hex, roughness, metalness: 0.04 });
  const skinMat = new THREE.MeshStandardMaterial({ color: '#F2C6A0', roughness: 0.65, metalness: 0.0 });
  const leatherMat = new THREE.MeshStandardMaterial({ color: '#5A3822', roughness: 0.78, metalness: 0.05 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#DCE8F5', roughness: 0.24, metalness: 0.82 });
  const goldMat = new THREE.MeshStandardMaterial({ color: '#F5C443', roughness: 0.28, metalness: 0.78 });
  const swordGlowMat = new THREE.MeshStandardMaterial({
    color: '#4DF4FF',
    emissive: '#22D8F0',
    emissiveIntensity: 0.6,
    roughness: 0.2,
    metalness: 0.3,
  });

  const makeShadowed = (geom: THREE.BufferGeometry, mat: THREE.Material): THREE.Mesh => {
    const m = new THREE.Mesh(geom, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };

  // === LEGS (hip pivots at y = 0.84) ===
  const buildLeg = (xOff: number): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(xOff, 0.84, 0);

    const thigh = makeShadowed(new THREE.CapsuleGeometry(0.105, 0.30, 6, 10), clothMat('#F2EBDC', 0.8));
    thigh.position.y = -0.22;
    const boot = makeShadowed(new THREE.CylinderGeometry(0.115, 0.095, 0.40, 10), leatherMat);
    boot.position.y = -0.60;
    const cuff = makeShadowed(new THREE.CylinderGeometry(0.128, 0.120, 0.09, 10), clothMat('#7A4F2E', 0.75));
    cuff.position.y = -0.42;
    const foot = makeShadowed(new THREE.BoxGeometry(0.17, 0.11, 0.28), leatherMat);
    foot.position.set(0, -0.78, 0.055);

    pivot.add(thigh, boot, cuff, foot);
    return pivot;
  };

  const leftLegPivot = buildLeg(-0.155);
  const rightLegPivot = buildLeg(0.155);
  bodyPivot.add(leftLegPivot, rightLegPivot);

  // === TORSO & EMERALD TUNIC (pivot at y = 0.84) ===
  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.84, 0);
  bodyPivot.add(torsoPivot);

  const tunicMat = clothMat('#1F8E52', 0.68);
  const tunicTrimMat = clothMat('#176B3E', 0.72);
  const sleeveMat = clothMat('#8EE26E', 0.72);

  // Tapered athletic torso + flared tunic skirt
  const chest = makeShadowed(new THREE.CylinderGeometry(0.24, 0.19, 0.56, 10), tunicMat);
  chest.scale.set(1.08, 1.0, 0.74);
  chest.position.y = 0.34;
  const skirt = makeShadowed(new THREE.CylinderGeometry(0.20, 0.32, 0.34, 10), tunicMat);
  skirt.scale.set(1.05, 1.0, 0.82);
  skirt.position.y = -0.02;
  const belt = makeShadowed(new THREE.CylinderGeometry(0.215, 0.215, 0.095, 10), leatherMat);
  belt.scale.set(1.06, 1.0, 0.80);
  belt.position.y = 0.11;
  const buckle = makeShadowed(new THREE.BoxGeometry(0.11, 0.09, 0.05), goldMat);
  buckle.position.set(0, 0.11, 0.17);
  const shoulderStrap = makeShadowed(new THREE.BoxGeometry(0.08, 0.58, 0.34), leatherMat);
  shoulderStrap.rotation.z = 0.42;
  shoulderStrap.position.set(0.02, 0.36, 0);
  const collar = makeShadowed(new THREE.TorusGeometry(0.16, 0.048, 8, 14), clothMat('#FFF5DC', 0.75));
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.61;

  torsoPivot.add(chest, skirt, belt, buckle, shoulderStrap, collar);

  // Flowing windswept traveler's cape / scarf behind shoulders
  const capePivot = new THREE.Group();
  capePivot.position.set(0, 0.60, -0.14);
  const capeMat = new THREE.MeshStandardMaterial({
    color: '#19794A',
    roughness: 0.74,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const capeUpper = makeShadowed(new THREE.BoxGeometry(0.46, 0.58, 0.035), capeMat);
  capeUpper.position.set(0, -0.28, -0.05);
  capeUpper.rotation.x = 0.18;
  const capeTrim = makeShadowed(new THREE.BoxGeometry(0.47, 0.07, 0.042), goldMat);
  capeTrim.position.set(0, -0.56, -0.10);
  capeTrim.rotation.x = 0.18;
  capePivot.add(capeUpper, capeTrim);
  torsoPivot.add(capePivot);

  // === HEAD, SWEPT GOLDEN HAIR & HERO WIND CAP (clean heroic proportions!) ===
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.66, 0);
  torsoPivot.add(headPivot);

  const neck = makeShadowed(new THREE.CylinderGeometry(0.075, 0.085, 0.12, 8), skinMat);
  neck.position.y = 0.04;
  const head = makeShadowed(new THREE.SphereGeometry(0.185, 16, 14), skinMat);
  head.scale.set(0.95, 1.06, 0.96);
  head.position.y = 0.22;

  // Expressive stylized eyes & brows (clean dark cobalt)
  const eyeMat = new THREE.MeshBasicMaterial({ color: '#14243E' });
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), eyeMat);
  eyeL.scale.set(0.8, 1.25, 0.5);
  eyeL.position.set(-0.068, 0.22, 0.162);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.068;

  // Swept golden hair fringe & side locks
  const hairMat = clothMat('#E8B838', 0.62);
  const bangsL = makeShadowed(new THREE.ConeGeometry(0.075, 0.20, 6), hairMat);
  bangsL.rotation.set(0.35, 0, 0.42);
  bangsL.position.set(-0.11, 0.27, 0.12);
  const bangsR = makeShadowed(new THREE.ConeGeometry(0.075, 0.20, 6), hairMat);
  bangsR.rotation.set(0.35, 0, -0.42);
  bangsR.position.set(0.11, 0.27, 0.12);
  const hairBack = makeShadowed(new THREE.SphereGeometry(0.195, 12, 10), hairMat);
  hairBack.scale.set(1.0, 0.92, 0.95);
  hairBack.position.set(0, 0.24, -0.04);

  // Iconic swept emerald Hero Wind Cap
  const capCrown = makeShadowed(new THREE.ConeGeometry(0.215, 0.36, 10), tunicMat);
  capCrown.rotation.x = -0.35;
  capCrown.position.set(0, 0.38, -0.05);
  const capRim = makeShadowed(new THREE.TorusGeometry(0.185, 0.032, 8, 14), tunicTrimMat);
  capRim.rotation.x = Math.PI / 2 - 0.16;
  capRim.position.set(0, 0.29, 0.0);

  const capTailPivot = new THREE.Group();
  capTailPivot.position.set(0, 0.42, -0.14);
  const capTail = makeShadowed(new THREE.ConeGeometry(0.11, 0.46, 8), tunicMat);
  capTail.rotation.x = -Math.PI * 0.62;
  capTail.position.set(0, -0.05, -0.18);
  capTailPivot.add(capTail);

  headPivot.add(neck, head, eyeL, eyeR, bangsL, bangsR, hairBack, capCrown, capRim, capTailPivot);

  // === RIGHT ARM & RUNIC GALE BROADSWORD ===
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.285, 0.56, 0);
  torsoPivot.add(rightArmPivot);

  const rUpper = makeShadowed(new THREE.CapsuleGeometry(0.072, 0.24, 6, 8), sleeveMat);
  rUpper.position.y = -0.16;
  const rBracer = makeShadowed(new THREE.CylinderGeometry(0.078, 0.068, 0.22, 8), leatherMat);
  rBracer.position.y = -0.40;
  const rHand = makeShadowed(new THREE.SphereGeometry(0.068, 8, 8), skinMat);
  rHand.position.y = -0.53;
  rightArmPivot.add(rUpper, rBracer, rHand);

  // Heroic Gale Broadsword mounted cleanly in right hand pointing forward (+Z)
  const swordGroup = new THREE.Group();
  swordGroup.position.set(0, -0.54, 0.04);
  swordGroup.rotation.x = Math.PI * 0.42;

  const hilt = makeShadowed(new THREE.CylinderGeometry(0.026, 0.030, 0.26, 8), leatherMat);
  hilt.position.y = -0.04;
  const pommel = makeShadowed(new THREE.OctahedronGeometry(0.055, 0), goldMat);
  pommel.position.y = -0.19;
  const crossguard = makeShadowed(new THREE.BoxGeometry(0.32, 0.065, 0.075), goldMat);
  crossguard.position.y = 0.10;
  const blade = makeShadowed(new THREE.BoxGeometry(0.115, 1.05, 0.032), steelMat);
  blade.position.y = 0.64;
  const bladeTip = makeShadowed(new THREE.ConeGeometry(0.075, 0.26, 4), steelMat);
  bladeTip.rotation.y = Math.PI / 4;
  bladeTip.scale.set(1.05, 1.0, 0.30);
  bladeTip.position.y = 1.29;
  const runeFuller = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.84, 0.038), swordGlowMat);
  runeFuller.position.y = 0.58;

  swordGroup.add(hilt, pommel, crossguard, blade, bladeTip, runeFuller);
  rightArmPivot.add(swordGroup);

  // === LEFT ARM & CARVED AZURE SEA-CREST KITE SHIELD ===
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.285, 0.56, 0);
  torsoPivot.add(leftArmPivot);

  const lUpper = makeShadowed(new THREE.CapsuleGeometry(0.072, 0.24, 6, 8), sleeveMat);
  lUpper.position.y = -0.16;
  const lBracer = makeShadowed(new THREE.CylinderGeometry(0.078, 0.068, 0.22, 8), leatherMat);
  lBracer.position.y = -0.40;
  const lHand = makeShadowed(new THREE.SphereGeometry(0.068, 8, 8), skinMat);
  lHand.position.y = -0.53;
  leftArmPivot.add(lUpper, lBracer, lHand);

  // Sculpted Azure & Gold Kite Shield on left forearm
  const shieldGroup = new THREE.Group();
  shieldGroup.position.set(-0.08, -0.42, 0.12);
  shieldGroup.rotation.set(0.1, -0.35, 0);

  const shieldRim = makeShadowed(new THREE.CylinderGeometry(0.34, 0.20, 0.055, 6), steelMat);
  shieldRim.rotation.x = Math.PI / 2;
  shieldRim.scale.set(0.88, 1.0, 1.28);
  const shieldFace = makeShadowed(new THREE.CylinderGeometry(0.29, 0.16, 0.065, 6), clothMat('#1C56A8', 0.45));
  shieldFace.rotation.x = Math.PI / 2;
  shieldFace.scale.set(0.86, 1.0, 1.25);
  const crestGem = makeShadowed(new THREE.OctahedronGeometry(0.11, 0), goldMat);
  crestGem.scale.set(1.0, 1.25, 0.35);
  crestGem.position.set(0, 0.04, 0.036);
  const crestWing = makeShadowed(new THREE.BoxGeometry(0.34, 0.055, 0.03), goldMat);
  crestWing.position.set(0, 0.08, 0.035);

  shieldGroup.add(shieldRim, shieldFace, crestGem, crestWing);
  leftArmPivot.add(shieldGroup);

  // Glowing Parry Shield Ring
  const shieldGlow = new THREE.Mesh(
    new THREE.RingGeometry(0.55, 0.88, 24),
    new THREE.MeshBasicMaterial({ color: PALETTE.runeCyan, side: THREE.DoubleSide, transparent: true, opacity: 0.90 }),
  );
  shieldGlow.position.set(0, 1.12, 0.68);
  shieldGlow.visible = false;
  bodyPivot.add(shieldGlow);

  // Swept Stylized Paraglider Canopy overhead
  const gliderGroup = new THREE.Group();
  gliderGroup.position.set(0, 2.38, -0.05);
  const gParts: THREE.BufferGeometry[] = [];
  const spar = new THREE.CylinderGeometry(0.045, 0.045, 3.2, 6);
  spar.rotateZ(Math.PI * 0.5);
  gParts.push(colorizeGeometry(spar, PALETTE.hullTrim));

  const wingL = new THREE.ConeGeometry(0.95, 1.85, 4);
  wingL.scale(0.14, 1.0, 0.85);
  wingL.rotateZ(Math.PI * 0.54);
  wingL.translate(-0.90, 0.18, 0);
  gParts.push(colorizeGeometry(wingL, PALETTE.sailCrimson));

  const wingR = new THREE.ConeGeometry(0.95, 1.85, 4);
  wingR.scale(0.14, 1.0, 0.85);
  wingR.rotateZ(-Math.PI * 0.54);
  wingR.translate(0.90, 0.18, 0);
  gParts.push(colorizeGeometry(wingR, PALETTE.sailCrimson));

  const centerSail = new THREE.BoxGeometry(0.76, 0.06, 1.22);
  centerSail.translate(0, 0.24, 0);
  gParts.push(colorizeGeometry(centerSail, PALETTE.surgeGold));

  const gliderMesh = new THREE.Mesh(mergeColoredGeometries(gParts), toonMaterial);
  gliderMesh.castShadow = true;
  gliderGroup.add(gliderMesh);
  gliderGroup.visible = false;
  bodyPivot.add(gliderGroup);

  // Sweeping Wind-Waker Sword Slash Arc VFX
  const slashArcGeom = new THREE.RingGeometry(1.05, 2.95, 26, 1, -Math.PI * 0.50, Math.PI);
  slashArcGeom.rotateX(-Math.PI / 2);
  const slashArcMat = new THREE.MeshBasicMaterial({
    color: PALETTE.runeCyan,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const slashArcMesh = new THREE.Mesh(slashArcGeom, slashArcMat);
  slashArcMesh.position.set(0, 1.18, 0.42);
  root.add(slashArcMesh);

  // Glowing Grapple Rope
  const grappleLinePositions = new Float32Array(6);
  const lineGeom = new THREE.BufferGeometry();
  lineGeom.setAttribute('position', new THREE.BufferAttribute(grappleLinePositions, 3));
  const grappleLine = new THREE.Line(lineGeom, new THREE.LineBasicMaterial({ color: PALETTE.surgeGold }));
  grappleLine.frustumCulled = false;
  grappleLine.visible = false;

  return {
    root,
    bodyPivot,
    actor: null,
    torsoPivot,
    headPivot,
    leftLegPivot,
    rightLegPivot,
    leftArmPivot,
    rightArmPivot,
    capePivot,
    capTailPivot,
    swordGlowMat,
    shieldGlow,
    gliderGroup,
    slashArcMesh,
    slashArcMat,
    grappleLine,
    grappleLinePositions,
  };
}
