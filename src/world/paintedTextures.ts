import * as THREE from 'three';

let sharedToonRamp: THREE.DataTexture | null = null;

export function getWindWakerToonRamp(): THREE.DataTexture {
  if (sharedToonRamp) return sharedToonRamp;
  const ramp = new Uint8Array([
    132, 152, 192, 255,
    218, 226, 236, 255,
    255, 255, 255, 255,
  ]);
  sharedToonRamp = new THREE.DataTexture(ramp, 3, 1, THREE.RGBAFormat);
  sharedToonRamp.minFilter = THREE.NearestFilter;
  sharedToonRamp.magFilter = THREE.NearestFilter;
  sharedToonRamp.needsUpdate = true;
  return sharedToonRamp;
}

/**
 * Modern BotW / Rime / Wind Waker HD per-pixel splatted terrain material:
 * - Zero jagged triangle color seams!
 * - Per-pixel organic noise blends wet shore, warm beach sand, multi-tone sunlit meadow grass,
 *   stratified cliff rock (automatically triggered by world slope!), and Windfall town cobble plaza.
 * - Full MeshStandardMaterial PBR soft shadows, hemisphere sky bounce, and sunlit rim warmth.
 */
export function createModernTerrainMaterial(style: 'atoll' | 'basalt' | 'arch', islandCenter: THREE.Vector3): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 0.90,
    metalness: 0.0,
  });

  const styleCode = style === 'basalt' ? 1.0 : style === 'arch' ? 2.0 : 0.0;

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uStyle = { value: styleCode };
    shader.uniforms.uCenter = { value: new THREE.Vector2(islandCenter.x, islandCenter.z) };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         varying vec3 vTerrainWorldPos;
         varying vec3 vTerrainWorldNorm;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         vec4 tWp = modelMatrix * vec4(transformed, 1.0);
         vTerrainWorldPos = tWp.xyz;
         vTerrainWorldNorm = normalize(mat3(modelMatrix) * objectNormal);`,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uStyle;
         uniform vec2 uCenter;
         varying vec3 vTerrainWorldPos;
         varying vec3 vTerrainWorldNorm;

         float tHash(vec2 p) {
           p = fract(p * vec2(127.1, 311.7));
           p += dot(p, p + 34.5);
           return fract(p.x * p.y);
         }

         float tNoise(vec2 p) {
           vec2 i = floor(p);
           vec2 f = fract(p);
           vec2 u = f * f * (3.0 - 2.0 * f);
           return mix(
             mix(tHash(i), tHash(i + vec2(1.0, 0.0)), u.x),
             mix(tHash(i + vec2(0.0, 1.0)), tHash(i + vec2(1.0, 1.0)), u.x),
             u.y
           );
         }

         float tFbm(vec2 p) {
           float v = 0.0;
           v += 0.55 * tNoise(p);
           v += 0.30 * tNoise(p * 2.13 + vec2(17.2, 9.4));
           v += 0.15 * tNoise(p * 4.41 - vec2(5.1, 23.8));
           return v;
         }`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
         vec2 wp = vTerrainWorldPos.xz;
         float wy = vTerrainWorldPos.y;
         float slope = clamp(vTerrainWorldNorm.y, 0.0, 1.0);

         float nLarge = tFbm(wp * 0.045);
         float nMed = tFbm(wp * 0.19);
         float nFine = tNoise(wp * 0.85);

         // Warm sunlit beach & wet shoreline
         vec3 wetSand = vec3(0.58, 0.46, 0.28);
         vec3 drySand = mix(vec3(0.86, 0.74, 0.46), vec3(0.78, 0.66, 0.40), nMed);
         vec3 sandCol = mix(wetSand, drySand, smoothstep(0.35, 1.55, wy));

         // Lush vibrant Wind-Waker HD sunlit meadow grass
         vec3 grassDeep = vec3(0.11, 0.40, 0.16);
         vec3 grassMid = vec3(0.18, 0.56, 0.20);
         vec3 grassSun = vec3(0.36, 0.68, 0.22);
         vec3 grassCol = mix(grassDeep, grassMid, smoothstep(0.25, 0.72, nLarge));
         grassCol = mix(grassCol, grassSun, smoothstep(0.42, 0.82, nMed) * 0.68);
         grassCol *= 0.90 + nFine * 0.18;

         // Stratified coastal limestone or volcanic basalt cliffs
         float strata = sin(wy * 2.1 + nLarge * 4.5) * 0.5 + 0.5;
         vec3 cliffCol;
         if (uStyle > 0.5 && uStyle < 1.5) {
           // Volcanic Dragonroost dark basalt + warm ochre fissures
           vec3 bDark = vec3(0.22, 0.19, 0.21);
           vec3 bWarm = vec3(0.45, 0.27, 0.20);
           cliffCol = mix(bDark, bWarm, strata * 0.55 + nMed * 0.35);
           grassCol = mix(vec3(0.42, 0.34, 0.22), vec3(0.54, 0.42, 0.24), nLarge);
         } else if (uStyle >= 1.5) {
           // Ancient temple marble/sandstone cliff
           vec3 rLight = vec3(0.76, 0.73, 0.64);
           vec3 rMoss = vec3(0.42, 0.56, 0.44);
           cliffCol = mix(vec3(0.46, 0.48, 0.52), rLight, strata * 0.6);
           grassCol = mix(grassCol, rMoss, smoothstep(10.0, 15.0, wy) * 0.55);
         } else {
           // Sunlit coastal limestone & mossy rock
           vec3 cLight = vec3(0.60, 0.58, 0.54);
           vec3 cDark = vec3(0.36, 0.39, 0.44);
           cliffCol = mix(cDark, cLight, strata * 0.65 + nFine * 0.2);
         }

         // Smooth height blend: Sand -> Grass
         float grassMask = smoothstep(2.1 + nLarge * 1.1, 3.6 + nLarge * 1.1, wy);
         vec3 col = mix(sandCol, grassCol, grassMask);

         // Smooth slope blend: Meadow -> Stratified Cliff Rock
         float cliffMask = 1.0 - smoothstep(0.58, 0.80, slope);
         col = mix(col, cliffCol, cliffMask);

         // Windfall/Outset Harbor Town cobblestone plaza & winding hill path (per-pixel smooth!)
         if (uStyle < 0.5) {
           float pathCenterX = sin((wp.y - 36.0) * 0.042) * 5.0;
           float distToPath = abs(wp.x - pathCenterX);
           float onMainRoad = (1.0 - smoothstep(2.8, 5.2, distToPath)) * smoothstep(32.0, 42.0, wp.y) * (1.0 - smoothstep(108.0, 124.0, wp.y));
           float distToPlaza = length(wp - vec2(0.0, 62.0));
           float onPlaza = 1.0 - smoothstep(12.0, 17.5, distToPlaza);
           float cobbleMask = clamp(max(onMainRoad, onPlaza), 0.0, 1.0) * smoothstep(0.68, 0.86, slope);

           vec2 tileUv = fract(wp * 0.55);
           float grout = smoothstep(0.04, 0.11, tileUv.x) * smoothstep(0.04, 0.11, tileUv.y)
                       * smoothstep(0.04, 0.11, 1.0 - tileUv.x) * smoothstep(0.04, 0.11, 1.0 - tileUv.y);
           vec3 stoneTile = mix(vec3(0.64, 0.58, 0.48), vec3(0.86, 0.80, 0.67), grout * (0.82 + nFine * 0.25));
           col = mix(col, stoneTile, cobbleMask * 0.92);
         }

         diffuseColor.rgb = col;`,
      );
  };

  return mat;
}

/**
 * Hand-painted warm Mediterranean stucco wall texture for grand Harbor Town buildings.
 */
export function createStuccoWallTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F3EAD7';
  ctx.fillRect(0, 0, size, size);

  let seed = 8821;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,252,244,0.28)' : 'rgba(204,186,158,0.22)';
    ctx.beginPath();
    ctx.ellipse(rand() * size, rand() * size, 18 + rand() * 55, 10 + rand() * 35, rand() * 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle lower weathered plaster gradient
  const grad = ctx.createLinearGradient(0, size * 0.7, 0, size);
  grad.addColorStop(0, 'rgba(130,115,92,0)');
  grad.addColorStop(1, 'rgba(130,115,92,0.28)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, size * 0.7, size, size * 0.3);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Hand-painted scalloped terracotta roof tile texture.
 */
export function createRoofTileTexture(baseHex = '#C65238', shadowHex = '#8D3322'): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  const rows = 8;
  const cols = 8;
  const rw = size / cols;
  const rh = size / rows;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (rw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * rw + offset;
      const y = r * rh;
      ctx.fillStyle = (r + c) % 3 === 0 ? 'rgba(255, 224, 180, 0.14)' : 'rgba(20, 10, 10, 0.08)';
      ctx.beginPath();
      ctx.arc(x + rw * 0.5, y + rh * 0.5, rw * 0.48, 0, Math.PI);
      ctx.fill();

      ctx.strokeStyle = shadowHex;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(x + rw * 0.5, y + rh * 0.5, rw * 0.48, 0.08, Math.PI - 0.08);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Hand-painted weathered harbor timber planks texture.
 */
export function createTimberTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#8B5B36';
  ctx.fillRect(0, 0, size, size);

  const planks = 8;
  const ph = size / planks;
  for (let i = 0; i < planks; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,232,198,0.08)' : 'rgba(42,22,10,0.12)';
    ctx.fillRect(0, i * ph, size, ph);
    ctx.strokeStyle = 'rgba(42, 24, 12, 0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, i * ph);
    ctx.lineTo(size, i * ph);
    ctx.stroke();

    // Wood grain streaks
    ctx.strokeStyle = 'rgba(58, 34, 16, 0.22)';
    ctx.lineWidth = 2;
    for (let g = 0; g < 4; g++) {
      const gy = i * ph + (g + 0.5) * (ph / 4);
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(size * 0.33, gy + 3, size * 0.66, gy - 3, size, gy);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Ancient carved temple flagstone texture with Wind-Waker spiral reliefs for Sunken Sanctum.
 */
export function createCarvedTempleTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#CFC8B4';
  ctx.fillRect(0, 0, size, size);

  const tiles = 4;
  const step = size / tiles;
  for (let ty = 0; ty < tiles; ty++) {
    for (let tx = 0; tx < tiles; tx++) {
      const shade = ((tx * 7 + ty * 13) % 5) * 6;
      ctx.fillStyle = `rgb(${202 + shade}, ${196 + shade}, ${178 + shade})`;
      ctx.fillRect(tx * step + 4, ty * step + 4, step - 8, step - 8);

      ctx.strokeStyle = 'rgba(72, 86, 108, 0.52)';
      ctx.lineWidth = 4;
      ctx.strokeRect(tx * step + 3, ty * step + 3, step - 6, step - 6);

      if ((tx + ty) % 2 === 0) {
        const cx = tx * step + step * 0.5;
        const cy = ty * step + step * 0.5;
        ctx.strokeStyle = 'rgba(46, 185, 198, 0.42)';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        for (let a = 0; a < Math.PI * 3.4; a += 0.16) {
          const r = 4 + a * 3.2;
          const px = cx + Math.cos(a) * r;
          const py = cy + Math.sin(a) * r;
          if (a === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createTempleToonMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: createCarvedTempleTexture(),
    roughness: 0.85,
    metalness: 0.05,
  });
}
