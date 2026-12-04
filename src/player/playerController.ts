import * as THREE from 'three';
import type { ProceduralSeaAudio } from '../core/audio';
import type { GameInputState } from '../core/input';
import { PALETTE } from '../core/palette';
import type { WindSystem } from '../sailing/windSystem';
import type { ActorAnimName } from '../world/assetLibrary';
import { resolveActorPairSeparation } from '../world/collision';
import type { GrappleAnchor, IslandWorld } from '../world/islands';
import type { OceanWaveSampler } from '../world/oceanSampler';
import type { HeroRig } from './playerMesh';

export interface CombatTarget {
  id: string;
  position: THREE.Vector3;
  alive: boolean;
  staggered: boolean;
}

export interface SwordStrikeEvent {
  origin: THREE.Vector3;
  forward: THREE.Vector3;
  range: number;
  damage: number;
  knockback: number;
  isFinisher: boolean;
  isCounter: boolean;
}

export interface HeroCallbacks {
  onSwordStrike: (strike: SwordStrikeEvent) => void;
  onCameraShake: (amount: number) => void;
  onHitStop: (seconds: number) => void;
  onSlowMo: (seconds: number, scale: number) => void;
  onToast: (msg: string, dur?: number) => void;
  onParrySuccess?: (pos: THREE.Vector3) => void;
  onPlayerDefeated: () => void;
}

/**
 * Responsive third-person action-adventure Hero controller:
 * - Snappy camera-relative movement, coyote jump, swimming
 * - Dodge Roll (i-frames)
 * - Paraglider (tailwind boost + turquoise Wind Updraft lift)
 * - Grappling Hook (zips cleanly to golden Grapple Anchor Rings)
 * - 3-Hit Sword Combo with forward lunge & sweeping cel-shaded slash arc
 * - Directional Parry (0.24s window -> Hit-Stop + 0.50s Slow-Mo Counter-Slash window)
 * - Lock-On targeting camera support
 */
export class PlayerController {
  public readonly position = new THREE.Vector3();
  public readonly velocity = new THREE.Vector3();
  public yawRad = 0;

  public maxHearts = 5;
  public hearts = 5;
  public stamina = 1.0;
  public swordDamageMultiplier = 1.0;

  public isActive = false;
  public isGrounded = false;
  public isGliding = false;
  public isSwimming = false;
  public isGrappling = false;

  // Dodge / Parry / Combat states
  private dodgeTimer = 0;
  private dodgeCooldown = 0;
  private parryTimer = 0;
  private parryCooldown = 0;
  private counterWindowTimer = 0;
  private invulnTimer = 0;

  private attackTimer = 0;
  private comboStep = 0;
  private comboResetTimer = 0;
  private slashVisTimer = 0;
  private coyoteTimer = 0;
  private activeDodgeAnim: ActorAnimName = 'dodge';

  private grappleTarget: THREE.Vector3 | null = null;
  public highlightedGrapple: GrappleAnchor | null = null;
  public lockedTarget: CombatTarget | null = null;

  private readonly tmpForward = new THREE.Vector3();
  private readonly tmpRight = new THREE.Vector3();
  private readonly tmpMove = new THREE.Vector3();

  // Camera state while on foot
  public camYawRad = 0;
  public camPitchDeg = 18;
  private camSmoothedPos = new THREE.Vector3();
  private camLookTarget = new THREE.Vector3();
  private camShakeTrauma = 0;

  constructor(
    public readonly rig: HeroRig,
    private readonly audio: ProceduralSeaAudio,
    private readonly callbacks: HeroCallbacks,
  ) {
    this.rig.root.visible = false;
  }

  get isParryActive(): boolean {
    return this.parryTimer > 0;
  }

  get isCounterReady(): boolean {
    return this.counterWindowTimer > 0;
  }

  get isInvulnerable(): boolean {
    return this.invulnTimer > 0 || this.dodgeTimer > 0.1;
  }

  get forward(): THREE.Vector3 {
    this.tmpForward.set(Math.sin(this.yawRad), 0, Math.cos(this.yawRad));
    return this.tmpForward;
  }

