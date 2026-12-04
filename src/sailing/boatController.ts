import * as THREE from 'three';
import type { ProceduralSeaAudio } from '../core/audio';
import type { GameInputState } from '../core/input';
import type { OceanWaveSampler } from '../world/oceanSampler';
import { BOAT_CONFIG } from './boatConfig';
import type { ProceduralBoatRig } from './boatMesh';
import type { BoatWakeSystem } from './boatWake';
import type { SailWindEvaluation, WindSystem } from './windSystem';

export interface BoatEvents {
  onWaveHop?: () => void;
  onWaterLanding?: (impact: number) => void;
  onSurgeActivated?: () => void;
  onCrosswindEntered?: () => void;
}

export class BoatController {
  public readonly position = new THREE.Vector3(0, 1.1, 0);
  public readonly velocity = new THREE.Vector3(0, 0, 5.5); // Starts underway!
  public yawRad = 0;
  public pitchRad = 0;
  public rollRad = 0;

  private yawVelDeg = 0;
  private smoothedRudderDeg = 0;
  private smoothedSailYawDeg = 0;
  private smoothedBillow = 0.72;
  private smoothedBankDeg = 0;

  public isAnchored = false;
  public speedMultiplier = 1.0;

  public surgeCharge = 0.25;
  private surgeTimer = 0;
  private wasInCrosswind = false;

  private hopCooldownTimer = 0;
  private coyoteWaterTimer = 0.15;
  private wasInWater = true;
  private lastCrestFactor = 0;
  private airbornePeakHeight = 0;

  public horizontalSpeed = 5.5;
  public lastWindEval: SailWindEvaluation = {
    efficiency: 0.96,
    pointOfSail: 'CrosswindSweetSpot',
    isCrosswindSweetSpot: true,
    angleToWindDeg: 78,
    signedAngleToWindDeg: 78,
  };

  private readonly tmpForward = new THREE.Vector3(0, 0, 1);
  private readonly tmpRight = new THREE.Vector3(1, 0, 0);

  constructor(
    public readonly rig: ProceduralBoatRig,
    private readonly ocean: OceanWaveSampler,
    private readonly wind: WindSystem,
    private readonly wake: BoatWakeSystem,
    private readonly audio: ProceduralSeaAudio,
    private readonly events: BoatEvents = {},
  ) {
    this.syncRigTransform();
  }

  get forward(): THREE.Vector3 {
    this.tmpForward.set(Math.sin(this.yawRad), 0, Math.cos(this.yawRad));
    return this.tmpForward;
  }

  get speedNormalized(): number {
    return Math.max(0, Math.min(1, this.horizontalSpeed / BOAT_CONFIG.surgeTopSpeed));
  }

  get isSurging(): boolean {
    return this.surgeTimer > 0;
  }

  get canActivateSurge(): boolean {
    return !this.isSurging && this.surgeCharge >= BOAT_CONFIG.surgeMinActivation;
  }

  get isInWater(): boolean {
    return this.coyoteWaterTimer > 0;
  }

  get canWaveHop(): boolean {
    return this.hopCooldownTimer <= 0 && this.coyoteWaterTimer > 0;
  }

  setAnchored(anchored: boolean): void {
    this.isAnchored = anchored;
    this.rig.heroPivot.visible = !anchored;
    if (anchored) {
      this.velocity.x *= 0.1;
      this.velocity.z *= 0.1;
      this.surgeTimer = 0;
    }
  }

  warpTo(pos: THREE.Vector3, yawRad: number): void {
    this.position.set(pos.x, this.ocean.sample(pos.x, pos.z).height + 0.5, pos.z);
    this.velocity.set(0, 0, 0);
    this.yawRad = yawRad;
    this.pitchRad = 0;
    this.rollRad = 0;
    this.syncRigTransform();
  }

  handleDiscreteActions(input: GameInputState): void {
    if (this.isAnchored) return;
    if (input.hopPressed && this.canWaveHop) {
      this.performWaveHop();
    }
    if (input.surgePressed && this.canActivateSurge) {
      this.activateSurge();
    }
  }

