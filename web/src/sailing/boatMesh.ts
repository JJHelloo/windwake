import * as THREE from 'three';
import { PALETTE, SUN_DIRECTION } from '../core/palette';
import type { AssetLibrary } from '../world/assetLibrary';
import { OCEAN_CONFIG } from '../world/oceanConfig';
import { colorizeGeometry, mergeColoredGeometries } from '../world/sculptedMeshes';

export interface ProceduralBoatRig {
  root: THREE.Group;
  rudderPivot: THREE.Group;
  mastPivot: THREE.Group;
  pennantPivot: THREE.Group;
  sailMaterial: THREE.ShaderMaterial;
  heroPivot: THREE.Group;
}

/**
 * Sculpted Talking Sailboat ("Boreas, Spirit of the Gales"):
 * Graceful crimson-and-cream hull, curved dragonhead prow with glowing eyes & hanging lantern,
 * rounded mast & yardarms, billowing sun-crest sail, and sculpted seated hero at the tiller.
 */
export function buildProceduralBoatRig(toonMaterial: THREE.Material, assets?: AssetLibrary): ProceduralBoatRig {
  const root = new THREE.Group();

  // 1. Curved hull + sculpted dragonhead prow + bow lantern
  root.add(new THREE.Mesh(buildSculptedHullGeometry(), toonMaterial));

  const lantern = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.20, 0),
    new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold }),
  );
  lantern.position.set(0, 1.35, 3.62);
  root.add(lantern);

  // 2. Articulated Rudder
  const rudderPivot = new THREE.Group();
  rudderPivot.position.set(0, 0.32, -2.28);
  rudderPivot.add(new THREE.Mesh(buildRudderGeometry(), toonMaterial));
  root.add(rudderPivot);

  // 3. Rotating Mast, Yardarm & Billowing Sail
  const mastPivot = new THREE.Group();
  mastPivot.position.set(0, 0.45, 0.35);
  mastPivot.add(new THREE.Mesh(buildMastGeometry(), toonMaterial));

  const sailMaterial = createSailClothMaterial();
  mastPivot.add(new THREE.Mesh(buildSailGeometry(14, 16), sailMaterial));
  root.add(mastPivot);

  // 4. Downwind Masthead Pennant
  const pennantPivot = new THREE.Group();
  pennantPivot.position.set(0, 5.15, 0.35);
  pennantPivot.add(new THREE.Mesh(buildPennantGeometry(), toonMaterial));
  root.add(pennantPivot);

  // 5. Real KayKit Adventurer Hero at the helm (hidden when disembarked on foot!)
  const heroPivot = new THREE.Group();
  heroPivot.position.set(0, 0.36, -1.48);
  const helmActor = assets?.createAnimatedActor('hero', 1.52);
  if (helmActor) {
    helmActor.root.traverse((obj) => {
      const n = obj.name.toLowerCase();
      if (n.includes('crossbow') || n.includes('bow') || n.includes('quiver')) {
        obj.visible = false;
      }
    });
    heroPivot.add(helmActor.root);
  } else {
    heroPivot.add(new THREE.Mesh(buildSeatedHeroGeometry(), toonMaterial));
  }
  root.add(heroPivot);

  return { root, rudderPivot, mastPivot, pennantPivot, sailMaterial, heroPivot };
}