  spawnOnFoot(pos: THREE.Vector3, facingYawRad: number, blendFromCameraPos?: THREE.Vector3): void {
    this.isActive = true;
    this.position.copy(pos);
    this.velocity.set(0, 2.2, 0);
    this.yawRad = facingYawRad;
    this.camYawRad = facingYawRad;
    this.camPitchDeg = 18;
    this.isGliding = false;
    this.isGrappling = false;
    this.grappleTarget = null;
    this.lockedTarget = null;
    this.dodgeTimer = 0;
    this.parryTimer = 0;
    this.attackTimer = 0;
    this.counterWindowTimer = 0;
    this.stamina = 1;
    this.rig.root.visible = true;
    this.rig.root.position.copy(pos);
    if (blendFromCameraPos) {
      this.camSmoothedPos.copy(blendFromCameraPos);
    } else {
      this.camSmoothedPos.set(pos.x - Math.sin(facingYawRad) * 8, pos.y + 4, pos.z - Math.cos(facingYawRad) * 8);
    }
  }

  despawnToBoat(): void {
    this.isActive = false;
    this.isGliding = false;
    this.isGrappling = false;
    this.grappleTarget = null;
    this.lockedTarget = null;
    this.rig.root.visible = false;
    this.rig.grappleLine.visible = false;
  }

  addCameraShake(amount: number): void {
    this.camShakeTrauma = Math.min(1, this.camShakeTrauma + amount);
  }

  healFull(): void {
    this.hearts = this.maxHearts;
  }

  healHearts(amount: number): void {
    this.hearts = Math.min(this.maxHearts, this.hearts + amount);
  }

  /**
   * Called by enemies/projectiles when hitting the hero.
   * Returns 'parried' | 'dodged' | 'hit'.
   */
  receiveIncomingAttack(attackerPos: THREE.Vector3, damageHearts = 1): 'parried' | 'dodged' | 'hit' {
    if (!this.isActive) return 'dodged';

    if (this.isParryActive) {
      this.parryTimer = 0;
      this.counterWindowTimer = 0.65;
      this.invulnTimer = 0.45;
      this.audio.playParryClang();
      this.callbacks.onHitStop(0.09);
      this.callbacks.onSlowMo(0.48, 0.26);
      this.callbacks.onCameraShake(0.55);
      this.callbacks.onParrySuccess?.(this.position.clone().add(new THREE.Vector3(0, 2.0, 0)));
      this.callbacks.onToast('PARRY! PRESS ATTACK TO COUNTER!', 1.2);
      // Snap hero to face attacker
      this.yawRad = Math.atan2(attackerPos.x - this.position.x, attackerPos.z - this.position.z);
      return 'parried';
    }

    if (this.isInvulnerable) {
      return 'dodged';
    }

    this.hearts = Math.max(0, this.hearts - damageHearts);
    this.invulnTimer = 0.95;
    this.audio.playPlayerHurt();
    this.callbacks.onCameraShake(0.5);
    this.callbacks.onHitStop(0.05);

    const knockX = this.position.x - attackerPos.x;
    const knockZ = this.position.z - attackerPos.z;
    const len = Math.hypot(knockX, knockZ) || 1;
    this.velocity.x = (knockX / len) * 9.5;
    this.velocity.z = (knockZ / len) * 9.5;
    this.velocity.y = 4.2;

    if (this.hearts <= 0) {
      this.callbacks.onPlayerDefeated();
    }
    return 'hit';
  }

  update(
    input: GameInputState,
    world: IslandWorld,
    ocean: OceanWaveSampler,
    wind: WindSystem,
    enemies: CombatTarget[],
    dt: number,
    time: number,
  ): void {
    if (!this.isActive) return;

    // Timers
    if (this.dodgeTimer > 0) this.dodgeTimer = Math.max(0, this.dodgeTimer - dt);
    if (this.dodgeCooldown > 0) this.dodgeCooldown = Math.max(0, this.dodgeCooldown - dt);
    if (this.parryTimer > 0) this.parryTimer = Math.max(0, this.parryTimer - dt);
    if (this.parryCooldown > 0) this.parryCooldown = Math.max(0, this.parryCooldown - dt);
    if (this.counterWindowTimer > 0) this.counterWindowTimer = Math.max(0, this.counterWindowTimer - dt);
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.attackTimer > 0) this.attackTimer = Math.max(0, this.attackTimer - dt);
    if (this.comboResetTimer > 0) {
      this.comboResetTimer = Math.max(0, this.comboResetTimer - dt);
      if (this.comboResetTimer === 0) this.comboStep = 0;
    }
    if (this.slashVisTimer > 0) this.slashVisTimer = Math.max(0, this.slashVisTimer - dt);

