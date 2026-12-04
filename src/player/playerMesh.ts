import * as THREE from 'three';
import { PALETTE } from '../core/palette';
import type { AnimatedGltfActor, AssetLibrary } from '../world/assetLibrary';
import { colorizeGeometry, mergeColoredGeometries } from '../world/sculptedMeshes';

export interface HeroRig {
  root: THREE.Group;
  bodyPivot: THREE.Group;
  actor: AnimatedGltfActor | null;
  shieldGlow: THREE.Mesh;
  gliderGroup: THREE.Group;
  slashArcMesh: THREE.Mesh;
  slashArcMat: THREE.MeshBasicMaterial;
  grappleLine: THREE.Line;
  grappleLinePositions: Float32Array;
}

/**
 * Builds the Hero rig using the rigged & animated CC0 KayKit Adventurer (.glb)
 * paired with our cel-shaded Paraglider canopy, sweeping sword slash arc,
 * glowing parry ring, and taut golden Grapple Rope.
 */
export function buildHeroRig(toonMaterial: THREE.Material, assets: AssetLibrary): HeroRig {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const actor = assets.createAnimatedActor('hero', 1.85);
  if (actor) {
    // Strip built-in Rogue weapons (crossbows, knives, throwables) and equip real CC0 Sword & Crest Shield!
    actor.hideMeshesMatching(['crossbow', 'knife', 'throwable', 'bow', 'quiver', 'dagger']);

    const rightHandSlot = actor.findBone('handslot.r') ?? actor.findBone('hand.r');
    const swordMesh = assets.createEquipmentMesh('sword', 1.08, true);
    if (rightHandSlot && swordMesh) {
      rightHandSlot.add(swordMesh);
    }

    const leftHandSlot = actor.findBone('handslot.l') ?? actor.findBone('hand.l');
    const shieldMesh = assets.createEquipmentMesh('shield', 1.0, true);
    if (leftHandSlot && shieldMesh) {
      leftHandSlot.add(shieldMesh);
    }

    bodyPivot.add(actor.root);
  } else {
    // Fallback minimal silhouette only if GLB failed to load
    const fallback = new THREE.Mesh(colorizeGeometry(new THREE.ConeGeometry(0.45, 1.7, 8), PALETTE.heroTunic), toonMaterial);
    fallback.position.y = 0.85;
    bodyPivot.add(fallback);
  }

  // Contact shadow disc under feet for grounded 3D feel
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.55, 16),
    new THREE.MeshBasicMaterial({ color: '#0A1A32', transparent: true, opacity: 0.36, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.04;
  root.add(shadow);

  // Glowing Parry Shield Ring
  const shieldGlow = new THREE.Mesh(
    new THREE.RingGeometry(0.52, 0.82, 18),
    new THREE.MeshBasicMaterial({ color: PALETTE.runeCyan, side: THREE.DoubleSide, transparent: true, opacity: 0.88 }),
  );
  shieldGlow.position.set(0, 1.05, 0.65);
  shieldGlow.visible = false;
  bodyPivot.add(shieldGlow);

  // Swept Stylized Paraglider Canopy overhead
  const gliderGroup = new THREE.Group();
  gliderGroup.position.set(0, 2.45, -0.05);
  const gParts: THREE.BufferGeometry[] = [];
  const spar = new THREE.CylinderGeometry(0.045, 0.045, 3.1, 6);
  spar.rotateZ(Math.PI * 0.5);
  gParts.push(colorizeGeometry(spar, PALETTE.hullTrim));

  const wingL = new THREE.ConeGeometry(0.95, 1.8, 4);
  wingL.scale(0.14, 1.0, 0.85);
  wingL.rotateZ(Math.PI * 0.54);
  wingL.translate(-0.88, 0.18, 0);
  gParts.push(colorizeGeometry(wingL, PALETTE.sailCrimson));

  const wingR = new THREE.ConeGeometry(0.95, 1.8, 4);
  wingR.scale(0.14, 1.0, 0.85);
  wingR.rotateZ(-Math.PI * 0.54);
  wingR.translate(0.88, 0.18, 0);
  gParts.push(colorizeGeometry(wingR, PALETTE.sailCrimson));

  const centerSail = new THREE.BoxGeometry(0.76, 0.06, 1.18);
  centerSail.translate(0, 0.24, 0);
  gParts.push(colorizeGeometry(centerSail, PALETTE.surgeGold));

  gliderGroup.add(new THREE.Mesh(mergeColoredGeometries(gParts), toonMaterial));
  gliderGroup.visible = false;
  bodyPivot.add(gliderGroup);

  // Sweeping Sword Slash Arc VFX
  const slashArcGeom = new THREE.RingGeometry(1.15, 2.65, 18, 1, -Math.PI * 0.44, Math.PI * 0.88);
  slashArcGeom.rotateX(-Math.PI / 2);
  const slashArcMat = new THREE.MeshBasicMaterial({
    color: PALETTE.runeCyan,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const slashArcMesh = new THREE.Mesh(slashArcGeom, slashArcMat);
  slashArcMesh.position.set(0, 1.08, 0.35);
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
    actor,
    shieldGlow,
    gliderGroup,
    slashArcMesh,
    slashArcMat,
    grappleLine,
    grappleLinePositions,
  };
}
