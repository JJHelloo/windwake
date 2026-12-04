# WindWake — Technical Game Design Document (GDD)

> **Working Title:** *WindWake*  
> **Genre:** Stylized 3D Ocean-Exploration & Action-Adventure  
> **Inspiration:** *The Legend of Zelda: The Wind Waker* — modernized with faster pacing, dynamic physics-based sailing, seamless island landing, and reactive combat.  
> **Target Engine:** Unity 6 LTS (`6000.x`, Universal Render Pipeline / URP, C#)  
> **Asset Policy:** **Zero external `.glb`, `.fbx`, `.png`, or `.wav` assets.** All meshes, shaders, rigs, VFX, and audio are generated procedurally in code/HLSL.

---

## 1. Design Pillars

1. **Joyful Momentum at Sea:** Sailing is an active physics toy, not a waiting screen. Reading wind angles, chaining Crosswind Surges, and hopping over stylized wave crests feels snappy and expressive.
2. **Zero-Friction Exploration:** Steer to any beach and disembark directly onto the sand with zero loading screens. Fast-travel melodies, sonar salvage pings, and vertical traversal (glider + grappling hook) eliminate dead travel time.
3. **Readable, Snappy Combat:** Crisp 3-hit combos, forward lunge momentum, directional parries with hit-stop and slow-motion counter windows, and unmistakable enemy attack telegraphs.
4. **Handcrafted Cel-Shaded Look via Math:** Hard shadow bands, cool cobalt ambient shadows, sunlit rim highlights, Gerstner waves with stylized foam crests, and vertex-colored low-poly procedural geometry.

---

## 2. Tech Stack & Engine Architecture

| Layer | Choice | Notes |
|---|---|---|
| **Engine** | Unity 6 LTS (`6000.x`) | Initialized via Unity's Universal 3D URP template (`com.unity.template.urp-blank`). |
| **Language** | C# (`.NET Standard 2.1`) | Strict separation of simulation, visuals, and UI; **one `MonoBehaviour` per `.cs` file** matching class name. |
| **Render Pipeline** | Universal Render Pipeline (URP) | Custom HLSL toon/cel shaders & Gerstner ocean shader compatible with URP Forward/Forward+ and SRP Batcher. |
| **Input** | `com.unity.inputsystem` | Action Maps: `Sailing`, `OnFoot`, `UI`, `Global` (clean map switching on Disembark/Board). |
| **Camera** | `com.unity.cinemachine` | Virtual cameras for `SailingCam` (speed-reactive pullback), `OnFootCam`, `LockOnCam`, and `SalvageCam`. |
| **UI** | UI Toolkit (`UnityEngine.UIElements`) | Vector-clean, resolution-independent HUD (wind dial, surge gauge, stamina arc, lock-on reticle, warp wheel). |
| **Math / Perf** | `com.unity.mathematics` | Shared deterministic Gerstner wave math for CPU buoyancy & GPU vertex displacement. |
| **Verification** | Unity CLI + `com.unity.pipeline` + UTF | Compile/console verification (`unity command console status`) and EditMode/PlayMode tests after every milestone. |

### Module Dependency Rules (Assembly Definitions)

When Milestone 1 initializes the Unity project, each top-level module receives an `.asmdef` enforcing a strict acyclic dependency graph:

```text
               ┌──────────────────┐
               │  WindWake.Core   │  (State, Input, Audio, Config SOs, Event Bus)
               └────────▲─────────┘
          ┌─────────────┼─────────────┐
          │             │             │
┌─────────┴──────┐ ┌────┴───────────┐ ┌┴────────────────┐
│ WindWake.World │ │WindWake.Sailing│ │ WindWake.Player │
│ (Ocean,Islands)│ │ (Boat, Wind)   │ │ (Move, Combat)  │
└─────────▲──────┘ └────▲───────────┘ └▲────────────────┘
          │             │              │
          │    (Boat queries Ocean)    │
          └─────────────┴──────────────┘
                        │
               ┌────────┴─────────┐
               │   WindWake.UI    │  (Reads state/events; zero gameplay mutation)
               └──────────────────┘
```

- `WindWake.Core` has **zero** dependencies on gameplay modules.
- `WindWake.Sailing` and `WindWake.Player` may read `WindWake.World` interfaces (e.g., `IOceanSurface`, `IIslandRegistry`), never concrete UI classes.
- `WindWake.UI` observes state via C# events / read-only interfaces in `Core`, `Sailing`, `Player`, and `World`.
- All gameplay tuning constants live in `ScriptableObject` config assets under `Core/Config` (with sane code defaults for zero-setup procedural scene bootstrap).

---

## 3. Directory Structure

```text
windwake/
├── GDD.md                              # Single source of truth (pin in every milestone)
├── .gitignore                          # Unity-standard ignore (excludes Library/, Temp/, obj/, Build/)
└── Assets/
    └── _Project/
        ├── Core/
        │   ├── State/                  # GameMode (Sailing/OnFoot/Dungeon/Paused), Save/Progression, EventHub
        │   ├── Input/                  # InputReader wrapping Unity Input System Action Maps
        │   ├── Audio/                  # Procedural SFX & dynamic ocean/wind/melody synthesizer
        │   └── Config/                 # ScriptableObject tuning configs (Ocean, Boat, Player, Combat)
        ├── Player/
        │   ├── Controller/             # Ground/air locomotion, slope handling, coyote time, boat boarding
        │   ├── Combat/                 # 3-hit combo, directional parry, hit-stop, slow-mo counter, lock-on, enemies
        │   ├── Abilities/              # Dodge roll, Paraglider, Grappling Hook, Warp Melody
        │   └── Visuals/                # Procedural stylized character rig, sword trail, telegraph VFX
        ├── Sailing/
        │   ├── Boat/                   # 4-point buoyancy physics, rudder, hull drag, Surge boost, Wave Hop
        │   ├── Wind/                   # Dynamic wind field, gusts, wind-ribbon particles, polar efficiency
        │   ├── Camera/                 # Speed-reactive pullback, FOV kick, horizon leveling
        │   └── Upgrades/               # Salvage crane/magnet, sonar ping, hull/sail upgrade stats
        ├── World/
        │   ├── Ocean/                  # Infinite-follow tessellated ocean mesh + CPU Gerstner height sampler
        │   ├── Islands/                # Deterministic procedural island generator (beaches, cliffs, ruins, anchors)
        │   ├── Encounters/             # Pirate watchtowers, sunken treasure sites, Sea-Serpent mini-boss
        │   └── Shaders/                # Custom URP HLSL cel/toon shader, Gerstner ocean shader, foam/rim VFX
        ├── UI/
        │   ├── HUD/                    # Wind compass, Surge meter, Stamina wheel, Disembark prompt, Sonar radar
        │   ├── Menus/                  # Title screen, Pause menu, Warp Melody island selector
        │   └── Styles/                 # UXML / USS stylesheets (stylized nautical parchment & teal palette)
        ├── Scenes/                     # MainSea.unity (bootstrapped procedurally in-editor)
        ├── Editor/                     # Bootstrap scripts & headless scene/validation utilities
        └── Tests/
            ├── EditMode/               # Deterministic tests: Gerstner parity, wind polar curve, combat windows
            └── PlayMode/               # Integration tests: buoyancy stability, disembark transition, parry hit-stop
```

---

## 4. Visual Strategy (Zero External Assets)

### Palette & Lighting
- **Ocean Deep / Mid / Shallow:** `#0E4D92` → `#1885C7` → `#2ED3C6` (3 stepped cel bands + bright `#F4FBFF` foam crests).
- **Sunlight & Shadows:** Warm directional sun (`#FFF4D6`), cool cobalt ambient shadow tint (`#2B4C7E`), crisp sky dome gradient (`#2C8CFF` zenith to `#B9EEFF` horizon).
- **Islands & Landmarks:** Sunlit sand (`#F2D388`), emerald grass (`#43B65B`), terraced limestone/basalt cliffs (`#6E7B8B` / `#4A525F`), ancient weathered stone ruins (`#D8CFC0`) with glowing cyan/gold rune accents (`#3CF2E6` / `#FFD147`).
- **Focal Accents:** Crimson-and-cream striped sail (`#E53D3D` / `#FFF5E1`), emerald hero tunic (`#2EB85C`), gold grapple anchors (`#FFBE2E`).

### Shaders (Custom URP HLSL)
1. **`WindWake/ToonLit.shader`**
   - Vertex-color multiplied base color (zero texture dependency).
   - Hard stepped N·L lighting (2 or 3 configurable bands with tiny anti-aliased edge smoothing `0.02`).
   - Colored shadow tint + baked/realtime URP main shadow attenuation.
   - View-space Fresnel rim light (sun-masked so rims pop on lit silhouettes).
   - Optional emissive pulse parameter (for enemy attack telegraphs, runes, grapple anchors, and sonar pings).
2. **`WindWake/StylizedOcean.shader`**
   - 4-wave Gerstner vertex displacement using a shared global shader parameter array (`_WaveParams[4]`) updated from `OceanWaveConfig` so CPU buoyancy and GPU surface match to the millimeter.
   - Infinite-feeling grid anchored to camera XZ snapped to vertex spacing (eliminates vertex swimming).
   - Depth-buffer shoreline foam + Jacobian wave-crest whitecaps + scrolled stylized cellular foam bands.
3. **`WindWake/SailCloth.shader`**
   - Vertex-shader billowing driven by `_WindForce` (0..1), `_SailAngle`, and UV pinning at mast/boom edges, with gentle harmonic flutter.

### Procedural Geometry Kit
- **Boat:** Tapered low-poly timber hull with keel, curved prow/figurehead, rudder blade that visibly pivots with steering, mast + yardarm + tessellated sail quad, and rear wake ribbon.
- **Hero Character:** Articulated primitive hierarchy (tunic torso, cap/scarf with velocity-based sway, limbs, sword + shield, foldable glider canopy, grapple claw + dynamic line renderer).
- **Islands:** Seeded radial heightfield mesh with smoothstep beach shelves, terraced cliff bands, flat-shaded normals, vertex colors keyed by elevation + slope, plus procedural ruins (columns, broken arches, watchtower platforms, and gold grapple rings).

---

## 5. Core Gameplay Loop

```text
  [1. SAIL & READ THE WIND]
     Steer, trim sail to crosswind, build Surge boost, hop waves
                │
                ▼
  [2. CHART & DISCOVER]
     Spot landmarks, sonar-ping sunken treasure, clear sea encounters
                │
                ▼
  [3. SEAMLESS DISEMBARK & TRAVERSE]
     Approach shore → instant boat-to-beach transition (no loading screen)
     Climb cliffs & ruins using Dodge Roll, Paraglider, and Grappling Hook
                │
                ▼
  [4. SNAP-COMBAT & PARRY]
     Lock-on, 3-hit combos, directional parry → hit-stop + slow-mo counter-slash
                │
                ▼
  [5. REWARD & EXPAND]
     Unlock island Warp Melody, collect salvage & ship/gear upgrades → sail further
```

---

## 6. Physics, Camera & Feel Parameters

All values below are starting targets stored in `ScriptableObject` configs and tuned during playtesting.

### 6.1 Ocean & Gerstner Waves (`OceanConfig`)
| Wave | Direction (deg) | Wavelength (m) | Amplitude (m) | Steepness | Speed |
|---|---:|---:|---:|---:|---:|
| Wave 0 (Primary Swell) | 25° | 34.0 | 0.65 | 0.28 | 1.0 |
| Wave 1 (Cross Swell) | 110° | 21.0 | 0.35 | 0.22 | 1.15 |
| Wave 2 (Chop A) | 200° | 11.5 | 0.16 | 0.18 | 1.35 |
| Wave 3 (Chop B) | 310° | 6.8 | 0.08 | 0.14 | 1.60 |

- **Buoyancy:** 4 hull sample points (`Bow`, `Stern`, `Port`, `Starboard`) querying `OceanWaveSampler.SampleHeightAndNormal(pos, time)`. Spring-damper buoyancy keeps pitch/roll lively without capsizing (upright torque stabilizer clamp at `±28°` roll, `±22°` pitch).

### 6.2 Sailing & Boat Feel (`BoatConfig`)
| Parameter | Target Value | Feel Purpose |
|---|---:|---|
| Base Sail Top Speed | `18 m/s` | Brisk, modern cruising pace (2x classic feel). |
| Surge / Boost Top Speed | `28 m/s` (`2.5s` burst) | Rewarding speed rush when spending Crosswind Surge. |
| Wind Efficiency Curve | Upwind `< 30°`: `0.25x` · Crosswind `65°–135°`: `1.0x` + Surge charge · Downwind `135°–180°`: `0.85x` | Encourages active tacking & reading wind lines without frustrating dead stops. |
| Rudder Turn Rate | `85 deg/s` (scaled by speed, `45 deg/s` min pivot) | Snappy turns even while docking near beaches. |
| Wave Hop Impulse | `9.5 m/s` vertical (`0.12s` crest coyote window, `1.1s` cooldown) | Cleanly vault over wave crests, barriers, and sea-serpent lunges. |
| Camera Speed Pullback | Distance `9m → 15m`, FOV `60° → 74°` (smooth damped `0.35s`) | Strong visual sensation of speed during Surge bursts. |

### 6.3 Seamless Disembark & Third-Person Traversal (`PlayerConfig`)
| Parameter | Target Value | Feel Purpose |
|---|---:|---|
| Disembark Trigger | Distance to shore `< 8.0m` & boat speed `< 4.5 m/s` | Zero-loading transition; boat drops anchor and bobs near shore; `0.45s` camera blend. |
| Run Speed / Accel | `8.0 m/s` / `50 m/s²` (turn rate `720 deg/s`) | Immediate, snappy directional response. |
| Jump | Height `2.2m`, coyote time `0.12s`, jump buffer `0.12s`, variable height cut | Forgiving platforming on ruins and cliffs. |
| Dodge Roll | `0.36s` duration, `0.22s` i-frames, `12.0 m/s` burst, `0.15s` recovery | High-tempo evasive flow. |
| Paraglider | Descent `-2.6 m/s`, base glide `9.5 m/s`, tailwind bonus `+4.0 m/s`, stamina `100` (`12/s` drain) | Turns high island cliffs into exhilarating glide-to-boat descents. |
| Grappling Hook | Range `24m`, zip speed `26 m/s`, apex vault impulse `6.5 m/s` | Instant verticality between ruins, cliffs, and watchtowers. |

### 6.4 Snappy Combat & Enemies (`CombatConfig`)
| Parameter | Target Value | Feel Purpose |
|---|---:|---|
| 3-Hit Combo | Hit 1: `0.24s` (`1.0x`) · Hit 2: `0.26s` (`1.1x`) · Hit 3 Finisher: `0.38s` (`1.6x`, knockback) | Forward lunge (`2.5–4.0 m/s`) on each swing; buffered input window (`0.18s`). |
| Hit-Stop & Shake | Light hit: `0.05s` · Finisher: `0.08s` · Parry: `0.09s` + directional camera impulse | Crisp physical weight without sluggishness. |
| Directional Parry | Active window `0.18s` · Success triggers `0.35s` slow-mo (`0.25x` timeScale) + Counter-Slash (`2.2x` dmg) | High-skill, high-reward defensive loop. |
| Lock-On Camera | Range `18m`, soft target-switch with right-stick/tab, keeps hero & target framed | Clean spatial awareness during strafing & parrying. |
| Enemy Archetypes | **1. Shell Charger** (`0.55s` glowing wind-up + charge lunge, parryable stun) · **2. Rune Turret** (`0.65s` lock-beam telegraph + deflectable energy orb) | Distinct melee & ranged parry rhythms. |

---

## 7. Five-Milestone Vertical Slice Roadmap

### Milestone 1: The "Toy" — Stylized Ocean & Sailing Feel
- **Deliverables:**
  - Bootstrap Unity 6 URP project + packages (`Input System`, `Cinemachine`, `Pipeline`) + `.asmdef` modules.
  - Shared CPU/GPU 4-wave Gerstner ocean (`StylizedOcean.shader` + `OceanWaveSampler`) with infinite camera-snapped grid and cel-shaded foam crests.
  - Procedural boat hull, articulated rudder, billowing sail shader, 4-point buoyancy physics, dynamic `WindSystem` + ambient wind streaks.
  - **Crosswind Surge** boost mechanic + **Wave Hop** button + speed-reactive camera pullback & FOV kick.
  - Minimal nautical HUD: Wind Direction Compass, Surge Gauge, Speedometer.
- **Done Gate:** Sailing around open water for 2 minutes feels genuinely fun, buoyant, and responsive with zero console errors and EditMode tests passing for Gerstner CPU/GPU math & wind polar curve.

### Milestone 2: Seamless Island Traversal
- **Deliverables:**
  - Procedural generator for **3 distinct vertical-slice islands** placed in a compact open-sea triangle (`~450m` spacing):
    1. **Haven Atoll** — sweeping beach, starter dock, gentle terraces, ancient lighthouse ruin.
    2. **Basalt Spire** — sheer vertical cliffs, grapple anchor rings, wind-draft updrafts, cliff-top overlook for long paraglides.
    3. **Sunken Arch** — half-submerged stone arches, tidal pools, ruin courtyard, sea-cave entrance.
  - **Seamless Disembark / Board** system (zero loading screen, anchor state, smooth camera handoff).
  - Stylized procedural hero rig + responsive third-person controller (`Move`, `Jump`, `Dodge Roll`, `Paraglider`, `Grappling Hook`) with stamina wheel HUD.
- **Done Gate:** Sail to all 3 islands, disembark smoothly, grapple up Basalt Spire, and paraglide straight back down onto your anchored boat.

### Milestone 3: Snappy, Modern Combat
- **Deliverables:**
  - 3-hit melee combo with forward lunge, procedural sword ribbon trail, hit-stop, knockback, and directional camera shake.
  - **Directional Parry** (`0.18s` window) triggering hit-stop, sparks VFX, `0.35s` slow-motion window, and high-damage Counter-Slash.
  - **Lock-On Targeting** system with dynamic framing camera and enemy health/stagger bars.
  - **2 Enemy Archetypes** spawned on island ruins: **Shell Charger** (melee charge with `0.55s` anticipation telegraph) and **Rune Turret** (ranged projectile deflectable via parry).
- **Done Gate:** Clear an island ruin camp cleanly using lock-on, dodge rolls, parries, and counter-slashes with unmistakable telegraphs and crisp hit-feel.

### Milestone 4: "Better & More Fun" Modernizations
- **Deliverables:**
  - **Fast-Travel Warp Melody:** Unlocked upon activating each island's Beacon Stone; opens a quick radial UI to warp directly to any unlocked island harbor with a stylized wind-vortex transition.
  - **Sonar Ping & Salvage Crane/Magnet:** Boat-mounted sonar pulse reveals nearby sunken treasure rings on the ocean surface; dropping the salvage crane reels up glowing chests with physics tension and loot pop-ups.
  - **Dynamic Sea Encounters:**
    - *Pirate Watchtowers* (wooden stilt platforms at sea with Rune Turrets + grappleable upper deck + treasure chest).
    - *Giant Sea-Serpent Mini-Boss* (procedural segmented swimming creature that circles, telegraphs leaps/sweeps, and drops a **Swift Sail / Reinforced Hull** upgrade).
- **Done Gate:** Complete a full exploration loop: ping & salvage a sunken chest, defeat a Pirate Watchtower and Sea-Serpent, equip the ship upgrade, and fast-travel back to Haven Atoll.

### Milestone 5: Vertical Slice Completion (Mini-Dungeon, Boss & Polish)
- **Deliverables:**
  - **Mini-Dungeon ("Vault of the Gale")** seamlessly entered inside Basalt Spire: 3 compact rooms combining wind-switch grapple traversal, paraglider updrafts, and a parry-locked guardian gate.
  - **Vertical Slice Boss ("Tempest Construct"):** Multi-phase procedural stone-and-wind guardian testing lock-on, grapple weak-point pulls, projectile parry reflection, and dodge timing.
  - **Procedural Audio & Shell Polish:** Complete procedural audio synthesizer (wind bed, hull wave splashes, sail snaps, blade impacts, parry chime, warp melody notes), Title Screen, Pause Menu, Victory Summary, and final URP post-processing pass (subtle bloom on runes/foam, crisp tonemapping).
- **Done Gate:** Full playable loop from Title Screen → Sail → Explore 3 Islands → Sea Encounters & Salvage → Mini-Dungeon & Boss → Victory, with zero console errors and passing EditMode + PlayMode test suites.

---

## 8. Engineering & Verification Rules

1. **Pin `GDD.md`:** Every milestone references this document for naming, folder placement, and physics targets.
2. **Feel First:** Never add bare mechanics; every action ships with its timing windows, camera feedback, procedural VFX, and synthesized audio cue.
3. **Compile & Test Gate:** After each milestone, run Unity compilation/console checks (`unity command console status`) and EditMode/PlayMode tests before asking for playtest feedback.
4. **Zero Premature Scope Creep:** Keep the world strictly focused on the 3-island vertical slice + 1 mini-dungeon + 1 boss until the entire core loop feels great.
5. **No Raw YAML Hand-Edits When Editor Is Live:** Once the Unity 6 URP project is bootstrapped, build scenes and wire assets via live Editor commands (`unity command` / Editor bootstrap scripts), keeping `.meta` files cleanly tracked in Git.
