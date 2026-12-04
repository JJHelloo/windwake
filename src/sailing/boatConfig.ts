export const BOAT_CONFIG = {
  baseTopSpeed: 19.0,
  surgeTopSpeed: 29.0,
  sailAccelForce: 28.0,
  reverseOarForce: 14.0,
  longitudinalDrag: 0.72,
  lateralKeelGrip: 9.2,

  rudderTurnRateDeg: 95.0,
  minPivotTurnRateDeg: 58.0,
  turnResponsiveness: 9.5,
  carvingBankAngleDeg: 13.0,

  surgeChargeRate: 0.30,
  surgePassiveDecay: 0.02,
  surgeMinActivation: 0.35,
  surgeDurationSec: 2.5,
  surgeActivationImpulse: 10.5,

  waveHopImpulse: 10.2,
  waveCrestBonusImpulse: 3.4,
  hopCoyoteWindow: 0.15,
  hopCooldown: 1.0,
  gravity: 19.6,
  airborneGravityMul: 1.25,

  buoyancySpring: 26.0,
  buoyancyDamping: 5.4,
  waterDraftOffset: 0.22,
  maxRollDeg: 26.0,
  maxPitchDeg: 22.0,
} as const;
