import * as THREE from 'three';
import type { GameInputState } from '../core/input';
import type { IslandWorld } from '../world/islands';
import type { OceanWaveSampler } from '../world/oceanSampler';
import type { BoatController } from './boatController';

/**
 * Speed-reactive third-person sailing camera:
 * - Pulls smoothly back (9.5m -> 15.8m) and expands FOV (58 -> 74 deg) as boat speed increases
 * - Extra Surge burst pullback & FOV kick + Wave Hop landing camera shake
 * - Mouse drag / right-stick orbit with gentle auto-recenter behind heading
 */
export class SailingCameraRig {
  private yawOffsetRad = 0;
  private pitchDeg = 16.5;
  private timeSinceOrbit = 10;

  private smoothedDist = 9.5;
  private smoothedHeight = 4.2;
  private smoothedFov = 58;
  private readonly smoothedPivot = new THREE.Vector3();
  private readonly smoothedCamPos = new THREE.Vector3();
  private readonly lookTarget = new THREE.Vector3();
  private shakeTrauma = 0;
  private initialized = false;

  constructor(private readonly camera: THREE.PerspectiveCamera) {}

  blendFromCurrentCamera(): void {
    this.smoothedCamPos.copy(this.camera.position);
    this.yawOffsetRad = 0;
    this.pitchDeg = 16.5;
    this.initialized = true;
  }

  addShake(amount: number): void {
    this.shakeTrauma = Math.min(1, this.shakeTrauma + amount);
  }

  update(boat: BoatController, input: GameInputState, ocean: OceanWaveSampler, islands: IslandWorld, time: number, dt: number): void {
    if (!this.initialized) {
      this.smoothedPivot.copy(boat.position);
      this.smoothedCamPos.copy(this.camera.position);
      this.initialized = true;
    }

    if (input.orbitActive && (Math.abs(input.orbitDeltaX) > 0.001 || Math.abs(input.orbitDeltaY) > 0.001)) {
      this.timeSinceOrbit = 0;
      this.yawOffsetRad -= THREE.MathUtils.degToRad(input.orbitDeltaX);
      this.pitchDeg = THREE.MathUtils.clamp(this.pitchDeg + input.orbitDeltaY, 8, 42);
    } else {
      this.timeSinceOrbit += dt;
      if (this.timeSinceOrbit >= 1.6) {
        this.yawOffsetRad = THREE.MathUtils.lerp(this.yawOffsetRad, 0, Math.min(1, dt * 2.4));
        this.pitchDeg = THREE.MathUtils.lerp(this.pitchDeg, 16.5, Math.min(1, dt * 1.8));
      }
    }

    const speedNorm = boat.speedNormalized;
    const surging = boat.isSurging;

    const targetDist = THREE.MathUtils.lerp(9.5, 15.8, speedNorm) + (surging ? 2.1 : 0);
    const targetHeight = THREE.MathUtils.lerp(4.2, 5.7, speedNorm);
    const targetFov = THREE.MathUtils.lerp(58, 73, speedNorm) + (surging ? 4.8 : 0);

    this.smoothedDist = THREE.MathUtils.lerp(this.smoothedDist, targetDist, Math.min(1, dt * 3.8));
    this.smoothedHeight = THREE.MathUtils.lerp(this.smoothedHeight, targetHeight, Math.min(1, dt * 4.0));
    this.smoothedFov = THREE.MathUtils.lerp(this.smoothedFov, targetFov, Math.min(1, dt * 4.5));

    if (Math.abs(this.camera.fov - this.smoothedFov) > 0.02) {
      this.camera.fov = this.smoothedFov;
      this.camera.updateProjectionMatrix();
    }

    this.smoothedPivot.x = THREE.MathUtils.lerp(this.smoothedPivot.x, boat.position.x, Math.min(1, dt * 9.0));
    this.smoothedPivot.z = THREE.MathUtils.lerp(this.smoothedPivot.z, boat.position.z, Math.min(1, dt * 9.0));
    this.smoothedPivot.y = THREE.MathUtils.lerp(this.smoothedPivot.y, boat.position.y, Math.min(1, dt * 4.5));

    const totalYaw = boat.yawRad + this.yawOffsetRad;
    const pitchRad = THREE.MathUtils.degToRad(this.pitchDeg);
    const horizDist = Math.cos(pitchRad) * this.smoothedDist;
    const vertDist = Math.sin(pitchRad) * this.smoothedDist;

    let camX = this.smoothedPivot.x - Math.sin(totalYaw) * horizDist;
    let camZ = this.smoothedPivot.z - Math.cos(totalYaw) * horizDist;
    let camY = this.smoothedPivot.y + vertDist + this.smoothedHeight * 0.28;

    const waveY = ocean.sample(camX, camZ).height;
    const landSample = islands.sampleGround(camX, camZ);
    const floorY = landSample.onLand ? Math.max(waveY + 1.85, landSample.height + 2.8) : waveY + 1.85;
    camY = Math.max(camY, floorY);

    this.smoothedCamPos.lerp(new THREE.Vector3(camX, camY, camZ), Math.min(1, dt * 10.5));
    let finalX = this.smoothedCamPos.x;
    let finalY = Math.max(this.smoothedCamPos.y, floorY);
    let finalZ = this.smoothedCamPos.z;

    if (this.shakeTrauma > 0.001) {
      const mag = this.shakeTrauma * this.shakeTrauma * 0.42;
      finalX += Math.sin(time * 41.3) * mag;
      finalY += Math.cos(time * 37.7) * mag;
      this.shakeTrauma = Math.max(0, this.shakeTrauma - dt * 2.2);
    }

    this.camera.position.set(finalX, finalY, finalZ);

    const fwd = boat.forward;
    const lookAhead = 3.2 * (0.6 + speedNorm * 0.75);
    this.lookTarget.set(
      this.smoothedPivot.x + fwd.x * lookAhead,
      this.smoothedPivot.y + 1.75,
      this.smoothedPivot.z + fwd.z * lookAhead,
    );
    this.camera.lookAt(this.lookTarget);
  }
}
