import * as THREE from 'three';
import { PALETTE, SUN_DIRECTION } from '../core/palette';
import { OCEAN_CONFIG } from '../world/oceanConfig';

export interface ProceduralBoatRig {
  root: THREE.Group;
  rudderPivot: THREE.Group;
  mastPivot: THREE.Group;
  pennantPivot: THREE.Group;
  sailMaterial: THREE.ShaderMaterial;
  heroPivot: THREE.Group;
}

export function buildProceduralBoatRig(toonMaterial: THREE.Material): ProceduralBoatRig {
  const root = new THREE.Group();

  // 1. Hull mesh
  const hullMesh = new THREE.Mesh(buildHullGeometry(), toonMaterial);
  root.add(hullMesh);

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
  const sailMesh = new THREE.Mesh(buildSailGeometry(14, 16), sailMaterial);
  mastPivot.add(sailMesh);
  root.add(mastPivot);

  // 4. Downwind Masthead Pennant
  const pennantPivot = new THREE.Group();
  pennantPivot.position.set(0, 5.15, 0.35);
  pennantPivot.add(new THREE.Mesh(buildPennantGeometry(), toonMaterial));
  root.add(pennantPivot);

  // 5. Stylized Low-Poly Helmsman Hero seated at the stern tiller
  const heroPivot = new THREE.Group();
  heroPivot.position.set(0, 0.62, -1.55);
  heroPivot.add(new THREE.Mesh(buildHelmsmanGeometry(), toonMaterial));
  root.add(heroPivot);

  return { root, rudderPivot, mastPivot, pennantPivot, sailMaterial, heroPivot };
}

function createSailClothMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uBillowAmount: { value: 0.72 },
      uFlutterAmount: { value: 0.06 },
      uFlutterSpeed: { value: 8.0 },
      uSurgeGlow: { value: 0.0 },
      uSunDir: { value: SUN_DIRECTION.clone() },
      uSunColor: { value: PALETTE.sunWarm },
      uShadowColor: { value: PALETTE.shadowCobalt },
      uSurgeGlowColor: { value: PALETTE.surgeGold },
      uFogColor: { value: PALETTE.fogTint },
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
        float transmit = clamp(-ndotl, 0.0, 1.0) * 0.36;
        float lit = clamp(directBand + transmit, 0.0, 1.0);

        vec3 shadowCol = vColor * uShadowColor;
        vec3 col = mix(shadowCol, vColor * uSunColor, lit);

        float edge = smoothstep(0.32, 0.49, max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)));
        float pulse = 0.72 + 0.28 * sin(uTime * 10.0);
        col += uSurgeGlowColor * (uSurgeGlow * (0.20 + edge * 0.95) * pulse);

        float fogT = smoothstep(uFogNear, uFogFar, length(cameraPosition - vPosWS));
        col = mix(col, uFogColor, fogT);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

// --- Pure procedural geometry helpers (flat-shaded vertex-colored low-poly meshes) ---

class PolyBuilder {
  private readonly verts: number[] = [];
  private readonly cols: number[] = [];

  tri(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, col: THREE.Color): void {
    this.verts.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    this.cols.push(col.r, col.g, col.b, col.r, col.g, col.b, col.r, col.g, col.b);
  }

  quad(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, col: THREE.Color): void {
    this.tri(a, b, c, col);
    this.tri(a, c, d, col);
  }

  box(center: THREE.Vector3, size: THREE.Vector3, col: THREE.Color): void {
    const hx = size.x * 0.5;
    const hy = size.y * 0.5;
    const hz = size.z * 0.5;
    const p = (dx: number, dy: number, dz: number) =>
      new THREE.Vector3(center.x + dx * hx, center.y + dy * hy, center.z + dz * hz);

    const p000 = p(-1, -1, -1), p100 = p(1, -1, -1), p110 = p(1, 1, -1), p010 = p(-1, 1, -1);
    const p001 = p(-1, -1, 1),  p101 = p(1, -1, 1),  p111 = p(1, 1, 1),  p011 = p(-1, 1, 1);

    this.quad(p001, p101, p111, p011, col);
    this.quad(p100, p000, p010, p110, col);
    this.quad(p010, p011, p111, p110, col);
    this.quad(p000, p100, p101, p001, col);
    this.quad(p101, p100, p110, p111, col);
    this.quad(p000, p001, p011, p010, col);
  }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.verts, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.cols, 3));
    g.computeVertexNormals();
    return g;
  }
}

