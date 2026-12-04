using System.Collections.Generic;
using UnityEngine;
using WindWake.Core.Config;

namespace WindWake.World.Islands
{
    /// <summary>
    /// Deterministic 7-island Great Sea Archipelago + 3 Pirate Sea Watchtowers generator.
    /// Produces vertex-colored cel-shaded terrain meshes, Wind Beacon shrines, Grapple Anchor Rings,
    /// turquoise Wind Updrafts, spinning Windfall windmills, Harbor Shops, and exact SampleGround queries.
    /// </summary>
    public sealed class ProceduralIslandGenerator : MonoBehaviour
    {
        public readonly List<IslandDefinition> Islands = new List<IslandDefinition>();
        public readonly List<GrappleAnchorData> GrappleAnchors = new List<GrappleAnchorData>();
        public readonly List<WindUpdraftData> Updrafts = new List<WindUpdraftData>();
        public readonly List<TreasureChestData> Chests = new List<TreasureChestData>();
        public readonly List<Vector3> WatchtowerPositions = new List<Vector3>
        {
            new Vector3(-68f, 0f, 128f),
            new Vector3(245f, 0f, 45f),
            new Vector3(-230f, 0f, -90f)
        };

        private readonly List<Transform> _windmillRotors = new List<Transform>();
        private readonly List<Transform> _beaconCrystals = new List<Transform>();
        private Material _toonMat;

        public void BuildArchipelago(Material toonMaterial)
        {
            _toonMat = toonMaterial;
            Islands.Clear();
            GrappleAnchors.Clear();
            Updrafts.Clear();
            Chests.Clear();

            CreateIsland("outset-haven", "Outset Haven", "Home Cove & Harbor Shop", new Vector3(24f, 0f, 108f), 46f, 16.5f, IslandStyle.Atoll, 1.3f, new Vector3(0f, 0f, -50f));
            CreateIsland("dragonroost-spire", "Dragonroost Spire", "Volcanic Grapple Cliffs", new Vector3(195f, 0f, 225f), 54f, 33.0f, IslandStyle.Basalt, 2.9f, new Vector3(-44f, 0f, -36f));
            CreateIsland("sunken-arch", "Sunken Temple Arch", "Flooded Colonnade", new Vector3(-170f, 0f, 225f), 50f, 20.5f, IslandStyle.Arch, 4.7f, new Vector3(38f, 0f, -38f));
            CreateIsland("windfall-town", "Windfall Isle", "Windmill Cliff & Bazaar", new Vector3(275f, 0f, -110f), 52f, 24.0f, IslandStyle.Windmill, 6.2f, new Vector3(-46f, 0f, 24f));
            CreateIsland("emerald-forest", "Emerald Forest Isle", "Sacred Canopy & Updrafts", new Vector3(-250f, 0f, -185f), 56f, 25.0f, IslandStyle.Forest, 8.4f, new Vector3(44f, 0f, 38f));
            CreateIsland("starlight-atoll", "Starlight Atoll", "Monolith Ring Sanctuary", new Vector3(45f, 0f, -310f), 44f, 15.0f, IslandStyle.Starlight, 10.1f, new Vector3(0f, 0f, 48f));
            CreateIsland("tempest-citadel", "Tempest Citadel", "Vault of the Gale · Boss Arena", new Vector3(-195f, 0f, 430f), 60f, 28.0f, IslandStyle.Citadel, 12.6f, new Vector3(42f, 0f, -48f));

            for (int i = 0; i < WatchtowerPositions.Count; i++)
            {
                BuildPirateWatchtower(WatchtowerPositions[i], i);
            }
        }

        private void Update()
        {
            float dt = Time.deltaTime;
            for (int i = 0; i < _windmillRotors.Count; i++)
            {
                if (_windmillRotors[i] != null) _windmillRotors[i].Rotate(0f, 0f, -68f * dt, Space.Self);
            }
            for (int i = 0; i < _beaconCrystals.Count; i++)
            {
                if (_beaconCrystals[i] != null) _beaconCrystals[i].Rotate(0f, 80f * dt, 0f, Space.Self);
            }
            for (int i = 0; i < GrappleAnchors.Count; i++)
            {
                if (GrappleAnchors[i].RingTransform != null) GrappleAnchors[i].RingTransform.Rotate(0f, 100f * dt, 0f, Space.Self);
            }
        }

