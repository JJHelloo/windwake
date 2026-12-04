# WindWake

A stylized, third-person 3D ocean-exploration and action-adventure game inspired by *The Legend of Zelda: The Wind Waker* — modernized with faster pacing, dynamic physics-based sailing, seamless island landing, and snappier combat.

**Zero External Assets:** All geometry, cel/toon shaders, Gerstner ocean waves, foam wakes, wind streaks, UI vector compass, and procedural sound effects are generated purely in code and HLSL/GLSL shaders.

---

## Repository Structure

```text
windwake/
├── GDD.md                    # Technical Game Design Document & 5-Milestone Roadmap
├── Assets/_Project/          # Unity 6 LTS (URP, C#) Milestone 1 Architecture & Code
│   ├── Core/                 # GameStateManager, Input, ArtPalette, ProceduralSeaAudio
│   ├── World/                # 4-Octave Gerstner Ocean, InfiniteGrid, Buoys, URP Shaders
│   ├── Sailing/              # WindSystem, WindStreaks, Procedural Boat, Wake, CameraRig
│   ├── UI/                   # UI Toolkit HUD (UXML, USS, Painter2D WindCompassVisual)
│   ├── Bootstrap/            # Runtime zero-setup Milestone1Bootstrap
│   ├── Editor/               # One-click menu: WindWake -> Setup Milestone 1
│   ├── Player/               # Reserved for Milestone 2 (Traversal & Combat)
│   └── Tests/EditMode/       # NUnit EditMode tests (Gerstner math, wind curve, meshes)
└── web/                      # Live Playable Three.js + TypeScript + Vite Web Prototype
    ├── index.html
    ├── package.json
    └── src/                  # Modular /core, /world, /sailing, /player, /ui
```

---

## Quick Start — Playable Web Prototype (`web/`)

Requires **Node.js 18+**.

```bash
cd web
npm install
npm run dev
```

Open **http://127.0.0.1:5173/** in your browser.

### Controls
| Input | Action |
|---|---|
| `A` / `D` (or Left Stick) | Rudder steering |
| `W` / `S` (or Left Stick Y) | Sail trim / brake & reverse oar |
| `Shift` (or RT / East button) | **Crosswind Surge** boost (charge by riding the `50°–115°` crosswind sweet spot) |
| `Space` (or South button) | **Wave Hop** (extra lift when hopping off wave crests) |
| `Q` / `E` (or D-Pad) | Shift wind direction manually |
| Mouse Drag (or Right Stick) | Orbit camera (auto-recenters behind heading) |

---

## Quick Start — Unity 6 URP Project (`Assets/_Project/`)

1. Create or open a **Unity 6 LTS (`6000.x`) Universal 3D (URP)** project (`com.unity.template.urp-blank`, which includes URP and `com.unity.inputsystem`).
2. Copy `Assets/_Project/` into your Unity project's `Assets/` folder (or open this repository inside a Unity 6 URP project).
3. In the Unity menu bar, select **`WindWake → Setup Full Great Sea Adventure (7 Islands + Bosses)`** (or **`WindWake → Setup Milestone 1`** for the pure ocean sandbox) to generate default configs and save the playable scene.
4. Press **Play** to sail, or run **EditMode Tests** via **Window → General → Test Runner**.

---

## Roadmap

See **[GDD.md](./GDD.md)** for full physics parameters, shader design, and the 5-milestone vertical slice roadmap:

- [x] **Milestone 1:** Stylized Gerstner Ocean & Sailing Toy (Unity C#/URP + Live Web Three.js Build)
- [x] **Milestone 2:** Seamless Island Traversal (7 Named Procedural Islands, Disembark/Board, Roll, Paraglider + Updrafts, Grappling Hook)
- [x] **Milestone 3:** Snappy Reactive Combat (3-Hit Combo, Directional Parry + Slow-Mo Counter, Lock-On, Shell Chargers & Rune Turrets)
- [x] **Milestone 4:** Great Sea Modernizations (2D Sea Chart & Fast-Travel Warp Melody, Sonar Salvage x12, 3 Pirate Watchtowers, Giant Sea-Serpent Boss)
- [x] **Milestone 5:** Great Sea Polish & Citadel Boss (Tempest Construct Multi-Phase Boss, Harbor Upgrade Shop, Day/Sunset/Starlight Cycle, Soaring Seagulls, Live Title Screen, Save/Continue)
