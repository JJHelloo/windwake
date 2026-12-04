import * as THREE from 'three';
import { ProceduralSeaAudio } from './core/audio';
import { InputManager } from './core/input';
import { PALETTE } from './core/palette';
import { ProgressionManager } from './core/progression';
import { GameState } from './core/state';
import { PlayerController } from './player/playerController';
import { buildHeroRig } from './player/playerMesh';
import { BoatController } from './sailing/boatController';
import { buildProceduralBoatRig } from './sailing/boatMesh';
import { BoatWakeSystem } from './sailing/boatWake';
import { SailingCameraRig } from './sailing/sailingCamera';
import { WindStreakField } from './sailing/windStreaks';
import { WindSystem } from './sailing/windSystem';
import { SailingHud, type RadarBlip } from './ui/sailingHud';
import './ui/styles.css';
import { EnemyManager } from './world/enemies';
import { IslandWorld, type IslandDef } from './world/islands';
import { InfiniteOceanMesh } from './world/oceanMesh';
import { OceanWaveSampler } from './world/oceanSampler';
import { SeagullFlock } from './world/seagulls';
import { SeaEncounters } from './world/seaEncounters';
import { StylizedSkyDome } from './world/skyDome';
import { TempestConstructBoss } from './world/tempestBoss';
import { createToonMaterial } from './world/toonMaterial';