        public IslandGroundSample SampleGround(Vector3 worldPos)
        {
            float bestY = -10f;
            IslandDefinition bestIsland = null;

            for (int i = 0; i < Islands.Count; i++)
            {
                IslandDefinition isl = Islands[i];
                float dx = worldPos.x - isl.Center.x;
                float dz = worldPos.z - isl.Center.z;
                float maxR = isl.Radius + 14f;
                if (dx * dx + dz * dz > maxR * maxR) continue;

                float h = EvaluateIslandHeight(isl, worldPos.x, worldPos.z);
                if (h > bestY)
                {
                    bestY = h;
                    bestIsland = isl;
                }
            }

            // Elevated Pirate Watchtower timber decks (y = 10.2m)
            for (int i = 0; i < WatchtowerPositions.Count; i++)
            {
                Vector3 wt = WatchtowerPositions[i];
                if (Mathf.Abs(worldPos.x - wt.x) <= 6.1f && Mathf.Abs(worldPos.z - wt.z) <= 6.1f)
                {
                    if (10.2f > bestY) bestY = 10.2f;
                }
            }

            return new IslandGroundSample(bestY, bestY > 0.15f, bestY > 0.15f ? bestIsland : null);
        }

        public GrappleAnchorData FindNearestGrappleAnchor(Vector3 fromPos, float maxRange = 30f)
        {
            GrappleAnchorData best = null;
            float bestDistSq = maxRange * maxRange;
            for (int i = 0; i < GrappleAnchors.Count; i++)
            {
                float dSq = (GrappleAnchors[i].Position - fromPos).sqrMagnitude;
                if (dSq < bestDistSq && dSq > 9f)
                {
                    bestDistSq = dSq;
                    best = GrappleAnchors[i];
                }
            }
            return best;
        }

        public float SampleUpdraftLift(Vector3 worldPos)
        {
            for (int i = 0; i < Updrafts.Count; i++)
            {
                WindUpdraftData u = Updrafts[i];
                float dx = worldPos.x - u.Position.x;
                float dz = worldPos.z - u.Position.z;
                if (dx * dx + dz * dz <= u.Radius * u.Radius)
                {
                    float dy = worldPos.y - u.Position.y;
                    if (dy >= -1f && dy <= u.Height) return u.LiftStrength;
                }
            }
            return 0f;
        }

        public static float EvaluateIslandHeight(IslandDefinition isl, float x, float z)
        {
            float dx = x - isl.Center.x;
            float dz = z - isl.Center.z;
            float dist = Mathf.Sqrt(dx * dx + dz * dz);
            float angle = Mathf.Atan2(dz, dx);

            float organicRad = isl.Radius * (1f + 0.10f * Mathf.Sin(angle * 3f + isl.Seed) + 0.05f * Mathf.Cos(angle * 5f - isl.Seed * 1.7f));
            float norm = dist / Mathf.Max(1f, organicRad);
            if (norm >= 1.18f) return -5f;
            if (norm >= 1.0f) return -5f * ((norm - 1.0f) / 0.18f);

            float baseProfile = Mathf.Max(0f, 1f - norm * norm);
            float raw = Mathf.Pow(baseProfile, isl.Style == IslandStyle.Basalt || isl.Style == IslandStyle.Citadel ? 0.68f : 0.92f) * isl.PeakHeight;

            if (isl.Style == IslandStyle.Citadel && norm < 0.56f)
            {
                raw = isl.PeakHeight * 0.84f;
            }
            else if (isl.Style == IslandStyle.Basalt || isl.Style == IslandStyle.Citadel)
            {
                float step = 4.2f;
                float band = Mathf.Floor(raw / step);
                float frac = (raw % step) / step;
                raw = (band + Mathf.SmoothStep(0f, 1f, Mathf.InverseLerp(0.68f, 0.96f, frac))) * step;
            }
            else if (isl.Style == IslandStyle.Arch || isl.Style == IslandStyle.Windmill)
            {
                float step = 3.6f;
                float band = Mathf.Floor(raw / step);
                float frac = (raw % step) / step;
                raw = (band + Mathf.SmoothStep(0f, 1f, Mathf.InverseLerp(0.55f, 0.92f, frac))) * step;
            }
            else if (norm < 0.24f)
            {
                raw = Mathf.Max(raw, isl.PeakHeight * 0.92f);
            }

            return raw + 0.5f;
        }