function createSailClothMaterial(): THREE.ShaderMaterial {
  const texLoader = new THREE.TextureLoader();
  const sailTex = texLoader.load('/textures/sail-crest.jpg');
  sailTex.colorSpace = THREE.SRGBColorSpace;

  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uSailMap: { value: sailTex },
      uBillowAmount: { value: 0.72 },
      uFlutterAmount: { value: 0.06 },
      uFlutterSpeed: { value: 8.0 },
      uSurgeGlow: { value: 0.0 },
      uSunDir: { value: SUN_DIRECTION.clone() },
      uSunColor: { value: PALETTE.sunWarm.clone() },
      uShadowColor: { value: PALETTE.shadowCobalt.clone() },
      uSurgeGlowColor: { value: PALETTE.surgeGold.clone() },
      uFogColor: { value: PALETTE.fogTint.clone() },
      uFogNear: { value: OCEAN_CONFIG.fogNear },
      uFogFar: { value: OCEAN_CONFIG.fogFar },
    },
    vertexShader: /* glsl */ `
      attribute vec3 color;
      uniform float uTime;
      uniform float uBillowAmount;
      uniform float uFlutterAmount;
      uniform float uFlutterSpeed;

      varying vec3 vColor;
      varying vec3 vNormalWS;
      varying vec3 vPosWS;
      varying vec2 vUv;

      void main() {
        vColor = color;
        vUv = uv;

        vec3 pos = position;
        float verticalPin = sin(uv.y * 3.14159265);
        float horizPin = mix(0.55, 1.0, sin(uv.x * 3.14159265));
        float mask = verticalPin * horizPin;

        float flutter = sin(uTime * uFlutterSpeed + uv.x * 9.0 + uv.y * 5.0) * uFlutterAmount * (1.0 - uv.y * 0.7);
        float zOff = mask * uBillowAmount + flutter;
        pos.z += zOff;
        pos.x *= 1.0 - abs(zOff) * 0.045;

        vec3 dispNorm = normalize(normal + vec3((uv.x - 0.5) * uBillowAmount * 0.85, (uv.y - 0.5) * uBillowAmount * 0.95, 0.0));
        vec4 worldPos = modelMatrix * vec4(pos, 1.0);
        vPosWS = worldPos.xyz;
        vNormalWS = normalize(mat3(modelMatrix) * dispNorm);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform sampler2D uSailMap;
      uniform float uSurgeGlow;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uShadowColor;
      uniform vec3 uSurgeGlowColor;
      uniform vec3 uFogColor;
      uniform float uFogNear;
      uniform float uFogFar;

      varying vec3 vColor;
      varying vec3 vNormalWS;
      varying vec3 vPosWS;
      varying vec2 vUv;

      void main() {
        vec3 n = normalize(vNormalWS);
        if (!gl_FrontFacing) n = -n;
        vec3 l = normalize(uSunDir);

        float ndotl = dot(n, l);
        float directBand = smoothstep(-0.08, 0.05, ndotl);
        float transmit = clamp(-ndotl, 0.0, 1.0) * 0.38;
        float lit = clamp(directBand + transmit, 0.0, 1.0);

        vec3 texCol = texture2D(uSailMap, vUv).rgb;
        vec3 shadowCol = texCol * mix(vec3(1.0), uShadowColor, 0.55);
        vec3 col = mix(shadowCol, texCol * uSunColor, lit);

        float edge = smoothstep(0.34, 0.49, max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)));
        float pulse = 0.72 + 0.28 * sin(uTime * 10.0);
        col += uSurgeGlowColor * (uSurgeGlow * (0.20 + edge * 0.95) * pulse);

        float fogT = smoothstep(uFogNear, uFogFar, length(cameraPosition - vPosWS));
        col = mix(col, uFogColor, fogT);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

function buildSculptedHullGeometry(): THREE.BufferGeometry {
  const verts: number[] = [];
  const cols: number[] = [];
  const tri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, col: THREE.Color) => {
    verts.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    cols.push(col.r, col.g, col.b, col.r, col.g, col.b, col.r, col.g, col.b);
  };
  const quad = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, col: THREE.Color) => {
    tri(a, b, c, col);
    tri(a, c, d, col);
  };

  const stations = [
    { z: -2.30, hw: 0.72, botY: -0.25, deckY: 0.42, topY: 0.78 },
    { z: -1.20, hw: 1.08, botY: -0.46, deckY: 0.34, topY: 0.68 },
    { z:  0.20, hw: 1.16, botY: -0.50, deckY: 0.32, topY: 0.66 },
    { z:  1.45, hw: 0.84, botY: -0.36, deckY: 0.38, topY: 0.80 },
    { z:  2.45, hw: 0.26, botY: -0.02, deckY: 0.56, topY: 1.08 },
    { z:  3.05, hw: 0.05, botY:  0.48, deckY: 0.88, topY: 1.40 },
  ];

  // King-of-Red-Lions inspired crimson outer hull + cream trim + warm cedar deck!
  const hullRed = PALETTE.sailCrimson;
  const hullDark = new THREE.Color('#8E2121');
  const deckCol = PALETTE.hullTrim;

  for (let i = 0; i < stations.length - 1; i++) {
    const s0 = stations[i];
    const s1 = stations[i + 1];
    const aKeel = new THREE.Vector3(0, s0.botY, s0.z);
    const bKeel = new THREE.Vector3(0, s1.botY, s1.z);
    const aMidL = new THREE.Vector3(-s0.hw * 0.86, THREE.MathUtils.lerp(s0.botY, s0.topY, 0.44), s0.z);
    const bMidL = new THREE.Vector3(-s1.hw * 0.86, THREE.MathUtils.lerp(s1.botY, s1.topY, 0.44), s1.z);
    const aTopL = new THREE.Vector3(-s0.hw, s0.topY, s0.z);
    const bTopL = new THREE.Vector3(-s1.hw, s1.topY, s1.z);
    const aMidR = new THREE.Vector3(s0.hw * 0.86, THREE.MathUtils.lerp(s0.botY, s0.topY, 0.44), s0.z);
    const bMidR = new THREE.Vector3(s1.hw * 0.86, THREE.MathUtils.lerp(s1.botY, s1.topY, 0.44), s1.z);
    const aTopR = new THREE.Vector3(s0.hw, s0.topY, s0.z);
    const bTopR = new THREE.Vector3(s1.hw, s1.topY, s1.z);

    // Outer hull planks (solid outward normals)
    quad(aKeel, bKeel, bMidL, aMidL, hullDark);
    quad(aMidL, bMidL, bTopL, aTopL, hullRed);
    quad(aKeel, aMidR, bMidR, bKeel, hullDark);
    quad(aMidR, aTopR, bTopR, bMidR, hullRed);

    // Solid inner hull walls & warm cedar deck (inward-facing normals so cockpit looks solid from behind!)
    const aDeckL = new THREE.Vector3(-s0.hw * 0.80, s0.deckY, s0.z);
    const bDeckL = new THREE.Vector3(-s1.hw * 0.80, s1.deckY, s1.z);
    const aDeckR = new THREE.Vector3(s0.hw * 0.80, s0.deckY, s0.z);
    const bDeckR = new THREE.Vector3(s1.hw * 0.80, s1.deckY, s1.z);
    quad(aDeckL, bDeckL, bDeckR, aDeckR, deckCol);
    quad(aTopL, aDeckL, bDeckL, bTopL, PALETTE.sailCream);
    quad(aTopR, bTopR, bDeckR, aDeckR, PALETTE.sailCream);
    // Solid cream gunwale rim connecting outer & inner walls
    const aRimL = new THREE.Vector3(-s0.hw * 0.84, s0.topY, s0.z);
    const bRimL = new THREE.Vector3(-s1.hw * 0.84, s1.topY, s1.z);
    const aRimR = new THREE.Vector3(s0.hw * 0.84, s0.topY, s0.z);
    const bRimR = new THREE.Vector3(s1.hw * 0.84, s1.topY, s1.z);
    quad(aTopL, bTopL, bRimL, aRimL, PALETTE.sailCream);
    quad(aRimR, bRimR, bTopR, aTopR, PALETTE.sailCream);
  }

  // Stern transom
  const st = stations[0];
  const sKeel = new THREE.Vector3(0, st.botY, st.z);
  const sMidL = new THREE.Vector3(-st.hw * 0.86, THREE.MathUtils.lerp(st.botY, st.topY, 0.44), st.z);
  const sMidR = new THREE.Vector3(st.hw * 0.86, THREE.MathUtils.lerp(st.botY, st.topY, 0.44), st.z);
  const sTopL = new THREE.Vector3(-st.hw, st.topY, st.z);
  const sTopR = new THREE.Vector3(st.hw, st.topY, st.z);
  tri(sKeel, sMidL, sMidR, hullDark);
  quad(sMidL, sTopL, sTopR, sMidR, hullRed);

  const hullCore = new THREE.BufferGeometry();
  hullCore.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  hullCore.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  hullCore.computeVertexNormals();

  // Sculpted Dragon/Bird Prow Figurehead ("Boreas") + Benches + Keel
  const extras: THREE.BufferGeometry[] = [hullCore];

  const neck = new THREE.CylinderGeometry(0.16, 0.24, 0.95, 7);
  neck.rotateX(0.32);
  neck.translate(0, 1.55, 3.08);
  extras.push(colorizeGeometry(neck, hullRed));

  const dragonHead = new THREE.IcosahedronGeometry(0.30, 1);
  dragonHead.scale(0.85, 0.85, 1.35);
  dragonHead.translate(0, 2.04, 3.34);
  extras.push(colorizeGeometry(dragonHead, hullRed));

  const goldCrest = new THREE.ConeGeometry(0.18, 0.62, 6);
  goldCrest.rotateX(-0.7);
  goldCrest.translate(0, 2.26, 3.08);
  extras.push(colorizeGeometry(goldCrest, PALETTE.surgeGold));

  const goldMane = new THREE.ConeGeometry(0.24, 0.48, 6);
  goldMane.rotateX(Math.PI * 0.8);
  goldMane.translate(0, 1.72, 3.36);
  extras.push(colorizeGeometry(goldMane, PALETTE.surgeGold));

  // Glowing Boreas spirit eyes
  for (const ex of [-0.18, 0.18]) {
    const eye = new THREE.SphereGeometry(0.075, 6, 6);
    eye.translate(ex, 2.08, 3.44);
    extras.push(colorizeGeometry(eye, PALETTE.runeCyan));
  }

  // Benches & keel
  const bench1 = new THREE.BoxGeometry(1.50, 0.10, 0.46); bench1.translate(0, 0.54, -1.65);
  const bench2 = new THREE.BoxGeometry(1.75, 0.10, 0.38); bench2.translate(0, 0.50, 0.25);
  const keel = new THREE.BoxGeometry(0.12, 0.32, 3.20); keel.translate(0, -0.58, -0.10);
  extras.push(colorizeGeometry(bench1, PALETTE.hullTrim), colorizeGeometry(bench2, PALETTE.hullTrim), colorizeGeometry(keel, PALETTE.hullKeel));

  return mergeColoredGeometries(extras);
}

function buildRudderGeometry(): THREE.BufferGeometry {
  const blade = new THREE.BoxGeometry(0.10, 1.15, 0.72); blade.translate(0, -0.45, -0.42);
  const post = new THREE.CylinderGeometry(0.08, 0.08, 0.72, 7); post.translate(0, 0.20, -0.05);
  const tiller = new THREE.CylinderGeometry(0.05, 0.06, 0.96, 7); tiller.rotateX(Math.PI * 0.5); tiller.translate(0, 0.56, 0.48);
  return mergeColoredGeometries([
    colorizeGeometry(blade, PALETTE.hullKeel),
    colorizeGeometry(post, PALETTE.hullCedar),
    colorizeGeometry(tiller, PALETTE.hullTrim),
  ]);
}

function buildMastGeometry(): THREE.BufferGeometry {
  const mast = new THREE.CylinderGeometry(0.08, 0.13, 4.75, 8); mast.translate(0, 2.38, 0);
  const collar = new THREE.CylinderGeometry(0.19, 0.19, 0.15, 8); collar.translate(0, 4.45, 0);
  const yardTop = new THREE.CylinderGeometry(0.06, 0.07, 3.2, 7); yardTop.rotateZ(Math.PI * 0.5); yardTop.translate(0, 4.10, 0.14);
  const boomBot = new THREE.CylinderGeometry(0.055, 0.065, 2.9, 7); boomBot.rotateZ(Math.PI * 0.5); boomBot.translate(0, 1.25, 0.14);
  return mergeColoredGeometries([
    colorizeGeometry(mast, PALETTE.hullTrim),
    colorizeGeometry(collar, PALETTE.surgeGold),
    colorizeGeometry(yardTop, PALETTE.hullCedar),
    colorizeGeometry(boomBot, PALETTE.hullCedar),
  ]);
}

function buildSailGeometry(cols: number, rows: number): THREE.BufferGeometry {
  const vertCount = (cols + 1) * (rows + 1);
  const positions = new Float32Array(vertCount * 3);
  const normals = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const colors = new Float32Array(vertCount * 3);

  for (let y = 0; y <= rows; y++) {
    const v = y / rows;
    const width = THREE.MathUtils.lerp(2.68, 2.98, v);
    const py = THREE.MathUtils.lerp(1.28, 4.06, v);

    for (let x = 0; x <= cols; x++) {
      const u = x / cols;
      const px = (u - 0.5) * width;
      const idx = y * (cols + 1) + x;
      positions[idx * 3] = px; positions[idx * 3 + 1] = py; positions[idx * 3 + 2] = 0.16;
      normals[idx * 3] = 0; normals[idx * 3 + 1] = 0; normals[idx * 3 + 2] = 1;
      uvs[idx * 2] = u; uvs[idx * 2 + 1] = v;

      // Iconic warm parchment sail with crimson border & golden compass sun crest!
      const dx = u - 0.5;
      const dy = v - 0.52;
      const r = Math.hypot(dx, dy);
      const isBorder = u < 0.08 || u > 0.92 || v < 0.08 || v > 0.92;
      const isSun = r < 0.19;
      const isSwirl = r >= 0.22 && r < 0.30 && Math.sin(Math.atan2(dy, dx) * 6) > 0.2;
      const col = isSun ? PALETTE.sailCrimson : (isSwirl ? PALETTE.surgeGold : (isBorder ? PALETTE.sailCrimson : PALETTE.sailCream));
      colors[idx * 3] = col.r; colors[idx * 3 + 1] = col.g; colors[idx * 3 + 2] = col.b;
    }
  }

  const indices: number[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const bl = y * (cols + 1) + x;
      const br = bl + 1;
      const tl = bl + (cols + 1);
      const tr = tl + 1;
      indices.push(bl, br, tl, br, tr, tl);
    }
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.setIndex(indices);
  return g;
}

function buildPennantGeometry(): THREE.BufferGeometry {
  const c = new THREE.ConeGeometry(0.16, 1.55, 4);
  c.scale(0.15, 1.0, 1.0);
  c.rotateX(Math.PI * 0.5);
  c.translate(0, 0, 0.78);
  return colorizeGeometry(c, PALETTE.sailCrimson);
}

function buildSeatedHeroGeometry(): THREE.BufferGeometry {
  const torso = new THREE.ConeGeometry(0.32, 0.65, 8); torso.translate(0, 0.36, 0);
  const head = new THREE.IcosahedronGeometry(0.26, 1); head.translate(0, 0.84, 0.02);
  const cap = new THREE.ConeGeometry(0.30, 0.44, 8); cap.rotateX(-0.35); cap.translate(0, 1.08, -0.06);
  const capTail = new THREE.ConeGeometry(0.16, 0.48, 7); capTail.rotateX(-1.1); capTail.translate(0, 1.12, -0.32);
  return mergeColoredGeometries([
    colorizeGeometry(torso, PALETTE.heroTunic),
    colorizeGeometry(head, PALETTE.heroSkin),
    colorizeGeometry(cap, PALETTE.heroTunic),
    colorizeGeometry(capTail, PALETTE.heroTunic),
  ]);
}