function buildHullGeometry(): THREE.BufferGeometry {
  const b = new PolyBuilder();
  const stations = [
    { z: -2.30, hw: 0.72, botY: -0.25, deckY: 0.42, topY: 0.76 },
    { z: -1.20, hw: 1.06, botY: -0.46, deckY: 0.34, topY: 0.66 },
    { z:  0.20, hw: 1.14, botY: -0.50, deckY: 0.32, topY: 0.64 },
    { z:  1.45, hw: 0.82, botY: -0.36, deckY: 0.38, topY: 0.78 },
    { z:  2.45, hw: 0.24, botY: -0.02, deckY: 0.56, topY: 1.06 },
    { z:  3.05, hw: 0.04, botY:  0.48, deckY: 0.88, topY: 1.38 },
  ];

  const innerCedar = PALETTE.hullCedar.clone().multiplyScalar(0.86);
  const deckCol = PALETTE.hullTrim.clone().multiplyScalar(0.92);

  for (let i = 0; i < stations.length - 1; i++) {
    const s0 = stations[i];
    const s1 = stations[i + 1];

    const aKeel = new THREE.Vector3(0, s0.botY, s0.z);
    const bKeel = new THREE.Vector3(0, s1.botY, s1.z);

    const aMidL = new THREE.Vector3(-s0.hw * 0.85, THREE.MathUtils.lerp(s0.botY, s0.topY, 0.42), s0.z);
    const bMidL = new THREE.Vector3(-s1.hw * 0.85, THREE.MathUtils.lerp(s1.botY, s1.topY, 0.42), s1.z);
    const aTopL = new THREE.Vector3(-s0.hw, s0.topY, s0.z);
    const bTopL = new THREE.Vector3(-s1.hw, s1.topY, s1.z);

    const aMidR = new THREE.Vector3(s0.hw * 0.85, THREE.MathUtils.lerp(s0.botY, s0.topY, 0.42), s0.z);
    const bMidR = new THREE.Vector3(s1.hw * 0.85, THREE.MathUtils.lerp(s1.botY, s1.topY, 0.42), s1.z);
    const aTopR = new THREE.Vector3(s0.hw, s0.topY, s0.z);
    const bTopR = new THREE.Vector3(s1.hw, s1.topY, s1.z);

    // Outer planks (outward CCW normals)
    b.quad(aKeel, bKeel, bMidL, aMidL, PALETTE.hullKeel);
    b.quad(aMidL, bMidL, bTopL, aTopL, PALETTE.hullCedar);

    b.quad(aKeel, aMidR, bMidR, bKeel, PALETTE.hullKeel);
    b.quad(aMidR, aTopR, bTopR, bMidR, PALETTE.hullCedar);

    // Inner deck + inner gunwales
    const aDeckL = new THREE.Vector3(-s0.hw * 0.82, s0.deckY, s0.z);
    const bDeckL = new THREE.Vector3(-s1.hw * 0.82, s1.deckY, s1.z);
    const aDeckR = new THREE.Vector3(s0.hw * 0.82, s0.deckY, s0.z);
    const bDeckR = new THREE.Vector3(s1.hw * 0.82, s1.deckY, s1.z);

    b.quad(aDeckL, aDeckR, bDeckR, bDeckL, deckCol);
    b.quad(aTopL, bTopL, bDeckL, aDeckL, innerCedar);
    b.quad(aTopR, aDeckR, bDeckR, bTopR, innerCedar);
  }

  // Stern transom
  const st = stations[0];
  const sKeel = new THREE.Vector3(0, st.botY, st.z);
  const sMidL = new THREE.Vector3(-st.hw * 0.85, THREE.MathUtils.lerp(st.botY, st.topY, 0.42), st.z);
  const sMidR = new THREE.Vector3(st.hw * 0.85, THREE.MathUtils.lerp(st.botY, st.topY, 0.42), st.z);
  const sTopL = new THREE.Vector3(-st.hw, st.topY, st.z);
  const sTopR = new THREE.Vector3(st.hw, st.topY, st.z);
  b.tri(sKeel, sMidL, sMidR, PALETTE.hullKeel);
  b.quad(sMidL, sTopL, sTopR, sMidR, PALETTE.hullCedar);

  // Carved crimson & gold prow figurehead
  b.box(new THREE.Vector3(0, 1.38, 3.10), new THREE.Vector3(0.24, 0.44, 0.48), PALETTE.sailCrimson);
  b.box(new THREE.Vector3(0, 1.68, 3.24), new THREE.Vector3(0.18, 0.26, 0.36), PALETTE.surgeGold);

  // Benches & keel fin
  b.box(new THREE.Vector3(0, 0.54, -1.65), new THREE.Vector3(1.50, 0.10, 0.46), PALETTE.hullTrim);
  b.box(new THREE.Vector3(0, 0.50, 0.25), new THREE.Vector3(1.75, 0.10, 0.38), PALETTE.hullTrim);
  b.box(new THREE.Vector3(0, -0.58, -0.10), new THREE.Vector3(0.12, 0.32, 3.20), PALETTE.hullKeel);

  return b.build();
}

function buildRudderGeometry(): THREE.BufferGeometry {
  const b = new PolyBuilder();
  b.box(new THREE.Vector3(0, -0.45, -0.42), new THREE.Vector3(0.10, 1.15, 0.72), PALETTE.hullKeel);
  b.box(new THREE.Vector3(0, 0.20, -0.05), new THREE.Vector3(0.14, 0.65, 0.16), PALETTE.hullCedar);
  b.box(new THREE.Vector3(0, 0.56, 0.48), new THREE.Vector3(0.10, 0.10, 0.96), PALETTE.hullTrim);
  return b.build();
}