        private void CreateIsland(string id, string displayName, string subtitle, Vector3 center, float radius, float peak, IslandStyle style, float seed, Vector3 dockOffset)
        {
            IslandDefinition isl = new IslandDefinition
            {
                Id = id,
                DisplayName = displayName,
                Subtitle = subtitle,
                Center = center,
                Radius = radius,
                PeakHeight = peak,
                Style = style,
                Seed = seed,
                DockPosition = center + dockOffset
            };

            float summitY = EvaluateIslandHeight(isl, center.x, center.z);
            isl.BeaconPosition = new Vector3(center.x, summitY, center.z);

            GameObject root = new GameObject($"Island_{displayName}");
            root.transform.SetParent(transform, false);

            Mesh terrainMesh = BuildTerrainMesh(isl);
            MeshFilter mf = root.AddComponent<MeshFilter>();
            mf.sharedMesh = terrainMesh;
            MeshRenderer mr = root.AddComponent<MeshRenderer>();
            mr.sharedMaterial = _toonMat;
            MeshCollider col = root.AddComponent<MeshCollider>();
            col.sharedMesh = terrainMesh;

            // Summit Wind Beacon Shrine
            SpawnWindBeacon(root.transform, isl.BeaconPosition);

            // Grapple rings & Wind Updrafts tailored to island silhouette
            int grappleCount = style == IslandStyle.Basalt || style == IslandStyle.Citadel ? 4 : 2;
            for (int g = 0; g < grappleCount; g++)
            {
                float ang = g * (Mathf.PI * 2f / grappleCount) + seed;
                float r = radius * (0.52f - g * 0.08f);
                float gx = center.x + Mathf.Cos(ang) * r;
                float gz = center.z + Mathf.Sin(ang) * r;
                float gy = EvaluateIslandHeight(isl, gx, gz) + 3.6f;
                SpawnGrappleAnchor(root.transform, $"{id}-grapple-{g}", new Vector3(gx, gy, gz));
            }

            Vector3 updraftPos = new Vector3(center.x + radius * 0.35f, EvaluateIslandHeight(isl, center.x + radius * 0.35f, center.z - 10f), center.z - 10f);
            Updrafts.Add(new WindUpdraftData { Position = updraftPos, Radius = 6.0f, Height = peak + 10f, LiftStrength = 17f });

            if (style == IslandStyle.Windmill)
            {
                SpawnWindmill(root.transform, new Vector3(center.x + 10f, EvaluateIslandHeight(isl, center.x + 10f, center.z - 8f), center.z - 8f));
            }

            Vector3 chestPos = new Vector3(center.x - 14f, EvaluateIslandHeight(isl, center.x - 14f, center.z + 10f), center.z + 10f);
            SpawnChest(root.transform, $"{id}-chest", chestPos, 150 + Islands.Count * 30, $"{displayName} Relic");

            Islands.Add(isl);
        }

