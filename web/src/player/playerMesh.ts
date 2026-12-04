import * as THREE from 'three';
import { PALETTE } from '../core/palette';
import { makeColoredBox } from '../world/islands';

export interface HeroRig {
  root: THREE.Group;
  bodyPivot: THREE.Group;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
  swordArm: THREE.Group;
  shieldArm: THREE.Group;
  shieldGlow: THREE.Mesh;
  gliderGroup: THREE.Group;
  slashArcMesh: THREE.Mesh;
  slashArcMat: THREE.MeshBasicMaterial;
  grappleLine: THREE.Line;
  grappleLinePositions: Float32Array;
}

export function buildHeroRig(toonMaterial: THREE.Material): HeroRig {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // Legs
  const legGeom = makeColoredBox(0.20, 0.56, 0.22, PALETTE.hullKeel);
  const leftLeg = new THREE.Mesh(legGeom, toonMaterial);
  leftLeg.position.set(-0.14, 0.28, 0);
  const rightLeg = new THREE.Mesh(legGeom, toonMaterial);
  rightLeg.position.set(0.14, 0.28, 0);
  bodyPivot.add(leftLeg, rightLeg);

  // Tunic torso & belt
  const torso = new THREE.Mesh(makeColoredBox(0.52, 0.68, 0.36, PALETTE.heroTunic), toonMaterial);
  torso.position.y = 0.86;
  const belt = new THREE.Mesh(makeColoredBox(0.55, 0.11, 0.39, PALETTE.hullKeel), toonMaterial);
  belt.position.y = 0.64;
  bodyPivot.add(torso, belt);

  // Head, bangs & swept emerald cap
  const head = new THREE.Mesh(makeColoredBox(0.42, 0.42, 0.40, PALETTE.heroSkin), toonMaterial);
  head.position.set(0, 1.40, 0.02);
  const hair = new THREE.Mesh(makeColoredBox(0.44, 0.14, 0.14, PALETTE.heroHair), toonMaterial);
  hair.position.set(0, 1.54, 0.20);
  const cap = new THREE.Mesh(makeColoredBox(0.46, 0.18, 0.48, PALETTE.heroTunic), toonMaterial);
  cap.position.set(0, 1.64, -0.04);
  const capTail = new THREE.Mesh(makeColoredBox(0.24, 0.14, 0.42, PALETTE.heroTunic), toonMaterial);
  capTail.position.set(0, 1.60, -0.38);
  bodyPivot.add(head, hair, cap, capTail);

  // Sword arm & glowing broadsword
  const swordArm = new THREE.Group();
  swordArm.position.set(0.36, 1.06, 0);
  const armR = new THREE.Mesh(makeColoredBox(0.16, 0.46, 0.16, PALETTE.heroTunic), toonMaterial);
  armR.position.set(0, -0.18, 0);
  const hilt = new THREE.Mesh(makeColoredBox(0.42, 0.10, 0.10, PALETTE.surgeGold), toonMaterial);
  hilt.position.set(0, -0.40, 0.20);
  const blade = new THREE.Mesh(makeColoredBox(0.10, 0.14, 1.38, PALETTE.oceanFoam), toonMaterial);
  blade.position.set(0, -0.40, 0.88);
  swordArm.add(armR, hilt, blade);
  bodyPivot.add(swordArm);

  // Shield arm & parry aura
  const shieldArm = new THREE.Group();
  shieldArm.position.set(-0.36, 1.04, 0.06);
  const armL = new THREE.Mesh(makeColoredBox(0.16, 0.44, 0.16, PALETTE.heroTunic), toonMaterial);
  armL.position.set(0, -0.18, 0);
  const shield = new THREE.Mesh(makeColoredBox(0.12, 0.68, 0.56, PALETTE.hullCedar), toonMaterial);
  shield.position.set(-0.10, -0.24, 0.22);
  const shieldEmblem = new THREE.Mesh(makeColoredBox(0.15, 0.34, 0.26, PALETTE.surgeGold), toonMaterial);
  shieldEmblem.position.set(-0.11, -0.24, 0.22);
  const shieldGlow = new THREE.Mesh(
    new THREE.RingGeometry(0.45, 0.72, 16),
    new THREE.MeshBasicMaterial({ color: PALETTE.runeCyan, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }),
  );
  shieldGlow.position.set(0, -0.15, 0.56);
  shieldGlow.visible = false;
  shieldArm.add(armL, shield, shieldEmblem, shieldGlow);
  bodyPivot.add(shieldArm);

  // Paraglider canopy (hidden until gliding)
  const gliderGroup = new THREE.Group();
  gliderGroup.position.set(0, 2.35, -0.05);
  const bar = new THREE.Mesh(makeColoredBox(2.9, 0.08, 0.08, PALETTE.hullTrim), toonMaterial);
  const wingL = new THREE.Mesh(makeColoredBox(1.55, 0.06, 1.25, PALETTE.sailCrimson), toonMaterial);
  wingL.position.set(-0.78, 0.14, 0);
  wingL.rotation.z = -0.16;
  const wingR = new THREE.Mesh(makeColoredBox(1.55, 0.06, 1.25, PALETTE.sailCrimson), toonMaterial);
  wingR.position.set(0.78, 0.14, 0);
  wingR.rotation.z = 0.16;
  const centerStripe = new THREE.Mesh(makeColoredBox(0.65, 0.08, 1.28, PALETTE.surgeGold), toonMaterial);
  centerStripe.position.set(0, 0.22, 0);
  gliderGroup.add(bar, wingL, wingR, centerStripe);
  gliderGroup.visible = false;
  bodyPivot.add(gliderGroup);

  // Sweeping cel-shaded sword slash arc VFX
  const slashArcGeom = new THREE.RingGeometry(1.15, 2.55, 18, 1, -Math.PI * 0.42, Math.PI * 0.84);
  slashArcGeom.rotateX(-Math.PI / 2);
  const slashArcMat = new THREE.MeshBasicMaterial({
    color: PALETTE.runeCyan,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const slashArcMesh = new THREE.Mesh(slashArcGeom, slashArcMat);
  slashArcMesh.position.set(0, 1.02, 0.25);
  root.add(slashArcMesh);

  // Glowing taut Grapple Rope (world space line)
  const grappleLinePositions = new Float32Array(6);
  const lineGeom = new THREE.BufferGeometry();
  lineGeom.setAttribute('position', new THREE.BufferAttribute(grappleLinePositions, 3));
  const grappleLine = new THREE.Line(
    lineGeom,
    new THREE.LineBasicMaterial({ color: PALETTE.surgeGold }),
  );
  grappleLine.frustumCulled = false;
  grappleLine.visible = false;

  return {
    root,
    bodyPivot,
    leftLeg,
    rightLeg,
    swordArm,
    shieldArm,
    shieldGlow,
    gliderGroup,
    slashArcMesh,
    slashArcMat,
    grappleLine,
    grappleLinePositions,
  };
}