    // Camera orbit via Right-Click drag OR Q/E keys, plus gentle auto-follow when steering left/right
    if (input.orbitActive) {
      this.camYawRad -= THREE.MathUtils.degToRad(input.orbitDeltaX);
      this.camPitchDeg = THREE.MathUtils.clamp(this.camPitchDeg + input.orbitDeltaY, 8, 46);
    } else if (Math.abs(input.camKeyTurn) > 0.01) {
      this.camYawRad -= input.camKeyTurn * dt * 2.2;
    } else if (!this.lockedTarget && Math.abs(input.moveX) > 0.1 && input.moveY >= 0) {
      // Gentle Wind-Waker camera follow behind hero when turning left/right
      this.camYawRad -= input.moveX * dt * 0.95;
    }

    // Lock-On toggle
    if (this.lockedTarget && (!this.lockedTarget.alive || this.position.distanceTo(this.lockedTarget.position) > 28)) {
      this.lockedTarget = null;
    }
    if (input.lockOnPressed) {
      if (this.lockedTarget) {
        this.lockedTarget = null;
      } else {
        let best: CombatTarget | null = null;
        let bestDist = 24;
        for (const e of enemies) {
          if (!e.alive) continue;
          const d = this.position.distanceTo(e.position);
          if (d < bestDist) {
            bestDist = d;
            best = e;
          }
        }
        this.lockedTarget = best;
        if (best) this.callbacks.onToast('LOCKED ON', 0.75);
      }
    }

    // Highlight nearest Grapple Anchor Ring
    this.highlightedGrapple = world.findNearestGrappleAnchor(this.position, 30);

    // Trigger Grappling Hook (G)
    if (input.grapplePressed && this.highlightedGrapple && !this.isGrappling) {
      this.isGrappling = true;
      this.isGliding = false;
      this.grappleTarget = this.highlightedGrapple.position.clone();
      this.audio.playGrappleZip();
      this.callbacks.onToast('GRAPPLE!', 0.65);
    }

    // Grappling zip state
    if (this.isGrappling && this.grappleTarget) {
      const toTarget = this.grappleTarget.clone().sub(this.position);
      const dist = toTarget.length();
      if (dist < 1.8) {
        this.isGrappling = false;
        this.grappleTarget = null;
        this.velocity.set(Math.sin(this.yawRad) * 5.5, 8.2, Math.cos(this.yawRad) * 5.5);
        this.rig.grappleLine.visible = false;
      } else {
        toTarget.normalize();
        const zipSpeed = 30;
        this.position.addScaledVector(toTarget, Math.min(dist, zipSpeed * dt));
        this.yawRad = Math.atan2(toTarget.x, toTarget.z);
        this.rig.grappleLine.visible = true;
        this.rig.grappleLinePositions[0] = this.position.x;
        this.rig.grappleLinePositions[1] = this.position.y + 1.1;
        this.rig.grappleLinePositions[2] = this.position.z;
        this.rig.grappleLinePositions[3] = this.grappleTarget.x;
        this.rig.grappleLinePositions[4] = this.grappleTarget.y;
        this.rig.grappleLinePositions[5] = this.grappleTarget.z;
        this.rig.grappleLine.geometry.attributes.position.needsUpdate = true;
      }
      this.syncRig(time, dt);
      return;
    }
    this.rig.grappleLine.visible = false;

    // Camera-relative movement direction
    const camFwdX = Math.sin(this.camYawRad);
    const camFwdZ = Math.cos(this.camYawRad);
    this.tmpRight.set(-camFwdZ, 0, camFwdX);
    this.tmpMove.set(
      camFwdX * input.moveY + this.tmpRight.x * input.moveX,
      0,
      camFwdZ * input.moveY + this.tmpRight.z * input.moveX,
    );
    const hasMoveInput = this.tmpMove.lengthSq() > 0.01;
    if (hasMoveInput) this.tmpMove.normalize();

