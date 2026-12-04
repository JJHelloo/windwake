import * as THREE from 'three';
import { PALETTE, SUN_DIRECTION } from '../core/palette';

export class StylizedSkyDome {
  public readonly mesh: THREE.Mesh;
  private readonly material: THREE.ShaderMaterial;

  constructor() {
    const geometry = new THREE.SphereGeometry(780, 32, 20);
    this.material = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uZenith: { value: PALETTE.skyZenith },
        uHorizon: { value: PALETTE.skyHorizon },
        uGround: { value: PALETTE.skyGround },
        uSunColor: { value: PALETTE.sunWarm },
        uSunDir: { value: SUN_DIRECTION.clone() },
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

        varying vec3 vDir;

        void main() {
          vec3 dir = normalize(vDir);
          float up = clamp(dir.y, 0.0, 1.0);
          float down = clamp(-dir.y, 0.0, 1.0);

          vec3 sky = mix(uHorizon, uZenith, pow(up, 0.56));
          sky = mix(sky, uGround, smoothstep(0.0, 0.22, down));

          // Drifting stylized cloud bands along the horizon
          float az = atan(dir.z, dir.x);
          float drift = uTime * 0.018;
          float wave = sin(az * 5.0 + drift * 2.0) * 0.5
                     + sin(az * 11.0 - drift * 1.4) * 0.35
                     + cos(az * 19.0 + drift) * 0.15;
          float belt = smoothstep(0.05, 0.10, dir.y) * (1.0 - smoothstep(0.24, 0.35, dir.y + wave * 0.05));
          float cloud = smoothstep(0.20, 0.26, wave * 0.5 + 0.5) * belt;
          sky = mix(sky, vec3(0.98, 0.99, 1.0), cloud * 0.78);

          // Crisp cel-shaded sun disc + warm halo
          float sunDot = dot(dir, normalize(uSunDir));
          float disc = smoothstep(0.9962, 0.9974, sunDot);
          float halo = smoothstep(0.95, 0.994, sunDot) * 0.28;
          sky = mix(sky, uSunColor, clamp(disc + halo, 0.0, 1.0));

          gl_FragColor = vec4(sky, 1.0);
        }
      `,
    });

    this.mesh = new THREE.Mesh(geometry, this.material);
    this.mesh.frustumCulled = false;
  }

  update(time: number, cameraPos: THREE.Vector3): void {
    this.material.uniforms.uTime.value = time;
    this.mesh.position.copy(cameraPos);
  }
}