  stepPhysics(input: GameInputState, dt: number): void {
    if (this.hopCooldownTimer > 0) this.hopCooldownTimer = Math.max(0, this.hopCooldownTimer - dt);

    const fwd = this.forward;
    this.tmpRight.set(fwd.z, 0, -fwd.x); // Right vector in Three.js (+X when facing +Z is actually -Z cross +Y, wait: forward=(0,0,1), up=(0,1,0) => right = forward x up = (-1,0,0) in RH; let's be exact!)
    // Right-hand rule: forward=(0,0,1), up=(0,1,0) -> starboard (right when looking along +Z) is (-1,0,0)!
    // Let's keep Three.js steering consistent: +steer (D key) turns clockwise from above -> decreases yawRad!
    this.tmpRight.set(-fwd.z, 0, fwd.x); // Starboard vector

    // 1. 4-point wave height sampling (Bow, Stern, Port, Starboard)
    const bowSample = this.ocean.sample(this.position.x + fwd.x * 2.35, this.position.z + fwd.z * 2.35);
    const sternSample = this.ocean.sample(this.position.x - fwd.x * 2.15, this.position.z - fwd.z * 2.15);
    const portSample = this.ocean.sample(this.position.x - this.tmpRight.x * 1.05, this.position.z - this.tmpRight.z * 1.05);
    const stbdSample = this.ocean.sample(this.position.x + this.tmpRight.x * 1.05, this.position.z + this.tmpRight.z * 1.05);

    const avgWaveY = (bowSample.height + sternSample.height + portSample.height + stbdSample.height) * 0.25;
    this.lastCrestFactor = Math.max(bowSample.crestFactor, sternSample.crestFactor, portSample.crestFactor, stbdSample.crestFactor);

    const targetWaterY = avgWaveY + BOAT_CONFIG.waterDraftOffset;
    const depth = targetWaterY - this.position.y;
    const currentlyInWater = depth > -0.18;

    if (currentlyInWater) {
      if (!this.wasInWater && this.airbornePeakHeight > 1.15) {
        const impact = Math.max(0, Math.min(1, (this.airbornePeakHeight - 0.7) / 3.5));
        this.audio.playSplash(impact);
        this.wake.emitSplashBurst(this.position, 0.7 + impact * 0.7);
        this.events.onWaterLanding?.(impact);
      }
      this.coyoteWaterTimer = BOAT_CONFIG.hopCoyoteWindow;
      this.airbornePeakHeight = 0;

      // Spring-damper buoyancy
      const upAccel = Math.max(0, depth) * BOAT_CONFIG.buoyancySpring - this.velocity.y * BOAT_CONFIG.buoyancyDamping;
      this.velocity.y += (upAccel - BOAT_CONFIG.gravity * 0.35) * dt;
      if (this.position.y < targetWaterY - 0.8) {
        this.position.y = targetWaterY - 0.8;
        this.velocity.y = Math.max(0, this.velocity.y);
      }
    } else {
      this.coyoteWaterTimer = Math.max(0, this.coyoteWaterTimer - dt);
      this.airbornePeakHeight = Math.max(this.airbornePeakHeight, this.position.y - avgWaveY);
      this.velocity.y -= BOAT_CONFIG.gravity * BOAT_CONFIG.airborneGravityMul * dt;
    }
    this.wasInWater = currentlyInWater;

    // 2. Wind evaluation & Crosswind Surge timer
    this.lastWindEval = this.wind.evaluateBoatHeading(fwd);
    if (this.isAnchored) {
      this.velocity.x *= 1 - Math.min(1, dt * 4.5);
      this.velocity.z *= 1 - Math.min(1, dt * 4.5);
      this.position.addScaledVector(this.velocity, dt);
      this.horizontalSpeed = Math.hypot(this.velocity.x, this.velocity.z);
      const wavePitch = Math.atan2(sternSample.height - bowSample.height, 4.5);
      const waveRoll = Math.atan2(portSample.height - stbdSample.height, 2.1);
      this.pitchRad = THREE.MathUtils.lerp(this.pitchRad, wavePitch, Math.min(1, dt * 5));
      this.rollRad = THREE.MathUtils.lerp(this.rollRad, waveRoll, Math.min(1, dt * 5));
      this.syncRigTransform();
      return;
    }

    const upgradeBoost = this.speedMultiplier;
    if (this.surgeTimer > 0) {
      this.surgeTimer = Math.max(0, this.surgeTimer - dt);
      this.surgeCharge = Math.max(0, Math.min(1, this.surgeTimer / BOAT_CONFIG.surgeDurationSec));
      this.wasInCrosswind = false;
    } else {
      const inSweet = this.lastWindEval.isCrosswindSweetSpot && this.horizontalSpeed > 3.5;
      if (inSweet) {
        if (!this.wasInCrosswind) {
          this.audio.playCrosswindChime();
          this.events.onCrosswindEntered?.();
        }
        this.surgeCharge = Math.min(1, this.surgeCharge + BOAT_CONFIG.surgeChargeRate * upgradeBoost * dt);
      } else {
        this.surgeCharge = Math.max(0, this.surgeCharge - BOAT_CONFIG.surgePassiveDecay * dt);
      }
      this.wasInCrosswind = inSweet;
    }

    // 3. Rudder turning (D = right turn = negative yawRad in RH Y-up)
    const speedFactor = Math.min(1, this.horizontalSpeed / 10);
    let maxTurnDeg = THREE.MathUtils.lerp(BOAT_CONFIG.minPivotTurnRateDeg, BOAT_CONFIG.rudderTurnRateDeg, speedFactor);
    if (!currentlyInWater) maxTurnDeg *= 0.35;

    const targetYawVel = -input.steer * maxTurnDeg;
    this.yawVelDeg = THREE.MathUtils.lerp(this.yawVelDeg, targetYawVel, Math.min(1, dt * BOAT_CONFIG.turnResponsiveness));
    this.yawRad += THREE.MathUtils.degToRad(this.yawVelDeg * dt);

    // 4. Sail propulsion + anisotropic keel carving
    const fwdSpeed = this.velocity.x * fwd.x + this.velocity.z * fwd.z;
    const latSpeed = this.velocity.x * this.tmpRight.x + this.velocity.z * this.tmpRight.z;

    if (currentlyInWater) {
      // Responsive player throttle: W unfurls sail to full power; neutral coasts gently; S brakes cleanly to a full stop/reverse!
      let topSpeed = (this.isSurging
        ? BOAT_CONFIG.surgeTopSpeed
        : BOAT_CONFIG.baseTopSpeed * Math.max(0.40, this.lastWindEval.efficiency)) * upgradeBoost;
      topSpeed *= THREE.MathUtils.lerp(0.90, 1.12, this.wind.intensityNorm);

      let fwdAccel = 0;
      if (this.isSurging || input.throttle > 0.05) {
        let accel = BOAT_CONFIG.sailAccelForce * Math.max(0.5, this.lastWindEval.efficiency);
        if (this.isSurging) accel *= 1.9;
        const room = Math.max(0, Math.min(1, 1 - fwdSpeed / Math.max(1, topSpeed)));
        fwdAccel += accel * (0.32 + 0.68 * room);
      } else if (input.throttle < -0.05) {
        // Crisp brake when moving forward, gentle reverse oar when stopped
        fwdAccel += fwdSpeed > 1.0 ? -fwdSpeed * 3.8 : input.throttle * BOAT_CONFIG.reverseOarForce;
      } else {
        // Gentle idle coast/friction when player releases W so docking never feels out of control
        fwdAccel -= fwdSpeed * 1.35;
      }

      fwdAccel -= fwdSpeed * BOAT_CONFIG.longitudinalDrag;
      const latAccel = -latSpeed * BOAT_CONFIG.lateralKeelGrip;

      this.velocity.x += (fwd.x * fwdAccel + this.tmpRight.x * latAccel) * dt;
      this.velocity.z += (fwd.z * fwdAccel + this.tmpRight.z * latAccel) * dt;
    } else {
      this.velocity.x *= 1 - 0.08 * dt;
      this.velocity.z *= 1 - 0.08 * dt;
    }

    // Integrate position
    this.position.addScaledVector(this.velocity, dt);
    this.horizontalSpeed = Math.hypot(this.velocity.x, this.velocity.z);

    // 5. Pitch & Roll driven by wave surface slope + carving turn bank
    const wavePitch = Math.atan2(sternSample.height - bowSample.height, 4.5);
    const waveRoll = Math.atan2(portSample.height - stbdSample.height, 2.1);
    const targetBankDeg = -input.steer * BOAT_CONFIG.carvingBankAngleDeg * Math.min(1, this.horizontalSpeed / 12);
    this.smoothedBankDeg = THREE.MathUtils.lerp(this.smoothedBankDeg, targetBankDeg, Math.min(1, dt * 5));

    const maxPitchRad = THREE.MathUtils.degToRad(BOAT_CONFIG.maxPitchDeg);
    const maxRollRad = THREE.MathUtils.degToRad(BOAT_CONFIG.maxRollDeg);
    const targetPitch = currentlyInWater
      ? THREE.MathUtils.clamp(wavePitch, -maxPitchRad, maxPitchRad)
      : THREE.MathUtils.clamp(-this.velocity.y * 0.045, -maxPitchRad, maxPitchRad);
    const targetRoll = THREE.MathUtils.clamp(
      (currentlyInWater ? waveRoll : 0) + THREE.MathUtils.degToRad(this.smoothedBankDeg),
      -maxRollRad,
      maxRollRad,
    );

    this.pitchRad = THREE.MathUtils.lerp(this.pitchRad, targetPitch, Math.min(1, dt * 6.5));
    this.rollRad = THREE.MathUtils.lerp(this.rollRad, targetRoll, Math.min(1, dt * 6.5));

    this.syncRigTransform();
  }

