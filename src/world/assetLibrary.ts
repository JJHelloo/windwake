import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { PALETTE } from '../core/palette';

export type AssetKey =
  | 'hero'
  | 'elder'
  | 'enemy_charger'
  | 'enemy_mage'
  | 'boss_knight'
  | 'sword'
  | 'shield'
  | 'chest_gold'
  | 'pillar'
  | 'arch'
  | 'rubble'
  | 'torch'
  | 'banner_red'
  | 'home_red'
  | 'home_blue'
  | 'market'
  | 'tower'
  | 'rock_a'
  | 'tree_a';

const ASSET_URLS: Record<AssetKey, string> = {
  hero: '/models/hero.glb',
  elder: '/models/elder.glb',
  enemy_charger: '/models/enemy_charger.glb',
  enemy_mage: '/models/enemy_mage.glb',
  boss_knight: '/models/boss_knight.glb',
  sword: '/models/weapons/sword_1handed.gltf',
  shield: '/models/weapons/shield_badge_color.gltf',
  chest_gold: '/models/chest_gold.glb',
  pillar: '/models/pillar.glb',
  arch: '/models/arch.glb',
  rubble: '/models/rubble.glb',
  torch: '/models/torch.glb',
  banner_red: '/models/banner_red.glb',
  home_red: '/models/medieval/home_red.gltf',
  home_blue: '/models/medieval/home_blue.gltf',
  market: '/models/medieval/market.gltf',
  tower: '/models/medieval/tower.gltf',
  rock_a: '/models/medieval/rock_a.gltf',
  tree_a: '/models/medieval/tree_a.gltf',
};

export type ActorAnimName =
  | 'idle'
  | 'run'
  | 'strafe_left'
  | 'strafe_right'
  | 'walk_back'
  | 'jump'
  | 'attack'
  | 'attack2'
  | 'attack3'
  | 'block'
  | 'dodge'
  | 'dodge_back'
  | 'dodge_left'
  | 'dodge_right'
  | 'sit'
  | 'hit'
  | 'death';

export class AnimatedGltfActor {
  public readonly root: THREE.Group;
  private readonly mixer: THREE.AnimationMixer;
  private readonly actions = new Map<ActorAnimName, THREE.AnimationAction>();
  private currentAnim: ActorAnimName | null = null;

  constructor(clonedScene: THREE.Object3D, clips: THREE.AnimationClip[], targetHeight: number) {
    this.root = new THREE.Group();

    // Normalize scale & align feet cleanly to y = 0
    const box = new THREE.Box3().setFromObject(clonedScene);
    const size = box.getSize(new THREE.Vector3());
    const scale = targetHeight / Math.max(0.1, size.y);
    clonedScene.scale.setScalar(scale);

    const scaledBox = new THREE.Box3().setFromObject(clonedScene);
    clonedScene.position.y -= scaledBox.min.y;
    clonedScene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    this.root.add(clonedScene);

    this.mixer = new THREE.AnimationMixer(clonedScene);

    // Map KayKit built-in animation clips cleanly to logical gameplay states
    const findClip = (patterns: string[]): THREE.AnimationClip | undefined => {
      for (const p of patterns) {
        const match = clips.find((c) => c.name.toLowerCase().includes(p));
        if (match) return match;
      }
      return clips[0];
    };

    const mapping: Record<ActorAnimName, string[]> = {
      idle: ['idle', 'cheer', 'breathing'],
      run: ['running_a', 'running_b', 'run', 'walking_a', 'walk'],
      strafe_left: ['running_strafe_left', 'running_a', 'walk'],
      strafe_right: ['running_strafe_right', 'running_a', 'walk'],
      walk_back: ['walking_backwards', 'walking_a', 'run'],
      jump: ['jump_idle', 'jump_full', 'jump'],
      attack: ['1h_melee_attack_slice_diagonal', '1h_melee_attack_chop', 'melee_attack', 'spellcast_shoot', 'attack'],
      attack2: ['1h_melee_attack_slice_horizontal', '1h_melee_attack_slice_diagonal', 'melee_attack', 'attack'],
      attack3: ['1h_melee_attack_chop', '2h_melee_attack_spin', '1h_melee_attack_slice_diagonal', 'melee_attack', 'attack'],
      block: ['blocking', 'block', 'shield'],
      dodge: ['dodge_forward', 'dodge', 'roll'],
      dodge_back: ['dodge_backward', 'dodge_forward', 'dodge'],
      dodge_left: ['dodge_left', 'dodge_forward', 'dodge'],
      dodge_right: ['dodge_right', 'dodge_forward', 'dodge'],
      sit: ['sit_chair_idle', 'sit_floor_idle', 'idle'],
      hit: ['hit_a', 'hit_b', 'hit'],
      death: ['death_a', 'death_b', 'death'],
    };

    const oneShotAnims = new Set<ActorAnimName>([
      'attack',
      'attack2',
      'attack3',
      'dodge',
      'dodge_back',
      'dodge_left',
      'dodge_right',
      'hit',
      'death',
    ]);

    (Object.keys(mapping) as ActorAnimName[]).forEach((name) => {
      const clip = findClip(mapping[name]);
      if (clip) {
        const action = this.mixer.clipAction(clip);
        if (oneShotAnims.has(name)) {
          action.setLoop(THREE.LoopOnce, 1);
          action.clampWhenFinished = name === 'death';
        }
        this.actions.set(name, action);
      }
    });

    this.play('idle', true);
    // Advance mixer 1 tick immediately so rigged actors NEVER spawn in a T-pose!
    this.mixer.update(0.016);
  }

