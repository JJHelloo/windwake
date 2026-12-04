export interface GerstnerWaveDef {
  dirDeg: number;
  wavelength: number;
  amplitude: number;
  steepness: number;
  speed: number;
}

export const OCEAN_CONFIG = {
  waves: [
    { dirDeg: 25,  wavelength: 34.0, amplitude: 0.65, steepness: 0.28, speed: 1.00 },
    { dirDeg: 110, wavelength: 21.0, amplitude: 0.35, steepness: 0.22, speed: 1.15 },
    { dirDeg: 200, wavelength: 11.5, amplitude: 0.16, steepness: 0.18, speed: 1.35 },
    { dirDeg: 310, wavelength: 6.8,  amplitude: 0.08, steepness: 0.14, speed: 1.60 },
  ] as readonly GerstnerWaveDef[],
  gridResolution: 152,
  innerCellSize: 1.6,
  horizonExtent: 680,
  fogNear: 240,
  fogFar: 650,
} as const;
