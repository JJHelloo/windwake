import * as THREE from 'three';

export const PALETTE = {
  // Ocean cel bands
  oceanDeep: new THREE.Color('#0E4D92'),
  oceanMid: new THREE.Color('#1885C7'),
  oceanShallow: new THREE.Color('#2ED3C6'),
  oceanFoam: new THREE.Color('#F4FBFF'),

  // Sky & Lighting
  sunWarm: new THREE.Color('#FFF4D6'),
  shadowCobalt: new THREE.Color('#2B4C7E'),
  skyZenith: new THREE.Color('#1F7AEB'),
  skyHorizon: new THREE.Color('#B5EBFD'),
  skyGround: new THREE.Color('#1A5790'),
  fogTint: new THREE.Color('#9EDFF9'),

  // Boat & Focal Accents
  hullCedar: new THREE.Color('#AF5D2C'),
  hullTrim: new THREE.Color('#E0B55D'),
  hullKeel: new THREE.Color('#542F1E'),
  sailCrimson: new THREE.Color('#E53D3D'),
  sailCream: new THREE.Color('#FFF5E1'),
  surgeGold: new THREE.Color('#FFD147'),
  heroTunic: new THREE.Color('#2EB85C'),
  heroSkin: new THREE.Color('#F7C89E'),
  heroHair: new THREE.Color('#F5C842'),
  outlineInk: new THREE.Color('#1A2B49'),

  // Islands, Ruins & Combat
  sandWarm: new THREE.Color('#F2D388'),
  grassBright: new THREE.Color('#47BD61'),
  grassLush: new THREE.Color('#2C9A4B'),
  rockSlate: new THREE.Color('#68798C'),
  basaltDark: new THREE.Color('#424C5C'),
  ruinStone: new THREE.Color('#D9D0BE'),
  runeCyan: new THREE.Color('#3CF2E6'),
  enemyCarapace: new THREE.Color('#7B2D4E'),
  enemyTelegraph: new THREE.Color('#FF4B4B'),
  orbMagenta: new THREE.Color('#FF38B8'),
  serpentTeal: new THREE.Color('#1A7A76'),
  serpentBelly: new THREE.Color('#7CE8C8'),
  serpentSpine: new THREE.Color('#FF8B2E'),
  woodTower: new THREE.Color('#8C5430'),
} as const;

export const SUN_DIRECTION = new THREE.Vector3(-0.52, 0.67, -0.53).normalize();
