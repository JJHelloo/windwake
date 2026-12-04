using UnityEngine;
using WindWake.Core.State;
using WindWake.Player.Combat;
using WindWake.Player.Controller;
using WindWake.Player.Visuals;
using WindWake.World.Encounters;
using WindWake.World.Islands;
using WindWake.World.Ocean;

namespace WindWake.Bootstrap
{
    /// <summary>
    /// Full Great Sea Adventure runtime orchestrator extending Milestone1Bootstrap with:
    /// - 7 procedural islands + 3 Pirate Watchtowers (ProceduralIslandGenerator)
    /// - Persistent RPG ProgressionManager
    /// - Third-person Hero (PlayerController + PlayerCombat + PlayerVisualRig)
    /// - Shell Charger & Rune Turret island guardians
    /// - Giant 12-segment Sea-Serpent Mini-Boss & multi-phase Tempest Construct Boss
    /// - Soaring SeagullFlock
    /// </summary>
    [RequireComponent(typeof(Milestone1Bootstrap))]
    public sealed class GreatSeaAdventureBootstrap : MonoBehaviour
    {
        private bool _adventureBuilt;

        private void Start()
        {
            BuildGreatSeaContent();
        }

        public void BuildGreatSeaContent()
        {
            if (_adventureBuilt) return;
            _adventureBuilt = true;

            Milestone1Bootstrap baseBootstrap = GetComponent<Milestone1Bootstrap>();
            baseBootstrap.BuildPlayableToy();

            Shader toonShader = Shader.Find("WindWake/ToonLit") ?? Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard");
            Material toonMat = new Material(toonShader) { name = "WindWake_GreatSea_ToonMat" };

            // 1. Progression & RPG Upgrade Persistence
            ProgressionManager progression = FindFirstObjectByType<ProgressionManager>();
            if (progression == null)
            {
                GameObject progGo = new GameObject("WindWake_Progression");
                progression = progGo.AddComponent<ProgressionManager>();
            }

            // 2. 7-Island Great Sea Archipelago + 3 Pirate Watchtowers
            GameObject islandsGo = new GameObject("WindWake_GreatSeaArchipelago");
            ProceduralIslandGenerator islandGen = islandsGo.AddComponent<ProceduralIslandGenerator>();
            islandGen.BuildArchipelago(toonMat);

            // 3. Third-Person Hero (spawned ready for seamless Disembark)
            OceanWaveSampler ocean = FindFirstObjectByType<OceanWaveSampler>();
            GameObject heroGo = new GameObject("WindWake_Hero");
            heroGo.AddComponent<PlayerVisualRig>();
            PlayerCombat combat = heroGo.AddComponent<PlayerCombat>();
            combat.Initialize(progression);
            PlayerController player = heroGo.AddComponent<PlayerController>();
            player.Initialize(islandGen, ocean, toonMat);
            heroGo.SetActive(false);

            // 4. Island & Watchtower Guardians (Shell Chargers & Rune Turrets)
            GameObject enemiesRoot = new GameObject("WindWake_Guardians");
            for (int i = 0; i < islandGen.Islands.Count; i++)
            {
                IslandDefinition isl = islandGen.Islands[i];
                if (isl.Style == IslandStyle.Citadel) continue;

                Vector3 pos = isl.Center + new Vector3(-10f, 0f, -14f);
                pos.y = ProceduralIslandGenerator.EvaluateIslandHeight(isl, pos.x, pos.z);
                SpawnGuardian(enemiesRoot.transform, $"{isl.Id}_Charger", EnemyArchetype.ShellCharger, pos, heroGo.transform, toonMat);

                if (isl.Style != IslandStyle.Atoll)
                {
                    Vector3 tPos = isl.Center + new Vector3(9f, 0f, -8f);
                    tPos.y = ProceduralIslandGenerator.EvaluateIslandHeight(isl, tPos.x, tPos.z) + 1.5f;
                    SpawnGuardian(enemiesRoot.transform, $"{isl.Id}_Turret", EnemyArchetype.RuneTurret, tPos, heroGo.transform, toonMat);
                }
            }

            // 5. Giant Sea-Serpent Mini-Boss & Multi-Phase Tempest Construct Citadel Boss
            GameObject serpentGo = new GameObject("WindWake_SeaSerpentBoss");
            SeaSerpentBoss serpent = serpentGo.AddComponent<SeaSerpentBoss>();
            serpent.Initialize(ocean, toonMat);

            IslandDefinition citadel = islandGen.Islands[islandGen.Islands.Count - 1];
            GameObject tempestGo = new GameObject("WindWake_TempestConstructBoss");
            TempestConstructBoss tempest = tempestGo.AddComponent<TempestConstructBoss>();
            tempest.Initialize(citadel.BeaconPosition);

            // 6. Soaring Seagull Flock
            GameObject boatGo = GameObject.Find("WindWake_Boat");
            GameObject gullsGo = new GameObject("WindWake_Seagulls");
            SeagullFlock gulls = gullsGo.AddComponent<SeagullFlock>();
            gulls.Initialize(boatGo != null ? boatGo.transform : transform, toonMat);
        }

        private static void SpawnGuardian(Transform parent, string name, EnemyArchetype type, Vector3 pos, Transform target, Material toonMat)
        {
            GameObject go = GameObject.CreatePrimitive(PrimitiveType.Cube);
            go.name = name;
            go.transform.SetParent(parent, false);
            go.transform.position = pos + Vector3.up * 0.9f;
            go.transform.localScale = type == EnemyArchetype.ShellCharger ? new Vector3(1.6f, 1.3f, 1.8f) : new Vector3(1.3f, 2.4f, 1.3f);
            if (toonMat != null) go.GetComponent<MeshRenderer>().sharedMaterial = toonMat;

            EnemyGuardian guardian = go.AddComponent<EnemyGuardian>();
            guardian.Initialize(type, target);
        }
    }
}
