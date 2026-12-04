export const BOAT_CONFIG = {
  baseTopSpeed: 18.0,
  surgeTopSpeed: 28.0,
  sailAccelForce: 24.5,
  reverseOarForce: 9.5,
  longitudinalDrag: 0.50,
  lateralKeelGrip: 6.4,

  rudderTurnRateDeg: 85.0,
  minPivotTurnRateDeg: 46.0,
  turnResponsiveness: 7.5,
  carvingBankAngleDeg: 12.0,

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
