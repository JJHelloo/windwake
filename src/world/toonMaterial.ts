import * as THREE from 'three';
import { PALETTE, SUN_DIRECTION } from '../core/palette';
import { OCEAN_CONFIG } from './oceanConfig';

export interface ToonMaterialOptions {
  baseColor?: THREE.Color;
  shadowColor?: THREE.Color;
  rimIntensity?: number;
  bands?: number;
  side?: THREE.Side;
}

export function createToonMaterial(opts: ToonMaterialOptions = {}): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: opts.side ?? THREE.FrontSide,
    uniforms: {
      uBaseColor: { value: opts.baseColor ?? new THREE.Color('#ffffff') },
      uShadowColor: { value: opts.shadowColor ?? PALETTE.shadowCobalt },
      uSunDir: { value: SUN_DIRECTION.clone() },
      uSunColor: { value: PALETTE.sunWarm },
      uRimColor: { value: PALETTE.sunWarm },
      uRimIntensity: { value: opts.rimIntensity ?? 0.45 },
      uBands: { value: opts.bands ?? 3.0 },
      uFogColor: { value: PALETTE.fogTint },
      uFogNear: { value: OCEAN_CONFIG.fogNear },
      uFogFar: { value: OCEAN_CONFIG.fogFar },
    },
    vertexShader: /* glsl */ `
      attribute vec3 color;
      varying vec3 vColor;
      varying vec3 vNormalWS;
      varying vec3 vPosWS;

      void main() {
        vColor = color;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vPosWS = worldPos.xyz;
        vNormalWS = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uBaseColor;
      uniform vec3 uShadowColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uRimColor;
      uniform float uRimIntensity;
      uniform float uBands;
      uniform vec3 uFogColor;
      uniform float uFogNear;
      uniform float uFogFar;

      varying vec3 vColor;
      varying vec3 vNormalWS;
      varying vec3 vPosWS;

      float quantize(float v, float bands) {
        float s = clamp(v, 0.0, 1.0) * bands;
        float idx = floor(s);
        float f = fract(s);
        return clamp((idx + smoothstep(0.47, 0.53, f)) / bands, 0.0, 1.0);
      }

      void main() {
        vec3 n = normalize(vNormalWS);
        if (!gl_FrontFacing) n = -n;
        vec3 v = normalize(cameraPosition - vPosWS);
        vec3 l = normalize(uSunDir);

        float ndotl = dot(n, l) * 0.5 + 0.5;
        float band = quantize(ndotl, uBands);

        vec3 albedo = uBaseColor * vColor;
        vec3 shaded = mix(albedo, albedo * uShadowColor, 0.62);
        vec3 lit = mix(shaded, albedo * uSunColor, band);

        float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.4);
        float sunMask = smoothstep(0.12, 0.45, dot(n, l));
        float rim = smoothstep(0.50, 0.56, fresnel * sunMask);
        lit += uRimColor * rim * uRimIntensity;

        // Warm sky ambient bounce
        lit += albedo * vec3(0.14, 0.21, 0.30) * 0.35;

        float dist = length(cameraPosition - vPosWS);
        float fogT = smoothstep(uFogNear, uFogFar, dist);
        vec3 finalCol = mix(lit, uFogColor, fogT);

        gl_FragColor = vec4(finalCol, 1.0);
      }
    `,
  });
}