    // Directional Parry (RMB / K)
    if (input.parryPressed && this.parryCooldown <= 0 && !this.isGliding && !this.isSwimming) {
      this.parryTimer = 0.25;
      this.parryCooldown = 0.45;
      this.attackTimer = 0;
      if (this.lockedTarget) {
        this.yawRad = Math.atan2(this.lockedTarget.position.x - this.position.x, this.lockedTarget.position.z - this.position.z);
      }
    }

    // 3-Hit Sword Combo / Slow-Mo Counter-Slash (LMB / J)
    if (input.attackPressed && this.attackTimer <= 0 && !this.isGliding && !this.isSwimming) {
      this.performSwordAttack();
    }

    // Dodge Roll / Z-Target Side-Hop & Backflip (Shift)
    if (input.dodgePressed && this.dodgeCooldown <= 0 && this.isGrounded && !this.isSwimming) {
      this.dodgeTimer = 0.34;
      this.dodgeCooldown = 0.50;
      this.attackTimer = 0;
      this.isGliding = false;

      if (this.lockedTarget && this.lockedTarget.alive) {
        // True Zelda Z-Targeting side-hop / backflip while staying locked onto enemy!
        const toTargetYaw = Math.atan2(
          this.lockedTarget.position.x - this.position.x,
          this.lockedTarget.position.z - this.position.z,
        );
        this.yawRad = toTargetYaw;
        const dodgeDir = hasMoveInput ? this.tmpMove.clone() : this.forward.clone().negate();
        this.velocity.x = dodgeDir.x * 15.2;
        this.velocity.z = dodgeDir.z * 15.2;
        this.velocity.y = 3.2; // Crisp hop arc!
        if (Math.abs(input.moveX) > Math.abs(input.moveY) * 0.85) {
          this.activeDodgeAnim = input.moveX > 0 ? 'dodge_right' : 'dodge_left';
        } else if (input.moveY <= 0) {
          this.activeDodgeAnim = 'dodge_back';
        } else {
          this.activeDodgeAnim = 'dodge';
        }
      } else {
        if (hasMoveInput) {
          this.yawRad = Math.atan2(this.tmpMove.x, this.tmpMove.z);
        }
        const dir = this.forward;
        this.velocity.x = dir.x * 14.5;
        this.velocity.z = dir.z * 14.5;
        this.activeDodgeAnim = 'dodge';
      }
      this.rig.actor?.play(this.activeDodgeAnim, false, true);
    }

    // Ground & Ocean height queries
    const ground = world.sampleGround(this.position.x, this.position.z);
    const waveY = ocean.sample(this.position.x, this.position.z).height;
    const isOverWater = !ground.onLand && this.position.y <= waveY + 0.65;
    this.isSwimming = isOverWater;

    // Jump & Paraglider
    if (this.isGrounded || this.isSwimming) {
      this.coyoteTimer = 0.14;
      this.isGliding = false;
      this.stamina = Math.min(1, this.stamina + dt * 0.42);
    } else {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    }

    if (input.jumpPressed && this.coyoteTimer > 0 && this.dodgeTimer <= 0) {
      this.velocity.y = this.isSwimming ? 8.2 : 10.2;
      this.isGrounded = false;
      this.coyoteTimer = 0;
      this.audio.playWaveHop();
    } else if (!this.isGrounded && !this.isSwimming && input.jumpHeld && this.velocity.y < 1.2 && this.stamina > 0.05) {
      this.isGliding = true;
    } else if (!input.jumpHeld || this.stamina <= 0.02) {
      this.isGliding = false;
    }