function buildMastGeometry(): THREE.BufferGeometry {
  const b = new PolyBuilder();
  b.box(new THREE.Vector3(0, 2.35, 0), new THREE.Vector3(0.18, 4.70, 0.18), PALETTE.hullTrim);
  b.box(new THREE.Vector3(0, 4.45, 0), new THREE.Vector3(0.32, 0.14, 0.32), PALETTE.hullKeel);
  b.box(new THREE.Vector3(0, 4.10, 0.14), new THREE.Vector3(3.15, 0.13, 0.13), PALETTE.hullCedar);
  b.box(new THREE.Vector3(0, 1.25, 0.14), new THREE.Vector3(2.85, 0.11, 0.11), PALETTE.hullCedar);
  return b.build();
}

function buildSailGeometry(cols: number, rows: number): THREE.BufferGeometry {
  const vertCount = (cols + 1) * (rows + 1);
  const positions = new Float32Array(vertCount * 3);
  const normals = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const colors = new Float32Array(vertCount * 3);

  const topWidth = 2.95;
  const bottomWidth = 2.65;
  const yBottom = 1.28;
  const yTop = 4.06;
  const zOffset = 0.16;

  for (let y = 0; y <= rows; y++) {
    const v = y / rows;
    const width = THREE.MathUtils.lerp(bottomWidth, topWidth, v);
    const py = THREE.MathUtils.lerp(yBottom, yTop, v);
    const isStripe = Math.floor(y / 2) % 2 === 0;
    const rowColor = isStripe ? PALETTE.sailCrimson : PALETTE.sailCream;

    for (let x = 0; x <= cols; x++) {
      const u = x / cols;
      const px = (u - 0.5) * width;
      const idx = y * (cols + 1) + x;

      positions[idx * 3] = px;
      positions[idx * 3 + 1] = py;
      positions[idx * 3 + 2] = zOffset;

      normals[idx * 3] = 0;
      normals[idx * 3 + 1] = 0;
      normals[idx * 3 + 2] = 1;

      uvs[idx * 2] = u;
      uvs[idx * 2 + 1] = v;

      const dx = Math.abs(u - 0.5);
      const dy = Math.abs(v - 0.52);
      const col = dx * 1.4 + dy < 0.22 ? PALETTE.surgeGold : rowColor;
      colors[idx * 3] = col.r;
      colors[idx * 3 + 1] = col.g;
      colors[idx * 3 + 2] = col.b;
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
  const b = new PolyBuilder();
  const p0 = new THREE.Vector3(0, 0.16, 0);
  const p1 = new THREE.Vector3(0, -0.16, 0);
  const p2 = new THREE.Vector3(0, 0.08, 0.78);
  const p3 = new THREE.Vector3(0, -0.08, 0.78);
  const tip = new THREE.Vector3(0, 0, 1.62);

  b.quad(p0, p2, p3, p1, PALETTE.sailCrimson);
  b.quad(p1, p3, p2, p0, PALETTE.sailCrimson);
  b.tri(p2, tip, p3, PALETTE.surgeGold);
  b.tri(p3, tip, p2, PALETTE.surgeGold);
  return b.build();
}

function buildHelmsmanGeometry(): THREE.BufferGeometry {
  const b = new PolyBuilder();
  // Emerald tunic torso
  b.box(new THREE.Vector3(0, 0.38, 0), new THREE.Vector3(0.46, 0.56, 0.34), PALETTE.heroTunic);
  // Belt
  b.box(new THREE.Vector3(0, 0.18, 0), new THREE.Vector3(0.49, 0.10, 0.37), PALETTE.hullKeel);
  // Head
  b.box(new THREE.Vector3(0, 0.86, 0.02), new THREE.Vector3(0.38, 0.38, 0.36), PALETTE.heroSkin);
  // Golden bangs
  b.box(new THREE.Vector3(0, 0.98, 0.18), new THREE.Vector3(0.40, 0.14, 0.12), PALETTE.heroHair);
  // Iconic swept emerald sailor cap
  b.box(new THREE.Vector3(0, 1.08, -0.04), new THREE.Vector3(0.42, 0.18, 0.44), PALETTE.heroTunic);
  b.box(new THREE.Vector3(0, 1.05, -0.34), new THREE.Vector3(0.24, 0.14, 0.34), PALETTE.heroTunic);
  // Arms reaching toward tiller
  b.box(new THREE.Vector3(-0.26, 0.34, -0.18), new THREE.Vector3(0.14, 0.14, 0.42), PALETTE.heroTunic);
  b.box(new THREE.Vector3(0.26, 0.34, 0.14), new THREE.Vector3(0.14, 0.14, 0.34), PALETTE.heroTunic);
  return b.build();
}
