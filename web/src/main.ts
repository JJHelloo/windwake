import * as THREE from 'three';
import { ProceduralSeaAudio } from './core/audio';
import { InputManager } from './core/input';
import { PALETTE } from './core/palette';
import { GameState } from './core/state';
import { BoatController } from './sailing/boatController';
import { buildProceduralBoatRig } from './sailing/boatMesh';
import { BoatWakeSystem } from './sailing/boatWake';
import { SailingCameraRig } from './sailing/sailingCamera';
import { WindStreakField } from './sailing/windStreaks';
import { WindSystem } from './sailing/windSystem';
import { SailingHud } from './ui/sailingHud';
import './ui/styles.css';
import { InfiniteOceanMesh } from './world/oceanMesh';
import { OceanWaveSampler } from './world/oceanSampler';
import { SeaLandmarks } from './world/seaBuoys';
import { StylizedSkyDome } from './world/skyDome';
import { createToonMaterial } from './world/toonMaterial';

function bootstrap(): void {
  const app = document.getElementById('app');
  if (!app) throw new Error('Missing #app container');

  // Renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.className = 'webgl-canvas';
  app.appendChild(renderer.domElement);

  // Scene & Camera
  const scene = new THREE.Scene();
  scene.background = PALETTE.skyHorizon;

  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.2, 1100);
  const camRig = new SailingCameraRig(camera);

  // Core systems
  const gameState = new GameState();
  const input = new InputManager(renderer.domElement);
  const audio = new ProceduralSeaAudio();

  const unlockAudioOnce = () => {
    audio.unlock();
  };
  window.addEventListener('keydown', unlockAudioOnce, { once: true });
  window.addEventListener('pointerdown', unlockAudioOnce, { once: true });

  // World: Sky, Ocean, Landmarks
  const sky = new StylizedSkyDome();
  scene.add(sky.mesh);

  const oceanSampler = new OceanWaveSampler();
  const oceanMesh = new InfiniteOceanMesh(oceanSampler);
  scene.add(oceanMesh.mesh);

  const toonMat = createToonMaterial();
  const landmarks = new SeaLandmarks(toonMat);
  scene.add(landmarks.group);

  // Sailing: Wind, Streaks, Wake, Procedural Boat
  const wind = new WindSystem();
  const windStreaks = new WindStreakField(22);
  scene.add(windStreaks.group);

  const wake = new BoatWakeSystem(80);
  scene.add(wake.group);

  const boatRig = buildProceduralBoatRig(toonMat);
  scene.add(boatRig.root);

  const hud = new SailingHud(app, audio);

  const boat = new BoatController(boatRig, oceanSampler, wind, wake, audio, {
    onWaveHop: () => {
      hud.showToast('WAVE HOP!', 0.85);
    },
    onWaterLanding: (impact) => {
      camRig.addShake(0.24 + impact * 0.46);
    },
    onSurgeActivated: () => {
      camRig.addShake(0.36);
      hud.showToast('CROSSWIND SURGE!', 1.4);
    },
    onCrosswindEntered: () => {
      hud.showToast('CROSSWIND SWEET SPOT ★', 1.1);
    },
  });

  // Resize handling
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Fixed-timestep physics loop (120Hz substeps for rock-solid buoyancy)
  let elapsed = 0;
  let lastFrameMs = performance.now();
  let accumulator = 0;
  const FIXED_DT = 1 / 120;
  const camDir = new THREE.Vector3();

  const tick = (nowMs: number) => {
    requestAnimationFrame(tick);

    const frameDt = Math.min(0.05, Math.max(0.0001, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;

    if (gameState.mode === 'Paused') return;

    elapsed += frameDt;
    oceanSampler.time = elapsed;

    const inputState = input.sample(frameDt);
    wind.update(elapsed, frameDt, inputState.windShift);
    boat.handleDiscreteActions(inputState);

    accumulator += frameDt;
    while (accumulator >= FIXED_DT) {
      boat.stepPhysics(inputState, FIXED_DT);
      accumulator -= FIXED_DT;
    }

    boat.updateVisuals(inputState, elapsed, frameDt);
    oceanMesh.update(elapsed, boat.position);
    landmarks.update(oceanSampler, frameDt);
    windStreaks.update(wind, boat.position, frameDt, boat.isSurging);
    camRig.update(boat, inputState, oceanSampler, elapsed, frameDt);
    sky.update(elapsed, camera.position);

    // Camera-relative compass telemetry ("Up" on compass == screen forward)
    camera.getWorldDirection(camDir);
    const camYawDeg = (Math.atan2(camDir.x, camDir.z) * 180) / Math.PI;
    const windYawDeg = (Math.atan2(wind.direction.x, wind.direction.z) * 180) / Math.PI;
    const boatYawDeg = (boat.yawRad * 180) / Math.PI;

    const deltaDeg = (from: number, to: number) => {
      let d = (to - from + 540) % 360 - 180;
      if (d < -180) d += 360;
      return d;
    };

    hud.update(
      {
        windRelDeg: -deltaDeg(camYawDeg, windYawDeg),
        boatRelDeg: -deltaDeg(camYawDeg, boatYawDeg),
        pointOfSail: boat.lastWindEval.pointOfSail,
        isSweetSpot: boat.lastWindEval.isCrosswindSweetSpot,
        surgeCharge: boat.surgeCharge,
        canActivateSurge: boat.canActivateSurge,
        isSurging: boat.isSurging,
        metersPerSec: boat.horizontalSpeed,
        canWaveHop: boat.canWaveHop,
      },
      frameDt,
    );

    renderer.render(scene, camera);
  };

  requestAnimationFrame(tick);
}

bootstrap();