    // Horizontal locomotion
    if (this.dodgeTimer > 0) {
      this.velocity.x *= 1 - 1.8 * dt;
      this.velocity.z *= 1 - 1.8 * dt;
    } else if (this.attackTimer > 0.08) {
      this.velocity.x *= 1 - 7.0 * dt;
      this.velocity.z *= 1 - 7.0 * dt;
    } else {
      const targetSpeed = this.isGliding ? 11.2 : this.isSwimming ? 6.8 : 9.8;
      const accel = this.isGrounded ? 68 : this.isGliding ? 18 : 26;
      let tx = hasMoveInput ? this.tmpMove.x * targetSpeed : 0;
      let tz = hasMoveInput ? this.tmpMove.z * targetSpeed : 0;

      if (this.isGliding) {
        tx += wind.direction.x * 3.8;
        tz += wind.direction.z * 3.8;
        this.stamina = Math.max(0, this.stamina - dt * 0.10);
      }

      const blend = Math.min(1, dt * accel * 0.35);
      this.velocity.x = THREE.MathUtils.lerp(this.velocity.x, tx, blend);
      this.velocity.z = THREE.MathUtils.lerp(this.velocity.z, tz, blend);

      if (this.lockedTarget && !this.isGliding) {
        const targetYaw = Math.atan2(this.lockedTarget.position.x - this.position.x, this.lockedTarget.position.z - this.position.z);
        this.yawRad = lerpAngle(this.yawRad, targetYaw, Math.min(1, dt * 14));
      } else if (hasMoveInput) {
        const moveYaw = Math.atan2(this.tmpMove.x, this.tmpMove.z);
        this.yawRad = lerpAngle(this.yawRad, moveYaw, Math.min(1, dt * 13));
      }
    }

    // Vertical physics (gravity, gliding, turquoise Wind Updraft lift, swimming)
    if (this.isSwimming) {
      const targetSwimY = waveY - 0.35;
      this.velocity.y = THREE.MathUtils.lerp(this.velocity.y, (targetSwimY - this.position.y) * 8, Math.min(1, dt * 8));
    } else if (this.isGliding) {
      const updraft = world.sampleUpdraftLift(this.position);
      if (updraft > 0) {
        this.velocity.y = Math.min(10.5, this.velocity.y + updraft * dt);
        this.stamina = Math.min(1, this.stamina + dt * 0.25); // Updrafts refresh stamina!
      } else {
        this.velocity.y = Math.max(-2.5, this.velocity.y - 12 * dt);
      }
    } else {
      this.velocity.y -= 24.5 * dt;
    }

    // Integrate with gentle steep-cliff resistance, solid static obstacles, and enemy body separation
    const prevX = this.position.x;
    const prevZ = this.position.z;
    const prevY = this.position.y;
    const wasGrounded = this.isGrounded;

    this.position.addScaledVector(this.velocity, dt);

    // Prevent sprinting straight up sheer cliff walls (>56° slope) while keeping beaches, hills & pier ramps smooth
    if (wasGrounded && this.velocity.y <= 0.5) {
      const stepDist = Math.hypot(this.position.x - prevX, this.position.z - prevZ);
      if (stepDist > 0.002) {
        const probeGround = world.sampleGround(this.position.x, this.position.z);
        const climb = probeGround.height - prevY;
        if (probeGround.onLand && climb > 0.65 && climb / stepDist > 1.48) {
          // Sample terrain gradient to slide smoothly along the cliff face
          const gx = world.sampleGround(prevX + 0.35, prevZ).height - world.sampleGround(prevX - 0.35, prevZ).height;
          const gz = world.sampleGround(prevX, prevZ + 0.35).height - world.sampleGround(prevX, prevZ - 0.35).height;
          const gLen = Math.hypot(gx, gz);
          if (gLen > 0.01) {
            const nx = -gx / gLen;
            const nz = -gz / gLen;
            this.position.x = prevX;
            this.position.z = prevZ;
            const uphill = this.velocity.x * (-nx) + this.velocity.z * (-nz);
            if (uphill > 0) {
              this.velocity.x += nx * uphill;
              this.velocity.z += nz * uphill;
            }
            this.position.x += this.velocity.x * dt;
            this.position.z += this.velocity.z * dt;
          } else {
            this.position.x = prevX;
            this.position.z = prevZ;
          }
        }
      }
    }

    // Solid collision against cottages, lighthouse, market stall, ruin arch pillars, shrines, palms, chests & NPCs
    world.resolveActorCollision(this.position, this.velocity, 0.56, 1.85);

    // Solid body separation against alive enemies so Hero & enemies never walk through each other
    for (const e of enemies) {
      if (!e.alive) continue;
      const eRad = e.id === 'tempest-construct' ? 2.1 : 0.72;
      resolveActorPairSeparation(this.position, this.velocity, 0.54, e.position, eRad, 2.2);
    }

    const postGround = world.sampleGround(this.position.x, this.position.z);
    if (postGround.onLand && this.position.y <= postGround.height) {
      this.position.y = postGround.height;
      if (this.velocity.y < 0) this.velocity.y = 0;
      this.isGrounded = true;
      this.isGliding = false;
    } else if (!this.isSwimming) {
      this.isGrounded = false;
    }