  updateVisuals(input: GameInputState, time: number, dt: number): void {
    const steer = this.isAnchored ? 0 : input.steer;
    // Articulated rudder
    const targetRudder = steer * 36;
    this.smoothedRudderDeg = THREE.MathUtils.lerp(this.smoothedRudderDeg, targetRudder, Math.min(1, dt * 11));
    this.rig.rudderPivot.rotation.y = THREE.MathUtils.degToRad(this.smoothedRudderDeg);

    // Auto-trimming billowing sail yardarm
    const targetSailYaw = THREE.MathUtils.clamp(this.lastWindEval.signedAngleToWindDeg * 0.42, -48, 48);
    this.smoothedSailYawDeg = THREE.MathUtils.lerp(this.smoothedSailYawDeg, targetSailYaw, Math.min(1, dt * 4.5));
    this.rig.mastPivot.rotation.y = THREE.MathUtils.degToRad(this.smoothedSailYawDeg);

    // Masthead pennant whips directly downwind
    const windWorldYaw = Math.atan2(this.wind.direction.x, this.wind.direction.z);
    const localPennantYaw = windWorldYaw - this.yawRad + Math.sin(time * 12) * 0.14;
    this.rig.pennantPivot.rotation.y = localPennantYaw;

    // Helmsman subtly leans into turns & breathes smoothly
    this.rig.heroPivot.rotation.z = THREE.MathUtils.degToRad(-steer * 10);
    this.rig.helmActor?.update(dt);

    // Drive SailCloth shader uniforms
    const inIrons = this.lastWindEval.pointOfSail === 'InIrons' || this.isAnchored;
    const targetBillow = inIrons
      ? 0.08
      : THREE.MathUtils.lerp(0.34, 1.08, this.lastWindEval.efficiency) * (this.isSurging ? 1.25 : 1.0);
    this.smoothedBillow = THREE.MathUtils.lerp(this.smoothedBillow, targetBillow, Math.min(1, dt * 5));

    const u = this.rig.sailMaterial.uniforms;
    u.uTime.value = time;
    u.uBillowAmount.value = this.smoothedBillow;
    u.uFlutterAmount.value = inIrons ? 0.20 : this.isSurging ? 0.12 : 0.055;
    u.uFlutterSpeed.value = inIrons ? 16.0 : this.isSurging ? 14.0 : 7.5;
    u.uSurgeGlow.value = this.isSurging
      ? 1.25
      : this.lastWindEval.isCrosswindSweetSpot
        ? THREE.MathUtils.lerp(0.35, 0.85, this.surgeCharge)
        : this.surgeCharge * 0.22;

    this.wake.update(this.position, this.forward, this.speedNormalized, this.isSurging, this.isInWater, this.ocean, dt);
    if (!this.isAnchored) {
      this.audio.updateTelemetry(this.speedNormalized, this.wind.intensityNorm, this.isSurging, !this.isInWater, false);
    }
  }