  play(name: ActorAnimName, immediate = false, forceRestart = false): void {
    const next = this.actions.get(name);
    if (!next) return;
    if (this.currentAnim === name && !forceRestart) return;

    const prev = this.currentAnim ? this.actions.get(this.currentAnim) : undefined;
    next.reset();
    next.enabled = true;
    next.play();

    if (prev && prev !== next && !immediate) {
      prev.crossFadeTo(next, 0.12, false);
    } else if (prev && prev !== next) {
      prev.stop();
    }

    this.currentAnim = name;
  }

  update(dt: number): void {
    this.mixer.update(dt);
  }

  /**
   * Finds a named bone/node inside the rigged skeleton.
   * Normalizes away dots/underscores/hyphens because Three.js GLTFLoader sanitizes
   * Blender bone names like "handslot.r" into "handslotr".
   */
  findBone(name: string): THREE.Object3D | null {
    const normalize = (s: string) => s.toLowerCase().replace(/[._\s-]/g, '');
    const target = normalize(name);
    let partial: THREE.Object3D | null = null;
    let exact: THREE.Object3D | null = null;
    this.root.traverse((obj) => {
      if (exact) return;
      const n = normalize(obj.name);
      if (n === target) exact = obj;
      else if (!partial && n.includes(target)) partial = obj;
    });
    return exact ?? partial;
  }

  /**
   * Hides unwanted built-in weapon/prop meshes on a KayKit character rig (e.g. Rogue's crossbows/daggers).
   */
  hideMeshesMatching(patterns: string[]): void {
    const lower = patterns.map((p) => p.toLowerCase());
    this.root.traverse((obj) => {
      const n = obj.name.toLowerCase();
      if (lower.some((p) => n.includes(p))) {
        obj.visible = false;
      }
    });
  }
}

/**
 * Centralized CC0 GLTF/GLB Asset Library with automatic Wind-Waker 3-band MeshToonMaterial
 * conversion + crisp dark-ink cel outlines on props and buildings.
 */
export class AssetLibrary {
  private readonly loader = new GLTFLoader();
  private readonly cache = new Map<AssetKey, GLTF>();
  private readonly toonGradient: THREE.DataTexture;
  private readonly outlineMat: THREE.MeshBasicMaterial;

  constructor() {
    // 3-step hard Wind-Waker toon shading ramp texture
    const ramp = new Uint8Array([
      115, 130, 165, 255, // Cobalt shadow band (never muddy black!)
      205, 212, 224, 255, // Crisp midtone band
      255, 255, 255, 255, // Sunlit highlight band
    ]);
    this.toonGradient = new THREE.DataTexture(ramp, 3, 1, THREE.RGBAFormat);
    this.toonGradient.minFilter = THREE.NearestFilter;
    this.toonGradient.magFilter = THREE.NearestFilter;
    this.toonGradient.needsUpdate = true;

    this.outlineMat = new THREE.MeshBasicMaterial({
      color: PALETTE.outlineInk,
      side: THREE.BackSide,
    });
  }