        private void BuildPirateWatchtower(Vector3 pos, int idx)
        {
            GameObject tower = new GameObject($"PirateWatchtower_{idx}");
            tower.transform.SetParent(transform, false);
            tower.transform.position = pos;

            CreatePrimitiveBlock(tower.transform, "Deck", new Vector3(0f, 9.65f, 0f), new Vector3(12.2f, 1.1f, 12.2f), ArtPalette.HullCedar);
            Vector2[] legs = { new Vector2(-4.5f, -4.5f), new Vector2(4.5f, -4.5f), new Vector2(-4.5f, 4.5f), new Vector2(4.5f, 4.5f) };
            for (int i = 0; i < legs.Length; i++)
            {
                CreatePrimitiveBlock(tower.transform, $"Stilt_{i}", new Vector3(legs[i].x, 4f, legs[i].y), new Vector3(0.95f, 16f, 0.95f), ArtPalette.HullKeel);
            }

            SpawnGrappleAnchor(tower.transform, $"watchtower-grapple-{idx}", new Vector3(pos.x + 5.6f, 12.8f, pos.z - 5.2f));
            SpawnChest(tower.transform, $"watchtower-chest-{idx}", new Vector3(pos.x - 2.2f, 10.2f, pos.z + 2.2f), 240, "Pirate Hoard");
        }

        private void SpawnWindBeacon(Transform parent, Vector3 worldPos)
        {
            GameObject shrine = new GameObject("WindBeaconShrine");
            shrine.transform.SetParent(parent, false);
            shrine.transform.position = worldPos;
            CreatePrimitiveBlock(shrine.transform, "Plinth", new Vector3(0f, 0.55f, 0f), new Vector3(5.2f, 1.1f, 5.2f), ArtPalette.SailCream);
            CreatePrimitiveBlock(shrine.transform, "Pillar", new Vector3(0f, 2.8f, 0f), new Vector3(2.2f, 3.8f, 2.2f), ArtPalette.SailCream);
            Transform crystal = CreatePrimitiveBlock(shrine.transform, "Crystal", new Vector3(0f, 6.2f, 0f), new Vector3(1.4f, 2.0f, 1.4f), ArtPalette.SurgeGold);
            _beaconCrystals.Add(crystal);
        }

        private void SpawnGrappleAnchor(Transform parent, string id, Vector3 worldPos)
        {
            GameObject go = new GameObject($"GrappleAnchor_{id}");
            go.transform.SetParent(parent, false);
            go.transform.position = worldPos;
            Transform ring = CreatePrimitiveBlock(go.transform, "GoldRing", Vector3.zero, new Vector3(1.5f, 1.5f, 0.35f), ArtPalette.SurgeGold);
            GrappleAnchors.Add(new GrappleAnchorData { Id = id, Position = worldPos, RingTransform = ring });
        }

        private void SpawnWindmill(Transform parent, Vector3 worldPos)
        {
            GameObject wm = new GameObject("Windmill");
            wm.transform.SetParent(parent, false);
            wm.transform.position = worldPos;
            CreatePrimitiveBlock(wm.transform, "Tower", new Vector3(0f, 6.5f, 0f), new Vector3(4.4f, 13.5f, 4.4f), ArtPalette.SailCream);
            CreatePrimitiveBlock(wm.transform, "Roof", new Vector3(0f, 14.2f, 0f), new Vector3(5.2f, 2.2f, 5.2f), ArtPalette.SailCrimson);

            GameObject rotor = new GameObject("Rotor");
            rotor.transform.SetParent(wm.transform, false);
            rotor.transform.localPosition = new Vector3(0f, 11.4f, 2.45f);
            CreatePrimitiveBlock(rotor.transform, "BladeA", Vector3.zero, new Vector3(1.4f, 11.5f, 0.18f), ArtPalette.SailCream);
            CreatePrimitiveBlock(rotor.transform, "BladeB", Vector3.zero, new Vector3(11.5f, 1.4f, 0.18f), ArtPalette.SailCream);
            _windmillRotors.Add(rotor.transform);
        }

        private void SpawnChest(Transform parent, string id, Vector3 worldPos, int gold, string label)
        {
            GameObject chest = new GameObject($"Chest_{id}");
            chest.transform.SetParent(parent, false);
            chest.transform.position = worldPos;
            CreatePrimitiveBlock(chest.transform, "Body", new Vector3(0f, 0.5f, 0f), new Vector3(1.8f, 1.0f, 1.2f), ArtPalette.HullCedar);
            Transform lid = CreatePrimitiveBlock(chest.transform, "Lid", new Vector3(0f, 1.15f, 0f), new Vector3(1.85f, 0.42f, 1.25f), ArtPalette.SailCrimson);
            Chests.Add(new TreasureChestData { Id = id, Position = worldPos, RewardGold = gold, RewardLabel = label, LidPivot = lid });
        }

