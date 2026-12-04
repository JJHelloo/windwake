import * as THREE from 'three';
import { PALETTE, SUN_DIRECTION } from '../core/palette';

export interface DayCycleState {
  timeOfDay: number;
  sunDir: THREE.Vector3;
  sunColor: THREE.Color;
  fogColor: THREE.Color;
  label: string;
}

/**
 * Clean, luminous Wind Waker sky dome with crisp sculpted stylized cumulus cloud clusters
 * drifting around the horizon (no blurry vertical bands!) and smooth Day -> Golden Sunset -> Starlight cycle.
 */
export class StylizedSkyDome {
  public readonly mesh: THREE.Group;
  private readonly domeMaterial: THREE.ShaderMaterial;
  private readonly cloudGroup = new THREE.Group();
  private readonly cloudMats: THREE.MeshBasicMaterial[] = [];

  public readonly sunDir = SUN_DIRECTION.clone();
  public readonly sunColor = PALETTE.sunWarm.clone();
  public readonly fogColor = PALETTE.fogTint.clone();
  public timeOfDay = 0.24;

  private readonly dayZenith = new THREE.Color('#1B7BF0');
  private readonly dayHorizon = new THREE.Color('#ADEBFF');
  private readonly sunsetZenith = new THREE.Color('#2B3F7E');
  private readonly sunsetHorizon = new THREE.Color('#FFA266');
  private readonly nightZenith = new THREE.Color('#091633');
  private readonly nightHorizon = new THREE.Color('#1E4175');
  private readonly curZenith = new THREE.Color();
  private readonly curHorizon = new THREE.Color();
  private readonly curCloud = new THREE.Color('#FFFFFF');

  constructor() {
    this.mesh = new THREE.Group();

    const domeGeom = new THREE.SphereGeometry(1050, 32, 20);
    this.domeMaterial = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uZenith: { value: this.dayZenith.clone() },
        uHorizon: { value: this.dayHorizon.clone() },
        uGround: { value: PALETTE.skyGround.clone() },
        uSunColor: { value: PALETTE.sunWarm.clone() },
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

          vec3 sky = mix(uHorizon, uZenith, pow(up, 0.58));
          sky = mix(sky, uGround, smoothstep(0.0, 0.20, down));

          if (uNightAmount > 0.05 && dir.y > 0.08) {
            vec2 starUv = floor(vec2(atan(dir.z, dir.x) * 44.0, dir.y * 65.0));
            float h = hash21(starUv);
            if (h > 0.985) {
              float twinkle = 0.65 + 0.35 * sin(uTime * 4.5 + h * 120.0);
              sky += vec3(1.0, 0.96, 0.85) * twinkle * uNightAmount * smoothstep(0.08, 0.25, dir.y);
            }
          }

          vec3 bodyDir = normalize(uSunDir);
          float sunDot = dot(dir, bodyDir);
          float disc = smoothstep(0.9964, 0.9976, sunDot);
          float halo = smoothstep(0.955, 0.995, sunDot) * 0.26;
          sky = mix(sky, uSunColor, clamp(disc + halo, 0.0, 1.0));

          gl_FragColor = vec4(sky, 1.0);
        }
      `,
    });

    const domeMesh = new THREE.Mesh(domeGeom, this.domeMaterial);
    domeMesh.frustumCulled = false;
    this.mesh.add(domeMesh);

    // Sculpted fluffy stylized cumulus clouds floating cleanly in the upper sky
    const puffGeom = new THREE.IcosahedronGeometry(1, 1);
    const cloudCount = 16;
    for (let i = 0; i < cloudCount; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.92, depthWrite: false });
      this.cloudMats.push(mat);

      const cluster = new THREE.Group();
      const ang = (i / cloudCount) * Math.PI * 2;
      const dist = 460 + (i % 3) * 85;
      const y = 105 + (i % 4) * 28;
      cluster.position.set(Math.cos(ang) * dist, y, Math.sin(ang) * dist);
      cluster.lookAt(0, y, 0);

      const puffs: [number, number, number, number][] = [
        [0, 4, 0, 26],
        [-22, -2, 2, 19],
        [24, -1, -2, 21],
        [-10, 9, -4, 17],
        [12, 8, 4, 16],
      ];
      for (const [px, py, pz, r] of puffs) {
        const m = new THREE.Mesh(puffGeom, mat);
        m.position.set(px, py, pz);
        m.scale.set(r * 1.25, r * 0.72, r * 0.75);
        cluster.add(m);
      }
      this.cloudGroup.add(cluster);
    }
    this.mesh.add(this.cloudGroup);
  }

  update(time: number, dt: number, cameraPos: THREE.Vector3): DayCycleState {
    this.timeOfDay = (this.timeOfDay + dt / 300) % 1;
    const angle = this.timeOfDay * Math.PI * 2;
    const elev = Math.sin(angle);

    const nightAmt = THREE.MathUtils.clamp(-elev * 1.6, 0, 1);
    const sunsetAmt = THREE.MathUtils.clamp(1 - Math.abs(elev) * 2.4, 0, 1);

    this.curZenith.copy(this.dayZenith).lerp(this.sunsetZenith, sunsetAmt).lerp(this.nightZenith, nightAmt);
    this.curHorizon.copy(this.dayHorizon).lerp(this.sunsetHorizon, sunsetAmt).lerp(this.nightHorizon, nightAmt);
    this.curCloud.set('#FFFFFF').lerp(new THREE.Color('#FFD7A8'), sunsetAmt).lerp(new THREE.Color('#47689E'), nightAmt);

    this.sunColor.set('#FFF5DC').lerp(new THREE.Color('#FFB266'), sunsetAmt).lerp(new THREE.Color('#A8D4FF'), nightAmt);
    this.fogColor.copy(this.curHorizon).lerp(this.curZenith, 0.12);

    const lightY = Math.max(0.28, Math.abs(elev) * 0.68 + 0.22);
    const az = angle * 0.7 + 0.8;
    this.sunDir.set(Math.cos(az) * 0.72, lightY, Math.sin(az) * 0.72).normalize();

    const u = this.domeMaterial.uniforms;
    u.uTime.value = time;
    u.uZenith.value.copy(this.curZenith);
    u.uHorizon.value.copy(this.curHorizon);
    u.uSunColor.value.copy(this.sunColor);
    u.uSunDir.value.copy(this.sunDir);
    u.uNightAmount.value = nightAmt;

    this.cloudGroup.rotation.y = time * 0.004;
    for (const m of this.cloudMats) {
      m.color.copy(this.curCloud);
      m.opacity = 0.90 - nightAmt * 0.45;
    }

    this.mesh.position.copy(cameraPos);

    const label = nightAmt > 0.45 ? 'STARLIGHT' : sunsetAmt > 0.45 ? 'GOLDEN HOUR' : 'HIGH SUN';
    return { timeOfDay: this.timeOfDay, sunDir: this.sunDir, sunColor: this.sunColor, fogColor: this.fogColor, label };
  }
}