  private performWaveHop(): void {
    this.hopCooldownTimer = BOAT_CONFIG.hopCooldown;
    this.coyoteWaterTimer = 0;

    const crestBonus = this.lastCrestFactor * BOAT_CONFIG.waveCrestBonusImpulse;
    if (this.velocity.y < 0) this.velocity.y = 0;
    this.velocity.y += BOAT_CONFIG.waveHopImpulse + crestBonus;
    this.pitchRad = -0.32;

    this.audio.playWaveHop();
    this.wake.emitSplashBurst(this.position, 0.75);
    this.events.onWaveHop?.();
  }

  private activateSurge(): void {
    const ratio = Math.max(0, Math.min(1, this.surgeCharge));
    this.surgeTimer = BOAT_CONFIG.surgeDurationSec * THREE.MathUtils.lerp(0.55, 1.0, ratio);

    const fwd = this.forward;
    this.velocity.x += fwd.x * BOAT_CONFIG.surgeActivationImpulse;
    this.velocity.z += fwd.z * BOAT_CONFIG.surgeActivationImpulse;

    this.audio.playSurgeActivate();
    this.wake.emitSplashBurst(this.position, 1.05);
    this.events.onSurgeActivated?.();
  }

  private syncRigTransform(): void {
    this.rig.root.position.copy(this.position);
    this.rig.root.rotation.order = 'YXZ';
    this.rig.root.rotation.set(this.pitchRad, this.yawRad, this.rollRad);
  }
}