        private Transform CreatePrimitiveBlock(Transform parent, string name, Vector3 localPos, Vector3 scale, Color color)
        {
            GameObject go = GameObject.CreatePrimitive(PrimitiveType.Cube);
            go.name = name;
            go.transform.SetParent(parent, false);
            go.transform.localPosition = localPos;
            go.transform.localScale = scale;

            MeshFilter mf = go.GetComponent<MeshFilter>();
            Mesh copy = Instantiate(mf.sharedMesh);
            Color[] cols = new Color[copy.vertexCount];
            for (int i = 0; i < cols.Length; i++) cols[i] = color;
            copy.colors = cols;
            mf.sharedMesh = copy;

            MeshRenderer mr = go.GetComponent<MeshRenderer>();
            if (_toonMat != null) mr.sharedMaterial = _toonMat;
            return go.transform;
        }

        public static Mesh BuildTerrainMesh(IslandDefinition isl)
        {
            const int segs = 38;
            int ring = segs + 1;
            float extent = (isl.Radius + 10f) * 2f;
            float half = extent * 0.5f;

            Vector3[] gridVerts = new Vector3[ring * ring];
            for (int z = 0; z < ring; z++)
            {
                float wz = isl.Center.z + (z / (float)segs) * extent - half;
                for (int x = 0; x < ring; x++)
                {
                    float wx = isl.Center.x + (x / (float)segs) * extent - half;
                    float wy = EvaluateIslandHeight(isl, wx, wz);
                    gridVerts[z * ring + x] = new Vector3(wx, wy, wz);
                }
            }

            int triCount = segs * segs * 6;
            Vector3[] flatVerts = new Vector3[triCount];
            Color[] colors = new Color[triCount];
            int[] tris = new int[triCount];

            int idx = 0;
            for (int z = 0; z < segs; z++)
            {
                for (int x = 0; x < segs; x++)
                {
                    Vector3 bl = gridVerts[z * ring + x];
                    Vector3 br = gridVerts[z * ring + x + 1];
                    Vector3 tl = gridVerts[(z + 1) * ring + x];
                    Vector3 tr = gridVerts[(z + 1) * ring + x + 1];

                    EmitTri(flatVerts, colors, tris, ref idx, bl, tl, br, isl.Style);
                    EmitTri(flatVerts, colors, tris, ref idx, br, tl, tr, isl.Style);
                }
            }

            Mesh mesh = new Mesh { name = $"WindWake_Island_{isl.Id}" };
            mesh.SetVertices(flatVerts);
            mesh.SetColors(colors);
            mesh.SetTriangles(tris, 0);
            mesh.RecalculateNormals();
            mesh.RecalculateBounds();
            return mesh;
        }

        private static void EmitTri(Vector3[] verts, Color[] cols, int[] tris, ref int idx, Vector3 a, Vector3 b, Vector3 c, IslandStyle style)
        {
            Vector3 n = Vector3.Cross(b - a, c - a).normalized;
            float avgY = (a.y + b.y + c.y) / 3f;
            Color col = avgY < 2.5f
                ? new Color(0.949f, 0.827f, 0.533f, 1f) // Warm sand
                : (n.y < 0.72f
                    ? (style == IslandStyle.Basalt || style == IslandStyle.Citadel ? new Color(0.26f, 0.30f, 0.36f, 1f) : new Color(0.41f, 0.48f, 0.55f, 1f))
                    : (avgY > 12f ? new Color(0.278f, 0.741f, 0.380f, 1f) : new Color(0.173f, 0.604f, 0.294f, 1f)));

            verts[idx] = a; cols[idx] = col; tris[idx] = idx; idx++;
            verts[idx] = b; cols[idx] = col; tris[idx] = idx; idx++;
            verts[idx] = c; cols[idx] = col; tris[idx] = idx; idx++;
        }
    }
}
