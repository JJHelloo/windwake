import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ProceduralSeaAudio } from './core/audio';
import { InputManager } from './core/input';
import { PALETTE } from './core/palette';
import { ProgressionManager } from './core/progression';
import { GameState } from './core/state';
import { STORY_SCRIPTS } from './core/story';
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
import { AssetLibrary } from './world/assetLibrary';
import { EnemyManager, type EnemyHitInfo } from './world/enemies';
import { WorldFoliageAndProps } from './world/foliageAndProps';
import { IslandWorld, type IslandDef } from './world/islands';
import { LootDropManager } from './world/lootDrops';
import { InfiniteOceanMesh } from './world/oceanMesh';
import { OceanWaveSampler } from './world/oceanSampler';
import { SeagullFlock } from './world/seagulls';
import { SeaEncounters } from './world/seaEncounters';
import { StylizedSkyDome } from './world/skyDome';
import type { DungeonCallbacks } from './world/sunkenDungeon';
import { TempestConstructBoss } from './world/tempestBoss';
import { createToonMaterial } from './world/toonMaterial';

async function bootstrap(): Promise<void> {
  const app = document.getElementById('app');
  if (!app) throw new Error('Missing #app container');

  // Show sleek loading badge while CC0 KayKit .glb models preload (~0.5s locally)
  const loaderBanner = document.createElement('div');
  loaderBanner.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#0E4D92;color:#FFD147;font-family:Segoe UI,sans-serif;font-weight:900;letter-spacing:3px;font-size:18px;z-index:99;';
  loaderBanner.textContent = 'LOADING WINDWAKE 3D ASSETS...';
  app.appendChild(loaderBanner);

  const assets = new AssetLibrary();
  await assets.preloadAll();
  loaderBanner.remove();

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.className = 'webgl-canvas';
  app.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = PALETTE.skyHorizon;
  // Subtle sunlit marine horizon mist so distant islands emerge cinematically across the Great Sea
  const sceneFog = new THREE.FogExp2(PALETTE.fogTint.getHex(), 0.00115);
  scene.fog = sceneFog;

  // Crisp Wind-Waker directional key sun WITH real-time ground shadows + cobalt hemisphere bounce!
  const sunLight = new THREE.DirectionalLight('#FFF7E0', 2.05);
  sunLight.position.set(-60, 85, -60);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 320;
  const sBounds = 92;
  sunLight.shadow.camera.left = -sBounds;
  sunLight.shadow.camera.right = sBounds;
  sunLight.shadow.camera.top = sBounds;
  sunLight.shadow.camera.bottom = -sBounds;
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.04;
  const hemiLight = new THREE.HemisphereLight('#C6F2FF', '#2E538C', 1.02);
  scene.add(sunLight, sunLight.target, hemiLight);

  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.2, 1600);
  const sailingCam = new SailingCameraRig(camera);

  // Modern PC/Console Post-Processing Pipeline: RenderPass + Subtle Golden UnrealBloom + ACES OutputPass!
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.26, // Gentle golden sunlit bloom (glows windows, Wind Beacons, Rupees, sword runes — never washed out!)
    0.65,
    0.86,
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  const gameState = new GameState();
  const input = new InputManager(renderer.domElement);
  const audio = new ProceduralSeaAudio();
  const progression = new ProgressionManager();

  const unlockAudio = () => audio.unlock();
  window.addEventListener('keydown', unlockAudio, { once: true });
  window.addEventListener('pointerdown', unlockAudio, { once: true });

  // World: Sky with fluffy clouds, 3 handcrafted islands, ocean with animated shoreline surf rings, seagulls
  const sky = new StylizedSkyDome();
  scene.add(sky.mesh);

  const toonMat = createToonMaterial();
  const islandWorld = new IslandWorld(toonMat, assets, audio);
  scene.add(islandWorld.group);

  // Lush wind-swaying grass fields, wildflowers, harbor lanterns, coastal boulders, and smashable clay pots/bushes!
  const foliage = new WorldFoliageAndProps(audio);
  foliage.buildForIslands(islandWorld.islands, toonMat);
  scene.add(foliage.group);

  const oceanSampler = new OceanWaveSampler();
  const oceanMesh = new InfiniteOceanMesh(oceanSampler, islandWorld.getIslandCoastUniforms());
  scene.add(oceanMesh.mesh);

  const seagulls = new SeagullFlock(9);
  scene.add(seagulls.group);

  // Sailing: Wind, Streaks, Wake, Sculpted Boreas Boat
  const wind = new WindSystem();
  const windStreaks = new WindStreakField(18);
  scene.add(windStreaks.group);

  const wake = new BoatWakeSystem(80);
  scene.add(wake.group);

  const boatRig = buildProceduralBoatRig(toonMat, assets);
  boatRig.root.traverse((o) => { if (o instanceof THREE.Mesh) { o.castShadow = true; o.receiveShadow = true; } });
  scene.add(boatRig.root);

  // Encounters: Animated Skeleton Warriors, Skeleton Mages, Finned Sea-Serpent, Giant Knight Boss
  const enemyManager = new EnemyManager(islandWorld, toonMat, audio, assets);
  scene.add(enemyManager.group);

  const seaEncounters = new SeaEncounters(toonMat, audio);
  scene.add(seaEncounters.group);

  const tempestBoss = new TempestConstructBoss(islandWorld.bossIsland, toonMat, audio, assets);
  scene.add(tempestBoss.group);

  const lootDrops = new LootDropManager(audio);
  scene.add(lootDrops.group);

  // Story & side-quest progression flags
  let spokeToElder = false;
  let boardedBoreasOnce = false;
  let firstBeaconTalkShown = false;
  let pipQuestRewarded = false;
  let brineQuestRewarded = false;
  let smallKeys = 0;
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
        spokeToElder = true;
        boardedBoreasOnce = true;
      } else {
        progression.reset();
        syncUpgradesToActors();
      }

      // Wind-Waker Opening: Start right on Outset Cove Pier with Boreas bobbing beside you and Elder Maren ahead!
      boat.warpTo(islandWorld.outsetBoatStartPos, Math.PI);
      boat.setAnchored(true);
      player.spawnOnFoot(islandWorld.outsetPierSpawn, 0);
      gameState.setMode('OnFoot');
      player.updateCamera(camera, islandWorld, oceanSampler, elapsed, 1.0);

      if (!continueSave) {
        audio.playCrosswindChime();
        hud.startDialogue(STORY_SCRIPTS.opening);
      } else {
        hud.showToast('VOYAGE RESTORED — WELCOME BACK TO OUTSET COVE!', 1.8);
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
  boat.warpTo(islandWorld.outsetBoatStartPos, Math.PI * 0.85);
  boat.setAnchored(true);

  const heroRig = buildHeroRig(toonMat, assets);
  scene.add(heroRig.root);
  scene.add(heroRig.grappleLine);

  const checkVictory = () => {
    const litCount = islandWorld.islands.filter((i) => i.shrine.ignited).length;
    if (!victoryShown && litCount >= islandWorld.islands.length && !seaEncounters.serpentAlive && !tempestBoss.alive) {
      victoryShown = true;
      audio.playWarpMelody();
      hud.startDialogue(STORY_SCRIPTS.victoryEpilogue);
    }
  };

  const onEnemyHitFeedback = (info: EnemyHitInfo) => {
    hitStopTimer = Math.max(hitStopTimer, info.heavy ? 0.08 : 0.045);
    player.addCameraShake(info.heavy ? 0.42 : 0.22);
    const dmgLabel = info.heavy ? `-${Math.round(info.damage * 10) / 10} CRIT!` : `-${Math.round(info.damage * 10) / 10}`;
    hud.spawnWorldPopup(info.position.clone().add(new THREE.Vector3(0, 2.2, 0)), dmgLabel, info.heavy ? 'crit' : 'dmg');
    if (info.killed) {
      lootDrops.spawnEnemyLoot(info.position, info.enemyKind === 'turret', player.hearts < player.maxHearts);
      hud.showToast(`${info.enemyKind === 'turret' ? 'SKELETON MAGE' : 'SKELETON WARRIOR'} VANQUISHED!`, 1.25);
    }
  };

  const onTempestDamaged = (killed: boolean) => {
    hitStopTimer = Math.max(hitStopTimer, 0.085);
    player.addCameraShake(killed ? 0.85 : 0.45);
    hud.spawnWorldPopup(tempestBoss.position.clone().add(new THREE.Vector3(0, 2.5, 0)), killed ? 'SHATTERED!' : 'STRIKE!', 'crit');
    if (killed) {
      lootDrops.spawnChestShower(tempestBoss.position.clone());
      progression.data.tempestDefeated = true;
      progression.data.gold += 1000;
      progression.save();
      hud.showToast('★ TEMPEST CONSTRUCT SHATTERED! +1000G! ★', 3.2);
      checkVictory();
    }
  };

  const dungeonCallbacks: DungeonCallbacks = {
    onToast: (msg, dur) => hud.showToast(msg, dur),
    onWorldPopup: (pos, text, variant) => hud.spawnWorldPopup(pos, text, variant),
    onGrantKey: () => { smallKeys++; },
    onConsumeKey: () => {
      if (smallKeys <= 0) return false;
      smallKeys--;
      return true;
    },
    onVaultRelicClaimed: (worldPos) => {
      progression.data.upgrades.extraHearts = Math.min(4, progression.data.upgrades.extraHearts + 1);
      progression.data.gold += 250;
      progression.save();
      syncUpgradesToActors();
      player.healFull();
      lootDrops.spawnChestShower(worldPos);
      hud.spawnWorldPopup(worldPos.clone().add(new THREE.Vector3(0, 2.2, 0)), '+1 MAX ♥', 'heart');
      hud.showToast('★ SANCTUM HEART CONTAINER CLAIMED! (+1 MAX ♥, +250G) ★', 2.8);
    },
    onSpawnSanctumGuardians: (positions) => enemyManager.spawnSanctumGuardians(positions),
    getSanctumGuardiansAlive: () => enemyManager.getSanctumGuardiansAlive(),
  };

  const player = new PlayerController(heroRig, audio, {
    onSwordStrike: (strike) => {
      enemyManager.handleSwordStrike(strike, onEnemyHitFeedback);
      tempestBoss.handleSwordStrike(strike, onTempestDamaged);
      foliage.handleSwordStrike(strike, (pos) => {
        lootDrops.spawnPotDrop(pos, player.hearts < player.maxHearts);
      });
      islandWorld.sunkenDungeon.handleSwordStrike(strike, dungeonCallbacks);
    },
    onCameraShake: (amt) => player.addCameraShake(amt),
    onHitStop: (sec) => { hitStopTimer = Math.max(hitStopTimer, sec); },
    onSlowMo: (sec, scale) => { slowMoTimer = Math.max(slowMoTimer, sec); slowMoScale = scale; },
    onToast: (msg, dur) => hud.showToast(msg, dur),
    onParrySuccess: (pos) => hud.spawnWorldPopup(pos, 'PARRY!', 'parry'),
    onPlayerDefeated: () => {
      player.healFull();
      player.despawnToBoat();
      boat.setAnchored(false);
      sailingCam.blendFromCurrentCamera();
      gameState.setMode('Sailing');
      hud.showToast('BOREAS RESCUED YOU — HEARTS RESTORED!', 2.0);
    },
  });

  // Expose lightweight read-only diagnostic state for live playtest verification
  (window as unknown as Record<string, unknown>).__WINDWAKE_STATE__ = () => ({
    mode: gameState.mode,
    playerPos: { x: +player.position.x.toFixed(2), y: +player.position.y.toFixed(2), z: +player.position.z.toFixed(2) },
    boatPos: { x: +boat.position.x.toFixed(2), y: +boat.position.y.toFixed(2), z: +boat.position.z.toFixed(2) },
    lockedTarget: player.lockedTarget?.id ?? null,
    obstacles: islandWorld.colliders.obstacles.length,
    lootDrops: lootDrops.activeCount,
    gold: progression.data.gold,
    hearts: player.hearts,
    defeatedEnemies: enemyManager.defeatedCount,
    hasSword: assets.has('sword'),
    hasShield: assets.has('shield'),
  });

  document.getElementById('map-toggle')?.addEventListener('click', () => {
    if (!hud.isTitleVisible) hud.toggleMap(buildSeaChartCtx());
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
    bloomPass.resolution.set(window.innerWidth, window.innerHeight);
  });

  let elapsed = 0;
  let lastFrameMs = performance.now();
  let accumulator = 0;
  const FIXED_DT = 1 / 120;
  const camDir = new THREE.Vector3();

  const getActiveQuestText = (litCount: number): string => {
    if (!spokeToElder) return 'Talk to Elder Maren on Outset Pier';
    if (!islandWorld.sunkenDungeon.door2Unlocked) return 'Conquer the Sunken Sanctum Dungeon (NW Island)';
    if (litCount < islandWorld.islands.length) return `Ignite the Wind Beacons (${litCount}/${islandWorld.islands.length})`;
    if (seaEncounters.serpentAlive) return 'Slay the Sea-Serpent in the North Strait';
    if (tempestBoss.alive) return 'Defeat Tempest Construct atop Dragonroost Spire';
    return 'Hero of the Winds — Free Voyage';
  };

  const tick = (nowMs: number) => {
    requestAnimationFrame(tick);

    const rawDt = Math.min(0.05, Math.max(0.0001, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;
    const inputState = input.sample();

    // Cinematic Title Screen orbiting smoothly over sunlit Outset Cove & Boreas (HUD completely hidden!)
    if (hud.isTitleVisible) {
      elapsed += rawDt;
      oceanSampler.time = elapsed;
      const day = sky.update(elapsed, rawDt, camera.position);
      sceneFog.color.copy(day.fogColor);
      sunLight.target.position.set(0, 6, 76);
      sunLight.position.set(0, 6, 76).addScaledVector(day.sunDir, 115);
      sunLight.color.copy(day.sunColor);
      oceanMesh.update(elapsed, boat.position, day.sunDir, day.sunColor, day.fogColor);
      toonMat.uniforms.uSunDir.value.copy(day.sunDir);
      toonMat.uniforms.uSunColor.value.copy(day.sunColor);
      toonMat.uniforms.uFogColor.value.copy(day.fogColor);
      wind.update(elapsed, rawDt, 0);
      islandWorld.update(elapsed, rawDt);
      foliage.update(wind, elapsed, rawDt);
      seagulls.update(boat.position, elapsed, rawDt);
      boat.stepPhysics(inputState, rawDt);
      boat.updateVisuals(inputState, elapsed, rawDt);
      camera.position.set(Math.sin(elapsed * 0.20) * 26, 12.5, -2 + Math.cos(elapsed * 0.20) * 8);
      camera.lookAt(4, 7.5, 76);
      composer.render();
      return;
    }

    // Advance Story Dialogue cleanly without leaking movement/attacks (keep actors breathing!)
    if (hud.isDialogueOpen) {
      if (inputState.advanceDialoguePressed) {
        audio.playCrosswindChime();
        hud.advanceDialogue();
      }
      elapsed += rawDt * 0.5;
      oceanSampler.time = elapsed;
      const day = sky.update(elapsed, rawDt * 0.5, camera.position);
      sceneFog.color.copy(day.fogColor);
      oceanMesh.update(elapsed, player.isActive ? player.position : boat.position, day.sunDir, day.sunColor, day.fogColor);
      islandWorld.update(elapsed, rawDt);
      foliage.update(wind, elapsed, rawDt);
      player.rig.actor?.update(rawDt);
      boat.rig.helmActor?.update(rawDt);
      seagulls.update(player.isActive ? player.position : boat.position, elapsed, rawDt);
      composer.render();
      return;
    }

    if (inputState.mapTogglePressed) hud.toggleMap(buildSeaChartCtx());
    if (hud.isAnyModalOpen) {
      composer.render();
      return;
    }

    if (hitStopTimer > 0) {
      hitStopTimer = Math.max(0, hitStopTimer - rawDt);
      composer.render();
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

    wind.update(elapsed, dt, gameState.mode === 'Sailing' ? inputState.windShift : 0);
    islandWorld.update(elapsed, dt);
    foliage.update(wind, elapsed, dt);

    let actionKey = '';
    let actionLabel = '';
    let actionGold = false;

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
        actionKey = 'F';
        actionLabel = `Salvage (+${salvageSite.rewardGold}G)`;
        actionGold = true;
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
        actionKey = 'F';
        actionLabel = `Land · ${disembark.island.name}`;
        if (inputState.interactPressed) {
          boat.setAnchored(true);
          const faceYaw = Math.atan2(
            disembark.island.center.x - disembark.landingPos.x,
            disembark.island.center.z - disembark.landingPos.z,
          );
          player.spawnOnFoot(disembark.landingPos, faceYaw, camera.position);
          gameState.setMode('OnFoot');
          hud.showToast(`LANDED ON ${disembark.island.name.toUpperCase()}`, 1.4);
        }
      } else if (nearbyTower) {
        actionKey = 'F';
        actionLabel = 'Board Watchtower';
        actionGold = true;
        if (inputState.interactPressed) {
          boat.setAnchored(true);
          player.spawnOnFoot(new THREE.Vector3(nearbyTower.x + 3.5, 11.2, nearbyTower.z - 3.5), 0, camera.position);
          gameState.setMode('OnFoot');
          hud.showToast('BOARDED PIRATE WATCHTOWER!', 1.4);
        }
      }
    } else {
      const allTargets = tempestBoss.alive ? [...enemyManager.targets, tempestBoss] : enemyManager.targets;
      player.update(inputState, islandWorld, oceanSampler, wind, allTargets, dt, elapsed);

      const dungeonPrompt = islandWorld.sunkenDungeon.update(
        player.position,
        player.isActive,
        smallKeys,
        dt,
        elapsed,
        dungeonCallbacks,
      );
      const npc = islandWorld.findNearbyNpc(player.position);
      const shop = islandWorld.findNearbyShop(player.position);
      const shrine = islandWorld.findNearbyUnlitShrine(player.position);
      const chest = islandWorld.findNearbyClosedChest(player.position);
      const distToBoat = player.position.distanceTo(boat.position);

      if (player.isCounterReady) {
        actionKey = 'J';
        actionLabel = 'Counter-Slash!';
        actionGold = true;
      } else if (dungeonPrompt) {
        actionKey = dungeonPrompt.key;
        actionLabel = dungeonPrompt.label;
        actionGold = !!dungeonPrompt.gold;
        if (inputState.interactPressed) dungeonPrompt.execute();
      } else if (npc) {
        actionKey = 'F';
        actionLabel = `Talk · ${npc.name}`;
        if (inputState.interactPressed) {
          if (npc.id === 'elder-maren') {
            if (!spokeToElder) {
              spokeToElder = true;
              progression.data.gold += 50;
              progression.save();
              audio.playTreasureFanfare();
              hud.startDialogue(STORY_SCRIPTS.elderMarenFirst);
            } else {
              audio.playCrosswindChime();
              hud.startDialogue(STORY_SCRIPTS.elderMarenRepeat);
            }
          } else if (npc.id === 'pip-lookout') {
            const spyglassFound = progression.data.openedChestIds.includes('outset-cove-chest');
            if (spyglassFound && !pipQuestRewarded) {
              pipQuestRewarded = true;
              progression.data.gold += 150;
              progression.save();
              audio.playTreasureFanfare();
              hud.startDialogue(STORY_SCRIPTS.pipQuestDone);
            } else {
              audio.playCrosswindChime();
              hud.startDialogue(STORY_SCRIPTS.pipQuestStart);
            }
          } else if (npc.id === 'captain-brine') {
            const towerRaided = progression.data.openedChestIds.includes('watchtower-chest-0');
            if (towerRaided && !brineQuestRewarded) {
              brineQuestRewarded = true;
              progression.data.gold += 200;
              progression.save();
              audio.playTreasureFanfare();
              hud.startDialogue(STORY_SCRIPTS.brineQuestDone);
            } else {
              audio.playCrosswindChime();
              hud.startDialogue(STORY_SCRIPTS.brineQuestStart);
            }
          } else if (npc.id === 'scholar-tessa') {
            audio.playCrosswindChime();
            hud.startDialogue(STORY_SCRIPTS.tessaLore);
          } else if (npc.id === 'fisher-otto') {
            audio.playCrosswindChime();
            hud.startDialogue(STORY_SCRIPTS.ottoTip);
          }
        }
      } else if (shop) {
        actionKey = 'F';
        actionLabel = "Mina's Shop";
        actionGold = true;
        if (inputState.interactPressed) hud.openShop(progression);
      } else if (shrine) {
        actionKey = 'F';
        actionLabel = 'Ignite Beacon';
        actionGold = true;
        if (inputState.interactPressed) {
          islandWorld.igniteShrine(shrine);
          progression.data.gold += 150;
          if (!progression.data.litBeaconIds.includes(shrine.islandId)) progression.data.litBeaconIds.push(shrine.islandId);
          progression.save();
          player.healFull();
          audio.playWarpMelody();
          if (!firstBeaconTalkShown) {
            firstBeaconTalkShown = true;
            hud.startDialogue(STORY_SCRIPTS.firstBeaconLit);
          } else {
            hud.showToast(`${shrine.islandName.toUpperCase()} BEACON LIT! FAST-TRAVEL UNLOCKED [M]`, 2.2);
          }
          checkVictory();
        }
      } else if (chest) {
        actionKey = 'F';
        actionLabel = 'Open Chest';
        actionGold = true;
        if (inputState.interactPressed) {
          islandWorld.openChest(chest);
          progression.data.gold += chest.rewardGold;
          if (!progression.data.openedChestIds.includes(chest.id)) progression.data.openedChestIds.push(chest.id);
          progression.save();
          lootDrops.spawnChestShower(chest.position);
          player.healFull();
          audio.playTreasureFanfare();
          hud.showToast(`FOUND ${chest.rewardLabel.toUpperCase()}!`, 1.8);
        }
      } else if (distToBoat < 14) {
        actionKey = 'F';
        actionLabel = 'Board Boreas';
        if (inputState.interactPressed) {
          player.despawnToBoat();
          boat.setAnchored(false);
          sailingCam.blendFromCurrentCamera();
          gameState.setMode('Sailing');
          if (!boardedBoreasOnce) {
            boardedBoreasOnce = true;
            audio.playCrosswindChime();
            hud.startDialogue(STORY_SCRIPTS.firstBoardBoreas);
          } else {
            hud.showToast('BACK AT THE HELM!', 1.1);
          }
        }
      } else if (player.highlightedGrapple) {
        actionKey = 'G';
        actionLabel = 'Grapple';
        actionGold = true;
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
    lootDrops.update(player.position, player.isActive, islandWorld, dt, elapsed, (pickup) => {
      if (pickup.kind === 'heart') {
        player.healHearts(pickup.value);
        hud.spawnWorldPopup(pickup.worldPos, '+1 ♥', 'heart');
      } else {
        progression.data.gold += pickup.value;
        progression.save();
        hud.spawnWorldPopup(pickup.worldPos, `+${pickup.value}G`, 'rupee');
      }
    });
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
      sailingCam.update(boat, inputState, oceanSampler, islandWorld, elapsed, dt);
    } else {
      player.updateCamera(camera, islandWorld, oceanSampler, elapsed, dt);
    }

    const day = sky.update(elapsed, dt, camera.position);
    sceneFog.color.copy(day.fogColor);
    // Keep directional shadow camera centered tightly on the Hero / Boat so sunlight shadows are razor-sharp!
    sunLight.target.position.set(activePos.x, activePos.y, activePos.z);
    sunLight.position.copy(activePos).addScaledVector(day.sunDir, 115);
    sunLight.color.copy(day.sunColor);
    oceanMesh.update(elapsed, activePos, day.sunDir, day.sunColor, day.fogColor);
    toonMat.uniforms.uSunDir.value.copy(day.sunDir);
    toonMat.uniforms.uSunColor.value.copy(day.sunColor);
    toonMat.uniforms.uFogColor.value.copy(day.fogColor);
    boatRig.sailMaterial.uniforms.uSunDir.value.copy(day.sunDir);
    boatRig.sailMaterial.uniforms.uSunColor.value.copy(day.sunColor);
    boatRig.sailMaterial.uniforms.uFogColor.value.copy(day.fogColor);

    windStreaks.update(wind, activePos, dt, boat.isSurging && gameState.mode === 'Sailing');
    seagulls.update(activePos, elapsed, dt);

    const radarBlips: RadarBlip[] = [];
    for (const isl of islandWorld.islands) {
      radarBlips.push({
        dx: isl.center.x - activePos.x,
        dz: isl.center.z - activePos.z,
        color: isl.warpUnlocked ? '#3CF2E6' : '#47BD61',
        size: 8.5,
      });
    }
    for (const wt of islandWorld.watchtowerPositions) {
      radarBlips.push({ dx: wt.x - activePos.x, dz: wt.z - activePos.z, color: '#E53D3D', size: 5.0 });
    }
    if (seaEncounters.serpentAlive) {
      radarBlips.push({ dx: seaEncounters.serpentHeadPos.x - activePos.x, dz: seaEncounters.serpentHeadPos.z - activePos.z, color: '#FF8B2E', size: 7.5 });
    }
    for (const site of seaEncounters.treasureSites) {
      if (site.revealed && !site.salvaged) {
        radarBlips.push({ dx: site.position.x - activePos.x, dz: site.position.z - activePos.z, color: '#FFD147', size: 4.5 });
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
    const litCount = islandWorld.islands.filter((i) => i.shrine.ignited).length;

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
        smallKeys,
        beaconsLit: litCount,
        totalBeacons: islandWorld.islands.length,
        serpentAlive: seaEncounters.serpentAlive,
        tempestAlive: tempestBoss.alive,
        bossName: showTempestBar
          ? `TEMPEST CONSTRUCT · ${tempestBoss.isPhase2 ? 'PHASE II' : 'PHASE I'}`
          : 'LEVIATHAN OF THE WAKE',
        bossHpRatio: showTempestBar ? tempestBoss.hpRatio : seaEncounters.serpentHp / seaEncounters.serpentMaxHp,
        showBossBar: showTempestBar || showSerpentBar,
        dayLabel: day.label,
        activeQuestText: getActiveQuestText(litCount),
        actionKey,
        actionLabel,
        actionGold,
        isCounterReady: player.isCounterReady,
        isGliding: player.isGliding,
        isLockedOn: player.lockedTarget !== null && player.lockedTarget.alive,
        radarBlips,
      },
      rawDt,
    );
    hud.updateWorldPopups(camera, rawDt);

    composer.render();
  };

  requestAnimationFrame(tick);
}

void bootstrap();
