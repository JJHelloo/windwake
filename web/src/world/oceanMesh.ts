import * as THREE from 'three';
import { PALETTE, SUN_DIRECTION } from '../core/palette';
import { OCEAN_CONFIG } from './oceanConfig';
import type { OceanWaveSampler } from './oceanSampler';

export class InfiniteOceanMesh {
  public readonly mesh: THREE.Mesh;
  private readonly material: THREE.ShaderMaterial;
  private readonly snapStep = OCEAN_CONFIG.innerCellSize;

  constructor(private readonly sampler: OceanWaveSampler) {
    const geometry = buildTieredOceanGeometry(
      OCEAN_CONFIG.gridResolution,
      OCEAN_CONFIG.innerCellSize,
      OCEAN_CONFIG.horizonExtent,
    );

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uWaveA: { value: this.sampler.waveAUniforms },
        uWaveB: { value: this.sampler.waveBUniforms },
        uTime: { value: 0 },
        uSunDir: { value: SUN_DIRECTION.clone() },
        uDeepColor: { value: PALETTE.oceanDeep },
        uMidColor: { value: PALETTE.oceanMid },
        uShallowColor: { value: PALETTE.oceanShallow },
        uFoamColor: { value: PALETTE.oceanFoam },
        uSpecColor: { value: PALETTE.sunWarm },
        uFogColor: { value: PALETTE.fogTint },
        uFogNear: { value: OCEAN_CONFIG.fogNear },
        uFogFar: { value: OCEAN_CONFIG.fogFar },
      },
      vertexShader: /* glsl */ `
        uniform vec4 uWaveA[4];
        uniform vec4 uWaveB[4];
        uniform float uTime;

        varying vec3 vPosWS;
        varying vec3 vNormalWS;
        varying float vCrest;

        void main() {
          vec4 baseWS = modelMatrix * vec4(position, 1.0);
          vec3 disp = vec3(0.0);
          vec3 tangent = vec3(1.0, 0.0, 0.0);
          vec3 binormal = vec3(0.0, 0.0, 1.0);
          float crestAccum = 0.0;
          float steepSum = 0.0001;

          const float GRAVITY = 9.81;
          const float TWO_PI = 6.28318530718;

          float camDist = length(baseWS.xz - cameraPosition.xz);
          float horizonFade = 1.0 - smoothstep(260.0, 620.0, camDist);

          for (int i = 0; i < 4; i++) {
            vec2 dir = uWaveA[i].xy;
            float steep = uWaveA[i].z;
            float wl = max(1.0, uWaveA[i].w);
            float amp = uWaveB[i].x * horizonFade;
            float spd = max(0.1, uWaveB[i].y);

            float k = TWO_PI / wl;
            float c = sqrt(GRAVITY / k) * spd;
            float f = k * (dot(dir, baseWS.xz) - c * uTime);
            float cosF = cos(f);
            float sinF = sin(f);
            float horiz = amp * steep;
            float ka = k * amp;
            float kas = ka * steep;

            disp.x += dir.x * horiz * cosF;
            disp.y += amp * sinF;
            disp.z += dir.y * horiz * cosF;

            tangent.x -= dir.x * dir.x * kas * sinF;
            tangent.y += dir.x * ka * cosF;
            tangent.z -= dir.x * dir.y * kas * sinF;

            binormal.x -= dir.x * dir.y * kas * sinF;
            binormal.y += dir.y * ka * cosF;
            binormal.z -= dir.y * dir.y * kas * sinF;

            crestAccum += max(0.0, sinF) * steep;
            steepSum += steep;
          }

          vec3 finalWS = baseWS.xyz + disp;
          vPosWS = finalWS;
          vNormalWS = normalize(cross(binormal, tangent));
          vCrest = clamp(crestAccum / steepSum, 0.0, 1.0);

          gl_Position = projectionMatrix * viewMatrix * vec4(finalWS, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uDeepColor;
        uniform vec3 uMidColor;
        uniform vec3 uShallowColor;
        uniform vec3 uFoamColor;
        uniform vec3 uSpecColor;
        uniform vec3 uFogColor;
        uniform float uFogNear;
        uniform float uFogFar;

        varying vec3 vPosWS;
        varying vec3 vNormalWS;
        varying float vCrest;

        vec2 hash22(vec2 p) {
          p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
          return fract(sin(p) * 43758.5453123);
        }

        float voronoiEdge(vec2 uv) {
          vec2 n = floor(uv);
          vec2 f = fract(uv);
          float md = 8.0;
          float sd = 8.0;
          for (int y = -1; y <= 1; y++) {
            for (int x = -1; x <= 1; x++) {
              vec2 g = vec2(float(x), float(y));
              vec2 o = hash22(n + g);
              o = 0.5 + 0.42 * sin(uTime * 0.9 + 6.2831 * o);
              vec2 r = g + o - f;
              float d = dot(r, r);
              if (d < md) {
                sd = md;
                md = d;
              } else if (d < sd) {
                sd = d;
              }
            }
          }
          return 1.0 - clamp((sqrt(sd) - sqrt(md)) * 2.2, 0.0, 1.0);
        }

        void main() {
          vec3 n = normalize(vNormalWS);
          vec3 v = normalize(cameraPosition - vPosWS);
          vec3 l = normalize(uSunDir);

          float ndotl = clamp(dot(n, l) * 0.5 + 0.5, 0.0, 1.0);
          float heightSig = clamp(vPosWS.y * 0.45 + 0.48, 0.0, 1.0);
          float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.5);

          float metric = clamp(ndotl * 0.55 + heightSig * 0.45, 0.0, 1.0);
          float bandMid = smoothstep(0.42, 0.46, metric);
          float bandShallow = smoothstep(0.70, 0.74, metric + fresnel * 0.20);

          vec3 col = mix(uDeepColor, uMidColor, bandMid);
          col = mix(col, uShallowColor, bandShallow);

          // Animated Wind-Waker stylized cellular surface webbing + bold crest whitecaps
          float dist = length(vPosWS.xz - cameraPosition.xz);
          float patternFade = 1.0 - smoothstep(130.0, 340.0, dist);

          vec2 uvA = vPosWS.xz * 0.092 + vec2(0.38, 0.24) * (uTime * 0.36);
          vec2 uvB = vPosWS.xz * 0.048 - vec2(0.18, 0.31) * (uTime * 0.25);
          float cellsA = voronoiEdge(uvA);
          float cellsB = voronoiEdge(uvB);

          float surfaceRings = smoothstep(0.80, 0.84, cellsA) * 0.36 * patternFade;
          float crestNoise = cellsA * 0.65 + cellsB * 0.35;
          float crestFade = 1.0 - smoothstep(140.0, 310.0, dist);
          float crestFoam = smoothstep(0.60, 0.68, vCrest + crestNoise * 0.22) * 0.90 * crestFade;

          col = mix(col, uFoamColor, clamp(max(surfaceRings, crestFoam), 0.0, 1.0));

          // Crisp stepped sun specular glint
          vec3 h = normalize(l + v);
          float spec = pow(max(dot(n, h), 0.0), 48.0);
          float specBand = smoothstep(0.955, 0.972, spec);
          col += uSpecColor * specBand * 0.55;

          float fogT = smoothstep(uFogNear, uFogFar, length(cameraPosition - vPosWS));
          col = mix(col, uFogColor, fogT);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    this.mesh = new THREE.Mesh(geometry, this.material);
    this.mesh.frustumCulled = false;
  }

  update(time: number, followPos: THREE.Vector3, sunDir?: THREE.Vector3, sunColor?: THREE.Color, fogColor?: THREE.Color): void {
    this.material.uniforms.uTime.value = time;
    if (sunDir) this.material.uniforms.uSunDir.value.copy(sunDir);
    if (sunColor) this.material.uniforms.uSpecColor.value.copy(sunColor);
    if (fogColor) this.material.uniforms.uFogColor.value.copy(fogColor);
    this.mesh.position.set(
      Math.round(followPos.x / this.snapStep) * this.snapStep,
      0,
      Math.round(followPos.z / this.snapStep) * this.snapStep,
    );
  }
}

function buildTieredOceanGeometry(resolution: number, cellSize: number, horizonExtent: number): THREE.BufferGeometry {
  const ring = resolution + 1;
  const vertCount = ring * ring;
  const positions = new Float32Array(vertCount * 3);
  const half = resolution / 2;
  const innerHalf = half * cellSize * 0.72;
  const skirtSpan = Math.max(horizonExtent - innerHalf, innerHalf);

  const expand = (normSigned: number): number => {
    const absN = Math.abs(normSigned);
    const sign = Math.sign(normSigned);
    const linearZone = 0.72;
    if (absN <= linearZone) {
      const raw = (absN / linearZone) * innerHalf;
      return sign * Math.round(raw / cellSize) * cellSize;
    }
    const t = (absN - linearZone) / (1 - linearZone);
    return sign * (innerHalf + skirtSpan * t * t * t);
  };

  let p = 0;
  for (let z = 0; z < ring; z++) {
    const wz = expand((z - half) / half);
    for (let x = 0; x < ring; x++) {
      const wx = expand((x - half) / half);
      positions[p++] = wx;
      positions[p++] = 0;
      positions[p++] = wz;
    }
  }

  const indices = new Uint32Array(resolution * resolution * 6);
  let idx = 0;
  for (let z = 0; z < resolution; z++) {
    for (let x = 0; x < resolution; x++) {
      const bl = z * ring + x;
      const br = bl + 1;
      const tl = bl + ring;
      const tr = tl + 1;
      indices[idx++] = bl;
      indices[idx++] = tl;
      indices[idx++] = br;
      indices[idx++] = br;
      indices[idx++] = tl;
      indices[idx++] = tr;
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setIndex(new THREE.BufferAttribute(indices, 1));
  return geom;
}
