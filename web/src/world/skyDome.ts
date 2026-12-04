import * as THREE from 'three';
import { PALETTE, SUN_DIRECTION } from '../core/palette';

export interface DayCycleState {
  timeOfDay: number; // 0..1 (0.25 = bright noon, 0.52 = golden sunset, 0.78 = starlight night)
  sunDir: THREE.Vector3;
  sunColor: THREE.Color;
  fogColor: THREE.Color;
  label: string;
}

/**
 * Dynamic Wind-Waker-inspired Day / Golden Sunset / Twilight Starlight Sky Dome.
 * Smoothly cycles sky gradients, drifting clouds, sun/moon elevation, and stars.
 */
export class StylizedSkyDome {
  public readonly mesh: THREE.Mesh;
  private readonly material: THREE.ShaderMaterial;
  public readonly sunDir = SUN_DIRECTION.clone();
  public readonly sunColor = PALETTE.sunWarm.clone();
  public readonly fogColor = PALETTE.fogTint.clone();
  public timeOfDay = 0.24; // Starts in vibrant sunlit morning-noon

  private readonly dayZenith = new THREE.Color('#1F7AEB');
  private readonly dayHorizon = new THREE.Color('#B5EBFD');
  private readonly sunsetZenith = new THREE.Color('#2B3F7E');
  private readonly sunsetHorizon = new THREE.Color('#FF9E64');
  private readonly nightZenith = new THREE.Color('#09152E');
  private readonly nightHorizon = new THREE.Color('#1B3B6B');

  private readonly curZenith = new THREE.Color();
  private readonly curHorizon = new THREE.Color();
  private readonly curCloud = new THREE.Color();

  constructor() {
    const geometry = new THREE.SphereGeometry(1100, 36, 22);
    this.material = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uZenith: { value: PALETTE.skyZenith.clone() },
        uHorizon: { value: PALETTE.skyHorizon.clone() },
        uGround: { value: PALETTE.skyGround.clone() },
        uSunColor: { value: PALETTE.sunWarm.clone() },
        uCloudColor: { value: new THREE.Color('#FAFDFF') },
        uSunDir: { value: SUN_DIRECTION.clone() },
        uNightAmount: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uZenith;
        uniform vec3 uHorizon;
        uniform vec3 uGround;
        uniform vec3 uSunColor;
        uniform vec3 uCloudColor;
        uniform vec3 uSunDir;
        uniform float uNightAmount;

        varying vec3 vDir;

        float hash21(vec2 p) {
          p = fract(p * vec2(234.34, 435.345));
          p += dot(p, p + 34.23);
          return fract(p.x * p.y);
        }

        void main() {
          vec3 dir = normalize(vDir);
          float up = clamp(dir.y, 0.0, 1.0);
          float down = clamp(-dir.y, 0.0, 1.0);

          vec3 sky = mix(uHorizon, uZenith, pow(up, 0.54));
          sky = mix(sky, uGround, smoothstep(0.0, 0.22, down));

          // Starlight sparkles during twilight & night
          if (uNightAmount > 0.05 && dir.y > 0.08) {
            vec2 starUv = floor(vec2(atan(dir.z, dir.x) * 42.0, dir.y * 65.0));
            float h = hash21(starUv);
            if (h > 0.985) {
              float twinkle = 0.65 + 0.35 * sin(uTime * 4.5 + h * 120.0);
              sky += vec3(1.0, 0.96, 0.85) * twinkle * uNightAmount * smoothstep(0.08, 0.25, dir.y);
            }
          }

          // Drifting stylized cloud bands
          float az = atan(dir.z, dir.x);
          float drift = uTime * 0.016;
          float wave = sin(az * 5.0 + drift * 2.0) * 0.5
                     + sin(az * 11.0 - drift * 1.4) * 0.35
                     + cos(az * 19.0 + drift) * 0.15;
          float belt = smoothstep(0.05, 0.10, dir.y) * (1.0 - smoothstep(0.24, 0.36, dir.y + wave * 0.05));
          float cloud = smoothstep(0.20, 0.26, wave * 0.5 + 0.5) * belt;
          sky = mix(sky, uCloudColor, cloud * (0.76 - uNightAmount * 0.42));

          // Crisp cel-shaded sun / moon disc
          vec3 bodyDir = normalize(uSunDir);
          float sunDot = dot(dir, bodyDir);
          float disc = smoothstep(0.9960, 0.9974, sunDot);
          float halo = smoothstep(0.94, 0.994, sunDot) * 0.30;
          sky = mix(sky, uSunColor, clamp(disc + halo, 0.0, 1.0));

          gl_FragColor = vec4(sky, 1.0);
        }
      `,
    });

    this.mesh = new THREE.Mesh(geometry, this.material);
    this.mesh.frustumCulled = false;
  }

  update(time: number, dt: number, cameraPos: THREE.Vector3): DayCycleState {
    // Full day/sunset/night cycle every ~4 minutes of sailing
    this.timeOfDay = (this.timeOfDay + dt / 240) % 1;
    const angle = this.timeOfDay * Math.PI * 2;
    const elev = Math.sin(angle); // -1..1 (+1 noon, 0 sunset/dawn, -1 midnight)

    const nightAmt = THREE.MathUtils.clamp(-elev * 1.6, 0, 1);
    const sunsetAmt = THREE.MathUtils.clamp(1 - Math.abs(elev) * 2.4, 0, 1);

    this.curZenith.copy(this.dayZenith).lerp(this.sunsetZenith, sunsetAmt).lerp(this.nightZenith, nightAmt);
    this.curHorizon.copy(this.dayHorizon).lerp(this.sunsetHorizon, sunsetAmt).lerp(this.nightHorizon, nightAmt);
    this.curCloud.set('#FAFDFF').lerp(new THREE.Color('#FFD29D'), sunsetAmt).lerp(new THREE.Color('#3B5784'), nightAmt);

    this.sunColor.set('#FFF4D6').lerp(new THREE.Color('#FFB266'), sunsetAmt).lerp(new THREE.Color('#A8D4FF'), nightAmt);
    this.fogColor.copy(this.curHorizon).lerp(this.curZenith, 0.14);

    // Keep active lighting vector above horizon (Sun by day, Moon by night)
    const lightY = Math.max(0.24, Math.abs(elev) * 0.72 + 0.18);
    const az = angle * 0.75 + 0.8;
    this.sunDir.set(Math.cos(az) * 0.75, lightY, Math.sin(az) * 0.75).normalize();

    const u = this.material.uniforms;
    u.uTime.value = time;
    u.uZenith.value.copy(this.curZenith);
    u.uHorizon.value.copy(this.curHorizon);
    u.uCloudColor.value.copy(this.curCloud);
    u.uSunColor.value.copy(this.sunColor);
    u.uSunDir.value.copy(this.sunDir);
    u.uNightAmount.value = nightAmt;

    this.mesh.position.copy(cameraPos);

    const label = nightAmt > 0.45 ? 'STARLIGHT' : sunsetAmt > 0.45 ? 'GOLDEN HOUR' : 'HIGH SUN';
    return { timeOfDay: this.timeOfDay, sunDir: this.sunDir, sunColor: this.sunColor, fogColor: this.fogColor, label };
  }
}
