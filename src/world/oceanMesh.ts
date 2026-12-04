import * as THREE from 'three';
import { PALETTE, SUN_DIRECTION } from '../core/palette';
import { OCEAN_CONFIG } from './oceanConfig';
import type { OceanWaveSampler } from './oceanSampler';

/**
 * Overhauled Wind-Waker-inspired Stylized Gerstner Ocean:
 * - Rich saturated azure -> cerulean -> turquoise 3-band cel water
 * - Delicate animated swirling white wave curls & selective crest whitecaps (no chunky polygonal webbing!)
 * - Crisp animated white shoreline surf rings around all islands passed via uIslandCoasts[4]
 */
export class InfiniteOceanMesh {
  public readonly mesh: THREE.Mesh;
  private readonly material: THREE.ShaderMaterial;
  private readonly snapStep = OCEAN_CONFIG.innerCellSize;

  constructor(
    private readonly sampler: OceanWaveSampler,
    islandCoasts: THREE.Vector4[] = [],
  ) {
    const geometry = buildTieredOceanGeometry(
      OCEAN_CONFIG.gridResolution,
      OCEAN_CONFIG.innerCellSize,
      OCEAN_CONFIG.horizonExtent,
    );

    const coasts: THREE.Vector4[] = [];
    for (let i = 0; i < 4; i++) {
      coasts.push(islandCoasts[i] ? islandCoasts[i].clone() : new THREE.Vector4(9999, 9999, 1, 0));
    }

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uWaveA: { value: this.sampler.waveAUniforms },
        uWaveB: { value: this.sampler.waveBUniforms },
        uIslandCoasts: { value: coasts },
        uTime: { value: 0 },
        uSunDir: { value: SUN_DIRECTION.clone() },
        uDeepColor: { value: new THREE.Color('#0E5EC2') },
        uMidColor: { value: new THREE.Color('#1892E3') },
        uShallowColor: { value: new THREE.Color('#2EE0D2') },
        uFoamColor: { value: PALETTE.oceanFoam.clone() },
        uSpecColor: { value: PALETTE.sunWarm.clone() },
        uFogColor: { value: PALETTE.fogTint.clone() },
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
        uniform vec4 uIslandCoasts[4]; // (centerX, centerZ, coastRadius, seed)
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

        // Smooth value noise for painterly Wind-Waker wave curls
        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float valueNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        void main() {
          vec3 n = normalize(vNormalWS);
          vec3 v = normalize(cameraPosition - vPosWS);
          vec3 l = normalize(uSunDir);

          // Check proximity to any island coast for turquoise shallows & animated surf rings!
          float minShoreDist = 999.0;
          for (int i = 0; i < 4; i++) {
            vec2 d = vPosWS.xz - uIslandCoasts[i].xy;
            float ang = atan(d.y, d.x);
            float seed = uIslandCoasts[i].w;
            float coastR = uIslandCoasts[i].z * (1.0 + 0.09 * sin(ang * 3.0 + seed) + 0.04 * cos(ang * 5.0 - seed * 1.7));
            float shoreDist = length(d) - coastR;
            minShoreDist = min(minShoreDist, shoreDist);
          }

          float shallowFactor = 1.0 - smoothstep(0.0, 22.0, minShoreDist);

          // Vibrant stepped 3-band Wind Waker ocean shading
          float ndotl = clamp(dot(n, l) * 0.5 + 0.5, 0.0, 1.0);
          float heightSig = clamp(vPosWS.y * 0.45 + 0.48, 0.0, 1.0);
          float metric = clamp(ndotl * 0.55 + heightSig * 0.45, 0.0, 1.0);

          float bandMid = smoothstep(0.38, 0.43, metric);
          float bandHigh = smoothstep(0.74, 0.79, metric);

          vec3 col = mix(uDeepColor, uMidColor, bandMid);
          col = mix(col, mix(uMidColor, uShallowColor, 0.55), bandHigh);
          // Vibrant tropical turquoise shallows around every island beach!
          col = mix(col, uShallowColor, smoothstep(0.18, 0.72, shallowFactor));

          // Delicate stylized Wind-Waker white foam wave curls (fine & crisp, never blobby!)
          float dist = length(vPosWS.xz - cameraPosition.xz);
          float detailFade = 1.0 - smoothstep(95.0, 260.0, dist);

          vec2 flowA = vPosWS.xz * 0.16 + vec2(0.45, 0.25) * uTime * 0.65;
          vec2 flowB = vPosWS.xz * 0.27 - vec2(0.22, 0.42) * uTime * 0.48;
          float nA = valueNoise(flowA + vec2(sin(flowB.y * 1.7) * 0.45, cos(flowB.x * 1.5) * 0.45));
          float nB = valueNoise(flowB);

          // Thin graceful white water contour lines
          float curlLine = smoothstep(0.038, 0.012, abs(nA - 0.52)) * 0.34 * detailFade;

          // Selective crisp whitecaps only on true wave peaks
          float crestMask = smoothstep(0.66, 0.74, vCrest + nB * 0.22) * 0.88 * detailFade;

          // Animated rhythmic white surf foam rings lapping against island shores!
          float surfWave = sin(minShoreDist * 1.15 - uTime * 2.8 + nA * 2.2);
          float surfRing = smoothstep(0.68, 0.84, surfWave) * (1.0 - smoothstep(0.0, 10.5, minShoreDist)) * step(-2.0, minShoreDist);
          float innerSurf = (1.0 - smoothstep(-0.5, 2.2, minShoreDist)) * 0.92;
          float shoreFoam = clamp(max(surfRing * 0.85, innerSurf), 0.0, 1.0);

          float totalFoam = clamp(max(max(curlLine, crestMask), shoreFoam), 0.0, 1.0);
          col = mix(col, uFoamColor, totalFoam);

          // Crisp sunlit sparkle glints
          vec3 h = normalize(l + v);
          float spec = pow(max(dot(n, h), 0.0), 56.0);
          float specBand = smoothstep(0.955, 0.972, spec);
          col += uSpecColor * specBand * 0.52;

          float fogT = smoothstep(uFogNear, uFogFar, length(cameraPosition - vPosWS));
          col = mix(col, uFogColor, fogT);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    this.mesh = new THREE.Mesh(geometry, this.material);
    this.mesh.frustumCulled = false;
  }

  setIslandCoasts(coasts: THREE.Vector4[]): void {
    const arr = this.material.uniforms.uIslandCoasts.value as THREE.Vector4[];
    for (let i = 0; i < 4; i++) {
      if (coasts[i]) arr[i].copy(coasts[i]);
      else arr[i].set(9999, 9999, 1, 0);
    }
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
