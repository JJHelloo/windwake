import * as THREE from 'three';

export type PointOfSail = 'InIrons' | 'CloseHauled' | 'CrosswindSweetSpot' | 'Downwind';

export interface SailWindEvaluation {
  efficiency: number;
  pointOfSail: PointOfSail;
  isCrosswindSweetSpot: boolean;
  angleToWindDeg: number;
  signedAngleToWindDeg: number;
}

export class WindSystem {
  private baseAzimuthDeg = 78; // Starts near crosswind sweet-spot so first sail immediately feels great!
  public currentAzimuthDeg = 78;
  public readonly direction = new THREE.Vector3(1, 0, 0);
  public speed = 12;
  public intensityNorm = 0.7;

  constructor() {
    this.update(0, 0, 0);
  }

  update(time: number, dt: number, manualShiftInput: number): void {
    if (Math.abs(manualShiftInput) > 0.01) {
      this.baseAzimuthDeg = (this.baseAzimuthDeg + manualShiftInput * 75 * dt + 360) % 360;
    }

    const organicDrift = Math.sin(time * 0.055) * 14;
    this.currentAzimuthDeg = (this.baseAzimuthDeg + organicDrift + 360) % 360;

    const rad = (this.currentAzimuthDeg * Math.PI) / 180;
    this.direction.set(Math.sin(rad), 0, Math.cos(rad)).normalize();

    const gust = Math.sin(time * 0.28) * 0.6 + Math.cos(time * 0.48) * 0.4;
    this.speed = Math.max(5, 12 + gust * 2.4);
    this.intensityNorm = Math.max(0, Math.min(1, (this.speed - 4) / 14));
  }

  evaluateBoatHeading(boatForward: THREE.Vector3): SailWindEvaluation {
    const fx = boatForward.x;
    const fz = boatForward.z;
    const fLen = Math.hypot(fx, fz) || 1;
    const nfx = fx / fLen;
    const nfz = fz / fLen;

    const wx = this.direction.x;
    const wz = this.direction.z;

    const dot = Math.max(-1, Math.min(1, nfx * wx + nfz * wz));
    const crossY = nfz * wx - nfx * wz; // signed angle in XZ around +Y
    const signedAngleToWindDeg = (Math.atan2(crossY, dot) * 180) / Math.PI;
    const absAngle = Math.abs(signedAngleToWindDeg);

    if (absAngle >= 50 && absAngle <= 115) {
      const dist = Math.abs(absAngle - 82.5) / 32.5;
      const efficiency = 1.0 - 0.06 * dist * dist;
      return {
        efficiency,
        pointOfSail: 'CrosswindSweetSpot',
        isCrosswindSweetSpot: true,
        angleToWindDeg: absAngle,
        signedAngleToWindDeg,
      };
    }

    if (absAngle < 50) {
      const t = absAngle / 50;
      return {
        efficiency: 0.84 + 0.1 * t,
        pointOfSail: 'Downwind',
        isCrosswindSweetSpot: false,
        angleToWindDeg: absAngle,
        signedAngleToWindDeg,
      };
    }

    if (absAngle <= 150) {
      const t = (absAngle - 115) / 35;
      return {
        efficiency: 0.92 - 0.52 * t,
        pointOfSail: 'CloseHauled',
        isCrosswindSweetSpot: false,
        angleToWindDeg: absAngle,
        signedAngleToWindDeg,
      };
    }

    const t = (absAngle - 150) / 30;
    return {
      efficiency: 0.4 - 0.16 * t,
      pointOfSail: 'InIrons',
      isCrosswindSweetSpot: false,
      angleToWindDeg: absAngle,
      signedAngleToWindDeg,
    };
  }
}