  async preloadAll(): Promise<void> {
    const keys = Object.keys(ASSET_URLS) as AssetKey[];
    await Promise.all(
      keys.map(async (key) => {
        try {
          const gltf = await this.loader.loadAsync(ASSET_URLS[key]);
          this.stylizeGltfToToon(gltf.scene);
          this.cache.set(key, gltf);
        } catch (err) {
          console.warn(`[WindWake] Failed to load model '${key}':`, err);
        }
      }),
    );
  }

  has(key: AssetKey): boolean {
    return this.cache.has(key);
  }

  createStaticProp(key: AssetKey, targetHeight: number, addOutline = true): THREE.Group | null {
    const gltf = this.cache.get(key);
    if (!gltf) return null;

    const clone = gltf.scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const scale = targetHeight / Math.max(0.1, size.y);
    clone.scale.setScalar(scale);

    const scaledBox = new THREE.Box3().setFromObject(clone);
    clone.position.y -= scaledBox.min.y;

    clone.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });

    if (addOutline) {
      const outlineMeshes: { parent: THREE.Object3D; mesh: THREE.Mesh }[] = [];
      clone.traverse((obj) => {
        if (obj instanceof THREE.Mesh && !(obj instanceof THREE.SkinnedMesh) && obj.geometry && obj.parent) {
          const om = new THREE.Mesh(obj.geometry, this.outlineMat);
          om.position.copy(obj.position);
          om.rotation.copy(obj.rotation);
          om.scale.copy(obj.scale).multiplyScalar(1.032);
          outlineMeshes.push({ parent: obj.parent, mesh: om });
        }
      });
      for (const entry of outlineMeshes) {
        entry.parent.add(entry.mesh);
      }
    }

    const wrapper = new THREE.Group();
    wrapper.add(clone);
    return wrapper;
  }

  /**
   * Clones a weapon or attachment mesh at its native KayKit bone-slot pivot (0,0,0) with cel outline.
   */
  createEquipmentMesh(key: AssetKey, scale = 1.0, addOutline = true): THREE.Group | null {
    const gltf = this.cache.get(key);
    if (!gltf) return null;

    const clone = gltf.scene.clone(true);
    clone.scale.setScalar(scale);

    clone.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });

    if (addOutline) {
      const outlineMeshes: { parent: THREE.Object3D; mesh: THREE.Mesh }[] = [];
      clone.traverse((obj) => {
        if (obj instanceof THREE.Mesh && !(obj instanceof THREE.SkinnedMesh) && obj.geometry && obj.parent) {
          const om = new THREE.Mesh(obj.geometry, this.outlineMat);
          om.position.copy(obj.position);
          om.rotation.copy(obj.rotation);
          om.scale.copy(obj.scale).multiplyScalar(1.045);
          outlineMeshes.push({ parent: obj.parent, mesh: om });
        }
      });
      for (const entry of outlineMeshes) {
        entry.parent.add(entry.mesh);
      }
    }

    const wrapper = new THREE.Group();
    wrapper.add(clone);
    return wrapper;
  }

  createAnimatedActor(key: AssetKey, targetHeight: number): AnimatedGltfActor | null {
    const gltf = this.cache.get(key);
    if (!gltf) return null;
    const clonedScene = SkeletonUtils.clone(gltf.scene);
    this.stylizeGltfToToon(clonedScene);
    return new AnimatedGltfActor(clonedScene, gltf.animations, targetHeight);
  }

  private stylizeGltfToToon(root: THREE.Object3D): void {
    root.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      const converted = mats.map((m) => {
        if (m instanceof THREE.MeshToonMaterial) return m;
        const std = m as THREE.MeshStandardMaterial;
        const toon = new THREE.MeshToonMaterial({
          color: std.color ? std.color.clone() : new THREE.Color('#ffffff'),
          map: std.map ?? null,
          gradientMap: this.toonGradient,
        });
        if (toon.map) {
          toon.map.colorSpace = THREE.SRGBColorSpace;
        }
        return toon;
      });
      obj.material = Array.isArray(obj.material) ? converted : converted[0];
    });
  }
}