function bootstrap(): void {
  const app = document.getElementById('app');
  if (!app) throw new Error('Missing #app container');

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.className = 'webgl-canvas';
  app.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = PALETTE.skyHorizon;

  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.2, 1300);
  const sailingCam = new SailingCameraRig(camera);

  const gameState = new GameState();
  const input = new InputManager(renderer.domElement);
  const audio = new ProceduralSeaAudio();
  const progression = new ProgressionManager();

  const unlockAudio = () => audio.unlock();
  window.addEventListener('keydown', unlockAudio, { once: true });
  window.addEventListener('pointerdown', unlockAudio, { once: true });

  // World: Dynamic Day/Sunset/Starlight Sky, Infinite Gerstner Ocean, 7 Islands + 3 Watchtowers, Seagulls
  const sky = new StylizedSkyDome();
  scene.add(sky.mesh);

  const oceanSampler = new OceanWaveSampler();
  const oceanMesh = new InfiniteOceanMesh(oceanSampler);
  scene.add(oceanMesh.mesh);

  const toonMat = createToonMaterial();
  const islandWorld = new IslandWorld(toonMat);
  scene.add(islandWorld.group);

  const seagulls = new SeagullFlock(10);
  scene.add(seagulls.group);

  // Sailing systems
  const wind = new WindSystem();
  const windStreaks = new WindStreakField(22);
  scene.add(windStreaks.group);

  const wake = new BoatWakeSystem(80);
  scene.add(wake.group);

  const boatRig = buildProceduralBoatRig(toonMat);
  scene.add(boatRig.root);

  // Enemies, Sea Encounters & Multi-Phase Tempest Construct Boss
  const enemyManager = new EnemyManager(islandWorld, toonMat, audio);
  scene.add(enemyManager.group);

  const seaEncounters = new SeaEncounters(toonMat, audio);
  scene.add(seaEncounters.group);

  const tempestBoss = new TempestConstructBoss(islandWorld.citadelIsland, toonMat, audio);
  scene.add(tempestBoss.group);

  let victoryShown = false;
  let hitStopTimer = 0;
  let slowMoTimer = 0;
  let slowMoScale = 1;

  const syncUpgradesToActors = () => {
    player.maxHearts = progression.maxHearts;
    player.hearts = Math.min(player.hearts, player.maxHearts);
    player.swordDamageMultiplier = progression.swordDamageMultiplier;
    boat.speedMultiplier = progression.sailSpeedMultiplier;
    seaEncounters.cannonDamage = progression.cannonDamage;
  };

  const applySavedWorldState = () => {
    for (const id of progression.data.litBeaconIds) {
      const isl = islandWorld.islands.find((i) => i.id === id);
      if (isl) islandWorld.igniteShrine(isl.shrine);
    }
    for (const id of progression.data.openedChestIds) {
      const ch = islandWorld.chests.find((c) => c.id === id);
      if (ch) islandWorld.openChest(ch);
    }
    for (const id of progression.data.salvagedIds) {
      const st = seaEncounters.treasureSites.find((s) => s.id === id);
      if (st) seaEncounters.salvageSite(st);
    }
    if (progression.data.serpentDefeated) seaEncounters.setSerpentDefeated();
    if (progression.data.tempestDefeated) tempestBoss.setDefeated();
    syncUpgradesToActors();
    player.healFull();
  };

  const buildSeaChartCtx = () => {
    const p = gameState.mode === 'OnFoot' ? player.position : boat.position;
    return {
      islands: islandWorld.islands,
      playerX: p.x,
      playerZ: p.z,
      watchtowers: islandWorld.watchtowerPositions.map((w) => ({ x: w.x, z: w.z })),
      serpentAlive: seaEncounters.serpentAlive,
      serpentX: seaEncounters.serpentHeadPos.x,
      serpentZ: seaEncounters.serpentHeadPos.z,
      tempestAlive: tempestBoss.alive,
    };
  };

  const hud = new SailingHud(
    app,
    audio,
    progression.hasExistingSave(),
    (continueSave) => {
      if (continueSave && progression.load()) {
        applySavedWorldState();
        hud.showToast('VOYAGE RESTORED — SET SAIL!', 1.8);
      } else {
        progression.reset();
        syncUpgradesToActors();
        hud.showToast('THE GREAT SEA AWAITS — SAIL FOR OUTSET HAVEN!', 2.0);
      }
    },
    (targetIsland: IslandDef) => {
      if (gameState.mode === 'OnFoot') {
        player.despawnToBoat();
        boat.setAnchored(false);
        gameState.setMode('Sailing');
      }
      const faceYaw = Math.atan2(
        targetIsland.center.x - targetIsland.dockPosition.x,
        targetIsland.center.z - targetIsland.dockPosition.z,
      );
      boat.warpTo(targetIsland.dockPosition, faceYaw);
      audio.playWarpMelody();
      hud.showToast(`WARPED TO ${targetIsland.name.toUpperCase()}!`, 1.8);
    },
    (item) => {
      let ok = false;
      if (item === 'heart') { ok = progression.buyHeartContainer(); if (ok) { syncUpgradesToActors(); player.healFull(); } }
      if (item === 'blade') { ok = progression.buyGaleBlade(); syncUpgradesToActors(); }
      if (item === 'sail') { ok = progression.buySwiftSail(); syncUpgradesToActors(); }
      if (item === 'cannon') { ok = progression.buyHeavyCannon(); syncUpgradesToActors(); }
      if (ok) {
        audio.playTreasureFanfare();
        hud.showToast('UPGRADE EQUIPPED!', 1.4);
      }
    },
  );

  const boat = new BoatController(boatRig, oceanSampler, wind, wake, audio, {
    onWaveHop: () => hud.showToast('WAVE HOP!', 0.8),
    onWaterLanding: (impact) => sailingCam.addShake(0.24 + impact * 0.44),
    onSurgeActivated: () => {
      sailingCam.addShake(0.36);
      hud.showToast('CROSSWIND SURGE!', 1.3);
    },
    onCrosswindEntered: () => hud.showToast('CROSSWIND SWEET SPOT ★', 1.0),
  });

  const heroRig = buildHeroRig(toonMat);
  scene.add(heroRig.root);
  scene.add(heroRig.grappleLine);

  const checkVictory = () => {
    const litCount = islandWorld.islands.filter((i) => i.shrine.ignited).length;
    if (!victoryShown && litCount >= islandWorld.islands.length && !seaEncounters.serpentAlive && !tempestBoss.alive) {
      victoryShown = true;
      audio.playWarpMelody();
      hud.showToast('★ LEGEND OF THE GREAT SEA — ALL 7 BEACONS & BOTH BOSSES CONQUERED! ★', 5.0);
    }
  };

  const onEnemyHitFeedback = (killed: boolean, enemyKind: 'charger' | 'turret', heavy: boolean) => {
    hitStopTimer = Math.max(hitStopTimer, heavy ? 0.08 : 0.045);
    player.addCameraShake(heavy ? 0.42 : 0.22);
    if (killed) {
      const reward = enemyKind === 'turret' ? 60 : 50;
      progression.data.gold += reward;
      progression.save();
      hud.showToast(`${enemyKind === 'turret' ? 'RUNE TURRET' : 'SHELL CHARGER'} DEFEATED! +${reward}G`, 1.3);
    }
  };

  const onTempestDamaged = (killed: boolean) => {
    hitStopTimer = Math.max(hitStopTimer, 0.085);
    player.addCameraShake(killed ? 0.85 : 0.45);
    if (killed) {
      progression.data.tempestDefeated = true;
      progression.data.gold += 1000;
      progression.save();
      hud.showToast('★ TEMPEST CONSTRUCT SHATTERED! +1000G! ★', 3.4);
      checkVictory();
    }
  };

  const player = new PlayerController(heroRig, audio, {
    onSwordStrike: (strike) => {
      enemyManager.handleSwordStrike(strike, onEnemyHitFeedback);
      tempestBoss.handleSwordStrike(strike, onTempestDamaged);
    },
    onCameraShake: (amt) => player.addCameraShake(amt),
    onHitStop: (sec) => { hitStopTimer = Math.max(hitStopTimer, sec); },
    onSlowMo: (sec, scale) => { slowMoTimer = Math.max(slowMoTimer, sec); slowMoScale = scale; },
    onToast: (msg, dur) => hud.showToast(msg, dur),
    onPlayerDefeated: () => {
      player.healFull();
      player.despawnToBoat();
      boat.setAnchored(false);
      gameState.setMode('Sailing');
      hud.showToast('RESCUED BACK TO BOAT — HEARTS RESTORED!', 2.0);
    },
  });

  document.getElementById('map-toggle')?.addEventListener('click', () => {
    if (!hud.isTitleVisible) hud.toggleMap(buildSeaChartCtx());
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  let elapsed = 0;
  let lastFrameMs = performance.now();
  let accumulator = 0;
  const FIXED_DT = 1 / 120;
  const camDir = new THREE.Vector3();

  const tick = (nowMs: number) => {
    requestAnimationFrame(tick);

    const rawDt = Math.min(0.05, Math.max(0.0001, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;

    const inputState = input.sample();

    // Live animated background while Title Screen is up
    if (hud.isTitleVisible) {
      elapsed += rawDt;
      oceanSampler.time = elapsed;
      const day = sky.update(elapsed, rawDt, camera.position);
      oceanMesh.update(elapsed, boat.position, day.sunDir, day.sunColor, day.fogColor);
      toonMat.uniforms.uSunDir.value.copy(day.sunDir);
      toonMat.uniforms.uSunColor.value.copy(day.sunColor);
      toonMat.uniforms.uFogColor.value.copy(day.fogColor);
      wind.update(elapsed, rawDt, 0);
      islandWorld.update(elapsed, rawDt, wind.speed);
      seagulls.update(boat.position, elapsed, rawDt);
      boat.setAnchored(false);
      boat.stepPhysics({ ...inputState, steer: 0, throttle: 0, surgePressed: false, hopPressed: false }, rawDt);
      boat.position.set(0, oceanSampler.sample(0, 0).height + 0.2, 0);
      boat.updateVisuals(inputState, elapsed, rawDt);
      camera.position.set(Math.sin(elapsed * 0.22) * 14, 5.2, -13 + Math.cos(elapsed * 0.22) * 4);
      camera.lookAt(2, 2.2, 20);
      renderer.render(scene, camera);
      return;
    }

    if (inputState.mapTogglePressed) {
      hud.toggleMap(buildSeaChartCtx());
    }
    if (hud.isMapOpen || hud.isShopOpen) {
      renderer.render(scene, camera);
      return;
    }

    if (hitStopTimer > 0) {
      hitStopTimer = Math.max(0, hitStopTimer - rawDt);
      renderer.render(scene, camera);
      return;
    }

    let timeScale = 1.0;
    if (slowMoTimer > 0) {
      slowMoTimer = Math.max(0, slowMoTimer - rawDt);
      timeScale = slowMoScale;
    }

    const dt = rawDt * timeScale;
    elapsed += dt;
    oceanSampler.time = elapsed;

    wind.update(elapsed, dt, inputState.windShift);
    islandWorld.update(elapsed, dt, wind.speed);

    let actionPrompt = '';

    if (gameState.mode === 'Sailing') {
      boat.handleDiscreteActions(inputState);

      if (inputState.attackPressed) {
        if (seaEncounters.fireBoatCannon(boat.position, boat.forward, boat.velocity)) {
          sailingCam.addShake(0.2);
        }
      }

      if (inputState.sonarPressed) {
        const revealed = seaEncounters.triggerSonarPing(boat.position);
        hud.showToast(revealed > 0 ? `SONAR PING! ${revealed} SUNKEN TREASURE DETECTED!` : 'SONAR PING SENT', 1.4);
      }

      const salvageSite = seaEncounters.findSalvageCandidate(boat.position);
      const disembark = islandWorld.findDisembarkCandidate(boat.position);
      const nearbyTower = islandWorld.findNearbyWatchtower(boat.position);

      if (salvageSite) {
        actionPrompt = `[F] SALVAGE SUNKEN TREASURE (+${salvageSite.rewardGold}G)`;
        if (inputState.interactPressed) {
          seaEncounters.salvageSite(salvageSite);
          progression.data.gold += salvageSite.rewardGold;
          if (!progression.data.salvagedIds.includes(salvageSite.id)) progression.data.salvagedIds.push(salvageSite.id);
          progression.save();
          boat.surgeCharge = 1.0;
          player.healFull();
          hud.showToast(`SALVAGED SUNKEN CHEST! +${salvageSite.rewardGold}G`, 1.7);
        }
      } else if (disembark) {
        actionPrompt = `[F] DISEMBARK AT ${disembark.island.name.toUpperCase()}`;
        if (inputState.interactPressed) {
          boat.setAnchored(true);
          const faceYaw = Math.atan2(
            disembark.island.center.x - disembark.landingPos.x,
            disembark.island.center.z - disembark.landingPos.z,
          );
          player.spawnOnFoot(disembark.landingPos, faceYaw);
          gameState.setMode('OnFoot');
          hud.showToast(`LANDED ON ${disembark.island.name.toUpperCase()}`, 1.4);
        }
      } else if (nearbyTower) {
        actionPrompt = '[F] BOARD PIRATE WATCHTOWER · [LMB] FIRE CANNON';
        if (inputState.interactPressed) {
          boat.setAnchored(true);
          player.spawnOnFoot(new THREE.Vector3(nearbyTower.x + 3.5, 11.2, nearbyTower.z - 3.5), 0);
          gameState.setMode('OnFoot');
          hud.showToast('BOARDED PIRATE WATCHTOWER!', 1.4);
        }
      }
    } else {
      const allTargets = tempestBoss.alive ? [...enemyManager.targets, tempestBoss] : enemyManager.targets;
      player.update(inputState, islandWorld, oceanSampler, wind, allTargets, dt, elapsed);

      const shop = islandWorld.findNearbyShop(player.position);
      const shrine = islandWorld.findNearbyUnlitShrine(player.position);
      const chest = islandWorld.findNearbyClosedChest(player.position);
      const distToBoat = player.position.distanceTo(boat.position);

      if (player.isCounterReady) {
        actionPrompt = '⚡ PARRY COUNTER WINDOW — PRESS ATTACK [LMB / J]!';
      } else if (shop) {
        actionPrompt = `[F] OPEN ${shop.islandName.toUpperCase()} UPGRADE SHOP`;
        if (inputState.interactPressed) {
          hud.openShop(progression);
        }
      } else if (shrine) {
        actionPrompt = `[F] IGNITE ${shrine.islandName.toUpperCase()} WIND BEACON`;
        if (inputState.interactPressed) {
          islandWorld.igniteShrine(shrine);
          progression.data.gold += 150;
          if (!progression.data.litBeaconIds.includes(shrine.islandId)) progression.data.litBeaconIds.push(shrine.islandId);
          progression.save();
          player.healFull();
          audio.playWarpMelody();
          hud.showToast(`${shrine.islandName.toUpperCase()} BEACON LIT! FAST-TRAVEL UNLOCKED [M]`, 2.4);
          checkVictory();
        }
      } else if (chest) {
        actionPrompt = '[F] OPEN TREASURE CHEST';
        if (inputState.interactPressed) {
          islandWorld.openChest(chest);
          progression.data.gold += chest.rewardGold;
          if (!progression.data.openedChestIds.includes(chest.id)) progression.data.openedChestIds.push(chest.id);
          progression.save();
          player.healFull();
          audio.playTreasureFanfare();
          hud.showToast(`FOUND ${chest.rewardLabel.toUpperCase()}!`, 1.8);
        }
      } else if (distToBoat < 14) {
        actionPrompt = '[F] BOARD BOAT & SET SAIL';
        if (inputState.interactPressed) {
          player.despawnToBoat();
          boat.setAnchored(false);
          gameState.setMode('Sailing');
          hud.showToast('BACK AT THE HELM!', 1.1);
        }
      } else if (player.highlightedGrapple) {
        actionPrompt = '[G] GRAPPLE TO GOLDEN RING';
      }
    }

    accumulator += dt;
    while (accumulator >= FIXED_DT) {
      boat.stepPhysics(inputState, FIXED_DT);
      islandWorld.resolveBoatCollision(boat.position, boat.velocity);
      accumulator -= FIXED_DT;
    }
    boat.updateVisuals(inputState, elapsed, dt);

    enemyManager.update(player, islandWorld, camera, dt, elapsed, onEnemyHitFeedback);
    const tempestEngaged = tempestBoss.update(
      player,
      dt,
      elapsed,
      onTempestDamaged,
      () => hud.showToast('TEMPEST CONSTRUCT PHASE II — JUMP OVER WIND SHOCKWAVES!', 2.5),
    );

    seaEncounters.update(boat.position, oceanSampler, dt, elapsed, {
      onCannonHitEnemy: (pos) => enemyManager.hitEnemyByProjectile(pos, 2.4, progression.cannonDamage + 1, onEnemyHitFeedback),
      onSerpentHit: (killed) => {
        sailingCam.addShake(killed ? 0.8 : 0.35);
        if (killed) {
          progression.data.serpentDefeated = true;
          progression.data.gold += 500;
          progression.save();
          syncUpgradesToActors();
          hud.showToast('LEVIATHAN SLAIN! GALE SAIL UNLOCKED (+25% SPEED, +500G)!', 3.2);
          checkVictory();
        } else {
          hud.showToast(`DIRECT HIT ON LEVIATHAN! (${seaEncounters.serpentHp}/${seaEncounters.serpentMaxHp} HP)`, 1.0);
        }
      },
      onCannonSplash: (pos) => wake.emitSplashBurst(pos, 0.9),
    });

    const activePos = gameState.mode === 'OnFoot' ? player.position : boat.position;
    if (gameState.mode === 'Sailing') {
      sailingCam.update(boat, inputState, oceanSampler, elapsed, dt);
    } else {
      player.updateCamera(camera, elapsed, dt);
    }

    const day = sky.update(elapsed, dt, camera.position);
    oceanMesh.update(elapsed, activePos, day.sunDir, day.sunColor, day.fogColor);
    toonMat.uniforms.uSunDir.value.copy(day.sunDir);
    toonMat.uniforms.uSunColor.value.copy(day.sunColor);
    toonMat.uniforms.uFogColor.value.copy(day.fogColor);
    boatRig.sailMaterial.uniforms.uSunDir.value.copy(day.sunDir);
    boatRig.sailMaterial.uniforms.uSunColor.value.copy(day.sunColor);
    boatRig.sailMaterial.uniforms.uFogColor.value.copy(day.fogColor);

    windStreaks.update(wind, activePos, dt, boat.isSurging && gameState.mode === 'Sailing');
    seagulls.update(activePos, elapsed, dt);

    // Radar blips across the Great Sea
    const radarBlips: RadarBlip[] = [];
    for (const isl of islandWorld.islands) {
      radarBlips.push({
        dx: isl.center.x - activePos.x,
        dz: isl.center.z - activePos.z,
        color: isl.style === 'citadel' ? '#FF4B4B' : isl.warpUnlocked ? '#3CF2E6' : '#47BD61',
        size: isl.style === 'citadel' ? 8.5 : 7.5,
      });
    }
    for (const wt of islandWorld.watchtowerPositions) {
      radarBlips.push({ dx: wt.x - activePos.x, dz: wt.z - activePos.z, color: '#E53D3D', size: 4.5 });
    }
    if (seaEncounters.serpentAlive) {
      radarBlips.push({ dx: seaEncounters.serpentHeadPos.x - activePos.x, dz: seaEncounters.serpentHeadPos.z - activePos.z, color: '#FF8B2E', size: 7.0 });
    }
    for (const site of seaEncounters.treasureSites) {
      if (site.revealed && !site.salvaged) {
        radarBlips.push({ dx: site.position.x - activePos.x, dz: site.position.z - activePos.z, color: '#FFD147', size: 4.2 });
      }
    }

    camera.getWorldDirection(camDir);
    const camYawRad = Math.atan2(camDir.x, camDir.z);
    const camYawDeg = (camYawRad * 180) / Math.PI;
    const windYawDeg = (Math.atan2(wind.direction.x, wind.direction.z) * 180) / Math.PI;
    const facingYawDeg = ((gameState.mode === 'OnFoot' ? player.yawRad : boat.yawRad) * 180) / Math.PI;

    const deltaDeg = (from: number, to: number) => {
      let d = ((to - from + 540) % 360) - 180;
      if (d < -180) d += 360;
      return d;
    };

    const distToSerpent = activePos.distanceTo(seaEncounters.serpentHeadPos);
    const showTempestBar = tempestEngaged && tempestBoss.alive;
    const showSerpentBar = !showTempestBar && distToSerpent < 155 && seaEncounters.serpentAlive;

    hud.update(
      {
        mode: gameState.mode === 'OnFoot' ? 'OnFoot' : 'Sailing',
        windRelDeg: -deltaDeg(camYawDeg, windYawDeg),
        boatRelDeg: -deltaDeg(camYawDeg, facingYawDeg),
        camYawRad,
        pointOfSail: boat.lastWindEval.pointOfSail,
        isSweetSpot: boat.lastWindEval.isCrosswindSweetSpot,
        surgeCharge: boat.surgeCharge,
        canActivateSurge: boat.canActivateSurge,
        isSurging: boat.isSurging,
        metersPerSec: gameState.mode === 'OnFoot' ? Math.hypot(player.velocity.x, player.velocity.z) : boat.horizontalSpeed,
        canWaveHop: boat.canWaveHop,
        hearts: player.hearts,
        maxHearts: player.maxHearts,
        stamina: player.stamina,
        gold: progression.data.gold,
        beaconsLit: islandWorld.islands.filter((i) => i.shrine.ignited).length,
        totalBeacons: islandWorld.islands.length,
        serpentAlive: seaEncounters.serpentAlive,
        tempestAlive: tempestBoss.alive,
        bossName: showTempestBar
          ? `TEMPEST CONSTRUCT · ${tempestBoss.isPhase2 ? 'PHASE II' : 'PHASE I'}`
          : 'LEVIATHAN OF THE WAKE',
        bossHpRatio: showTempestBar ? tempestBoss.hpRatio : seaEncounters.serpentHp / seaEncounters.serpentMaxHp,
        showBossBar: showTempestBar || showSerpentBar,
        dayLabel: day.label,
        actionPrompt,
        isCounterReady: player.isCounterReady,
        isGliding: player.isGliding,
        radarBlips,
      },
      rawDt,
    );

    renderer.render(scene, camera);
  };

  requestAnimationFrame(tick);
}

bootstrap();