    this.audio.updateTelemetry(Math.hypot(this.velocity.x, this.velocity.z) / 14, wind.intensityNorm, false, this.isGliding, true);
    this.syncRig(time, dt);
  }

  updateCamera(camera: THREE.PerspectiveCamera, islands: IslandWorld, ocean: OceanWaveSampler, time: number, dt: number): void {
    if (!this.isActive) return;

    if (this.lockedTarget && this.lockedTarget.alive) {
      const toEnemyYaw = Math.atan2(
        this.lockedTarget.position.x - this.position.x,
        this.lockedTarget.position.z - this.position.z,
      );
      this.camYawRad = lerpAngle(this.camYawRad, toEnemyYaw, Math.min(1, dt * 6));
    }

    const dist = this.isGliding ? 11.0 : this.lockedTarget ? 8.8 : 7.6;
    const pitchRad = THREE.MathUtils.degToRad(this.camPitchDeg);
    const hDist = Math.cos(pitchRad) * dist;
    const vDist = Math.sin(pitchRad) * dist;

    const desiredX = this.position.x - Math.sin(this.camYawRad) * hDist;
    const desiredZ = this.position.z - Math.cos(this.camYawRad) * hDist;
    let desiredY = this.position.y + 1.9 + vDist;

    // Terrain, wave & building clearance so the on-foot camera NEVER clips hills, ocean, or roofs!
    let camPos = new THREE.Vector3(desiredX, desiredY, desiredZ);
    islands.resolveActorCollision(camPos, null, 0.85, 1.0);
    const gSample = islands.sampleGround(camPos.x, camPos.z);
    const waveY = ocean.sample(camPos.x, camPos.z).height;
    const minCamY = gSample.onLand ? Math.max(gSample.height + 2.2, waveY + 1.8) : waveY + 1.8;
    camPos.y = Math.max(camPos.y, minCamY);

    this.camSmoothedPos.lerp(camPos, Math.min(1, dt * 11));

    let shakeX = 0;
    let shakeY = 0;
    if (this.camShakeTrauma > 0.001) {
      const mag = this.camShakeTrauma * this.camShakeTrauma * 0.45;
      shakeX = Math.sin(time * 43) * mag;
      shakeY = Math.cos(time * 39) * mag;
      this.camShakeTrauma = Math.max(0, this.camShakeTrauma - dt * 2.5);
    }

    const targetFov = this.isGliding ? 68 : this.counterWindowTimer > 0 ? 52 : 60;
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * 6));
      camera.updateProjectionMatrix();
    }

    camera.position.set(this.camSmoothedPos.x + shakeX, this.camSmoothedPos.y + shakeY, this.camSmoothedPos.z);

    if (this.lockedTarget && this.lockedTarget.alive) {
      this.camLookTarget.lerpVectors(this.position, this.lockedTarget.position, 0.35);
      this.camLookTarget.y += 1.4;
    } else {
      this.camLookTarget.set(this.position.x, this.position.y + 1.65, this.position.z);
    }
    camera.lookAt(this.camLookTarget);
  }

  private performSwordAttack(): void {
    const isCounter = this.counterWindowTimer > 0;
    if (isCounter) {
      this.counterWindowTimer = 0;
      this.comboStep = 3;
    } else {
      this.comboStep = (this.comboStep % 3) + 1;
    }

    const isFinisher = this.comboStep === 3;
    this.attackTimer = isFinisher ? 0.34 : 0.23;
    this.comboResetTimer = 0.72;
    this.slashVisTimer = 0.28;

    if (this.lockedTarget && this.lockedTarget.alive) {
      this.yawRad = Math.atan2(this.lockedTarget.position.x - this.position.x, this.lockedTarget.position.z - this.position.z);
    }

    const fwd = this.forward;
    const lunge = isCounter ? 12.5 : isFinisher ? 9.5 : 6.2;
    this.velocity.x = fwd.x * lunge;
    this.velocity.z = fwd.z * lunge;

    this.rig.slashArcMat.color.copy(isCounter || isFinisher ? PALETTE.surgeGold : PALETTE.runeCyan);
    this.rig.slashArcMesh.rotation.z = this.comboStep === 2 ? Math.PI : 0;
    this.rig.slashArcMesh.scale.setScalar(isCounter ? 1.35 : isFinisher ? 1.15 : 0.95);

    this.audio.playSwordSwing(this.comboStep);
    this.callbacks.onSwordStrike({
      origin: this.position.clone(),
      forward: fwd.clone(),
      range: isCounter ? 4.4 : isFinisher ? 3.8 : 3.3,
      damage: (isCounter ? 4 : isFinisher ? 2.5 : 1.5) * this.swordDamageMultiplier,
      knockback: isCounter ? 14 : isFinisher ? 11 : 5.5,
      isFinisher,
      isCounter,
    });
  }

  private syncRig(time: number, dt: number): void {
    this.rig.root.position.copy(this.position);
    this.rig.root.rotation.set(0, this.yawRad, 0);

    const hSpeed = Math.hypot(this.velocity.x, this.velocity.z);
    const speedNorm = Math.min(1, hSpeed / 9.8);
    const blend = Math.min(1, dt * 16);

    // Expressive procedural athletic animation on our sleek stylized Hero rig!
    let targetBodyPitch = 0;
    let targetBodyY = 0;
    let targetTorsoYaw = 0;
    let targetLegL = 0;
    let targetLegR = 0;
    let targetArmRX = -0.18;
    let targetArmRY = 0;
    let targetArmRZ = -0.12;
    let targetArmLX = -0.35;
    let targetArmLY = 0.25;
    let targetArmLZ = 0.14;

    if (this.dodgeTimer > 0) {
      const t = 1 - this.dodgeTimer / 0.34;
      targetBodyPitch = this.activeDodgeAnim === 'dodge_back' ? -t * Math.PI * 2 : t * Math.PI * 2;
      targetBodyY = Math.sin(t * Math.PI) * 0.42;
      targetLegL = 0.65;
      targetLegR = 0.65;
    } else if (this.attackTimer > 0) {
      const maxDur = this.comboStep === 3 ? 0.34 : 0.23;
      const swingT = 1 - this.attackTimer / maxDur;
      if (this.comboStep === 1) {
        targetTorsoYaw = THREE.MathUtils.lerp(0.65, -0.75, swingT);
        targetArmRX = -1.35;
        targetArmRY = THREE.MathUtils.lerp(1.1, -1.35, swingT);
        targetArmRZ = -0.65;
      } else if (this.comboStep === 2) {
        targetTorsoYaw = THREE.MathUtils.lerp(-0.75, 0.72, swingT);
        targetArmRX = -1.25;
        targetArmRY = THREE.MathUtils.lerp(-1.3, 1.25, swingT);
        targetArmRZ = -0.35;
      } else {
        targetTorsoYaw = THREE.MathUtils.lerp(0.35, -0.35, swingT);
        targetArmRX = THREE.MathUtils.lerp(-2.65, 0.25, swingT);
        targetArmRZ = -0.18;
        targetBodyPitch = THREE.MathUtils.lerp(-0.18, 0.24, swingT);
      }
      targetLegL = -0.32;
      targetLegR = 0.36;
    } else if (this.parryTimer > 0) {
      targetTorsoYaw = 0.32;
      targetArmLX = -1.25;
      targetArmLY = 0.95;
      targetArmLZ = 0.1;
      targetArmRX = -0.45;
      targetArmRZ = -0.35;
    } else if (this.isGliding) {
      targetBodyPitch = 0.28;
      targetArmLX = -2.85;
      targetArmRX = -2.85;
      targetArmLZ = 0.25;
      targetArmRZ = -0.25;
      targetLegL = 0.28 + Math.sin(time * 4.5) * 0.12;
      targetLegR = -0.18 - Math.sin(time * 4.5) * 0.12;
    } else if (!this.isGrounded && !this.isSwimming) {
      targetBodyPitch = 0.1;
      targetLegL = 0.45;
      targetLegR = -0.35;
      targetArmLX = -0.8;
      targetArmRX = -0.7;
    } else if (hSpeed > 0.6) {
      const cycle = time * (8.5 + speedNorm * 4.5);
      const stride = Math.sin(cycle) * (0.45 + speedNorm * 0.48);
      targetLegL = stride;
      targetLegR = -stride;
      targetArmLX = -0.35 - stride * 0.48;
      targetArmRX = -0.25 + stride * 0.42;
      targetTorsoYaw = -stride * 0.18;
      targetBodyPitch = 0.08 + speedNorm * 0.12;
      targetBodyY = Math.abs(Math.cos(cycle)) * 0.09 * speedNorm;
    } else {
      // Subtle heroic breathing idle
      const breath = Math.sin(time * 2.4);
      targetBodyY = breath * 0.025;
      targetArmRX = -0.22 + breath * 0.04;
      targetArmLX = -0.38 - breath * 0.03;
    }

    this.rig.bodyPivot.rotation.x = this.dodgeTimer > 0 ? targetBodyPitch : THREE.MathUtils.lerp(this.rig.bodyPivot.rotation.x, targetBodyPitch, blend);
    this.rig.bodyPivot.position.y = THREE.MathUtils.lerp(this.rig.bodyPivot.position.y, targetBodyY, blend);
    this.rig.torsoPivot.rotation.y = THREE.MathUtils.lerp(this.rig.torsoPivot.rotation.y, targetTorsoYaw, blend);
    this.rig.leftLegPivot.rotation.x = THREE.MathUtils.lerp(this.rig.leftLegPivot.rotation.x, targetLegL, blend);
    this.rig.rightLegPivot.rotation.x = THREE.MathUtils.lerp(this.rig.rightLegPivot.rotation.x, targetLegR, blend);
    this.rig.rightArmPivot.rotation.x = THREE.MathUtils.lerp(this.rig.rightArmPivot.rotation.x, targetArmRX, blend);
    this.rig.rightArmPivot.rotation.y = THREE.MathUtils.lerp(this.rig.rightArmPivot.rotation.y, targetArmRY, blend);
    this.rig.rightArmPivot.rotation.z = THREE.MathUtils.lerp(this.rig.rightArmPivot.rotation.z, targetArmRZ, blend);
    this.rig.leftArmPivot.rotation.x = THREE.MathUtils.lerp(this.rig.leftArmPivot.rotation.x, targetArmLX, blend);
    this.rig.leftArmPivot.rotation.y = THREE.MathUtils.lerp(this.rig.leftArmPivot.rotation.y, targetArmLY, blend);
    this.rig.leftArmPivot.rotation.z = THREE.MathUtils.lerp(this.rig.leftArmPivot.rotation.z, targetArmLZ, blend);

    // Dynamic windswept cape & cap-tail flutter!
    const capeLift = 0.14 + speedNorm * 0.55 + (this.isGliding ? 0.65 : 0) + Math.sin(time * (5.5 + speedNorm * 6)) * (0.06 + speedNorm * 0.11);
    this.rig.capePivot.rotation.x = THREE.MathUtils.lerp(this.rig.capePivot.rotation.x, capeLift, Math.min(1, dt * 10));
    this.rig.capTailPivot.rotation.x = THREE.MathUtils.lerp(this.rig.capTailPivot.rotation.x, capeLift * 0.55, Math.min(1, dt * 10));

    // Emissive blade rune blooms brightly during combos & parry-counters!
    this.rig.swordGlowMat.emissiveIntensity =
      this.counterWindowTimer > 0 ? 3.2 : this.attackTimer > 0 ? 2.2 : 0.65;

    // Glowing parry ring
    this.rig.shieldGlow.visible = this.parryTimer > 0;

    // Paraglider visibility
    this.rig.gliderGroup.visible = this.isGliding;
    if (this.isGliding) {
      this.rig.gliderGroup.rotation.z = Math.sin(time * 5) * 0.05;
    }

    // Sword slash arc VFX fade
    if (this.slashVisTimer > 0) {
      this.rig.slashArcMat.opacity = Math.min(0.95, (this.slashVisTimer / 0.28) * 1.15);
      this.rig.slashArcMesh.rotation.y = (0.28 - this.slashVisTimer) * (this.comboStep === 2 ? -5.5 : 5.5);
    } else {
      this.rig.slashArcMat.opacity = 0;
    }

    // Hurt blink feedback
    this.rig.bodyPivot.visible = this.invulnTimer <= 0 || Math.floor(time * 22) % 2 === 0;
  }
}

function lerpAngle(a: number, b: number, t: number): number {
  let diff = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
  return a + diff * t;
}
