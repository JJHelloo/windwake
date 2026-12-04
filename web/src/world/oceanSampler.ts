import * as THREE from 'three';
import { OCEAN_CONFIG, type GerstnerWaveDef } from './oceanConfig';

const GRAVITY = 9.81;
const TWO_PI = Math.PI * 2;

export interface OceanSample {
  height: number;
  normal: THREE.Vector3;
  crestFactor: number;
}

interface PackedWave {
  dirX: number;
  dirZ: number;
  steepness: number;
  wavelength: number;
  amplitude: number;
  speed: number;
  k: number;
  c: number;
}

export class OceanWaveSampler {
  private readonly packed: PackedWave[];
  public readonly waveAUniforms: THREE.Vector4[];
  public readonly waveBUniforms: THREE.Vector4[];
  public time = 0;

  constructor(waves: readonly GerstnerWaveDef[] = OCEAN_CONFIG.waves) {
    this.packed = waves.map((w) => {
      const rad = (w.dirDeg * Math.PI) / 180;
      const dirX = Math.cos(rad);
      const dirZ = Math.sin(rad);
      const k = TWO_PI / Math.max(1, w.wavelength);
      const c = Math.sqrt(GRAVITY / k) * w.speed;
      return {
        dirX,
        dirZ,
        steepness: w.steepness,
        wavelength: w.wavelength,
        amplitude: w.amplitude,
        speed: w.speed,
        k,
        c,
      };
    });

    this.waveAUniforms = this.packed.map(
      (w) => new THREE.Vector4(w.dirX, w.dirZ, w.steepness, w.wavelength),
    );
    this.waveBUniforms = this.packed.map(
      (w) => new THREE.Vector4(w.amplitude, w.speed, 0, 0),
    );
  }

  sample(worldX: number, worldZ: number, time = this.time): OceanSample {
    let qx = worldX;
    let qz = worldZ;

    // 2-pass fixed-point inverse refinement for horizontal Gerstner offset
    for (let iter = 0; iter < 2; iter++) {
      let dx = 0;
      let dz = 0;
      for (let i = 0; i < this.packed.length; i++) {
        const w = this.packed[i];
        const f = w.k * (w.dirX * qx + w.dirZ * qz - w.c * time);
        const horiz = w.amplitude * w.steepness * Math.cos(f);
        dx += w.dirX * horiz;
        dz += w.dirZ * horiz;
      }
      qx = worldX - dx;
      qz = worldZ - dz;
    }

    let height = 0;
    let tx = 1, ty = 0, tz = 0;
    let bx = 0, by = 0, bz = 1;
    let crestAccum = 0;
    let steepSum = 0.0001;

    for (let i = 0; i < this.packed.length; i++) {
      const w = this.packed[i];
      const f = w.k * (w.dirX * qx + w.dirZ * qz - w.c * time);
      const cosF = Math.cos(f);
      const sinF = Math.sin(f);
      const ka = w.k * w.amplitude;
      const kas = ka * w.steepness;

      height += w.amplitude * sinF;

      tx -= w.dirX * w.dirX * kas * sinF;
      ty += w.dirX * ka * cosF;
      tz -= w.dirX * w.dirZ * kas * sinF;

      bx -= w.dirX * w.dirZ * kas * sinF;
      by += w.dirZ * ka * cosF;
      bz -= w.dirZ * w.dirZ * kas * sinF;

      crestAccum += Math.max(0, sinF) * w.steepness;
      steepSum += w.steepness;
    }

    // normal = normalize(cross(binormal, tangent))
    const nx = by * tz - bz * ty;
    const ny = bz * tx - bx * tz;
    const nz = bx * ty - by * tx;
    const invLen = 1 / Math.max(1e-5, Math.hypot(nx, ny, nz));

    return {
      height,
      normal: new THREE.Vector3(nx * invLen, ny * invLen, nz * invLen),
      crestFactor: Math.max(0, Math.min(1, crestAccum / steepSum)),
    };
  }
}
