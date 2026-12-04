using System.Collections.Generic;
using UnityEngine;
using WindWake.World.Encounters;

namespace WindWake.World.Islands
{
    /// <summary>
    /// Builds the monumental, human-scale Windfall Harbor Mediterranean coastal town:
    /// - 5 two-story stucco townhouses with deep hillside retaining foundations & glowing windows
    /// - Towering 27m rotating Great Windmill & Lighthouse
    /// - Ornate Stone Town Square Fountain with animated turquoise basin
    /// - Grand Covered Harbor Market Pavilion
    /// - 5 sleek stylized villagers (with animated strolling patrols around Windfall Plaza)
    /// - Smashable terracotta Clay Pots lining the cobblestone walkways
    /// </summary>
    public sealed class WindfallHarborBuilder : MonoBehaviour
    {
        private struct VillagerAgent
        {
            public Transform Root;
            public Transform LeftLeg;
            public Transform RightLeg;
            public Transform LeftArm;
            public Transform RightArm;
            public Vector3 BasePos;
            public float PatrolRadius;
            public float PatrolSpeed;
            public float Phase;
        }

        private readonly List<VillagerAgent> _villagers = new List<VillagerAgent>();
        private Transform _windmillRotor;
        private Transform _fountainWater;
        private IslandDefinition _harborIsland;

        private Material _stuccoMat;
        private Material _stoneMat;
        private Material _timberMat;
        private Material _roofRedMat;
        private Material _roofBlueMat;
        private Material _windowGlowMat;
        private Material _waterMat;
        private Material _goldMat;
        private Material _potMat;

        public void BuildWindfallHarbor(IslandDefinition harborIsland)
        {
            _harborIsland = harborIsland;
            CreateMaterials();

            // 1. Ornate Town Square Fountain at (0, y, 62)
            float fountainY = ProceduralIslandGenerator.EvaluateIslandHeight(harborIsland, 0f, 62f);
            BuildFountain(new Vector3(0f, fountainY, 62f));

            // 2. Five two-story stucco townhouses with deep hillside retaining foundations
            BuildTownhouse("Townhouse_W1", harborIsland, -21f, 58f, 60f, true, 1.0f);
            BuildTownhouse("Townhouse_E1", harborIsland, 21f, 58f, -60f, false, 1.02f);
            BuildTownhouse("Townhouse_W2", harborIsland, -25f, 82f, 38f, false, 0.96f);
            BuildTownhouse("Townhouse_E2", harborIsland, 24f, 84f, -40f, true, 1.0f);
            BuildTownhouse("Townhouse_Upper", harborIsland, -18f, 114f, 20f, true, 0.94f);

            // 3. Towering 27m Rotating Great Windmill & Lighthouse
            float wmY = ProceduralIslandGenerator.EvaluateIslandHeight(harborIsland, 34f, 108f);
            BuildGreatWindmill(new Vector3(34f, wmY, 108f));

            // 4. Grand Covered Harbor Market Pavilion
            float mktY = ProceduralIslandGenerator.EvaluateIslandHeight(harborIsland, -15.5f, 45.5f);
            BuildMarketPavilion(new Vector3(-15.5f, mktY, 45.5f));

            // 5. Five sleek stylized villagers (matching heroic adventurer proportions)
            SpawnVillager("Elder Maren", new Color(0.12f, 0.25f, 0.48f), new Color(0.91f, 0.72f, 0.22f), new Vector3(-1.35f, 1.25f, 37.8f), 135f, 1.04f, 0f, 0f);
            SpawnVillager("Captain Brine", new Color(0.61f, 0.17f, 0.17f), new Color(1.0f, 0.82f, 0.28f), new Vector3(-12f, ProceduralIslandGenerator.EvaluateIslandHeight(harborIsland, -12f, 53f), 53f), 30f, 1.05f, 3.2f, 0.38f);
            SpawnVillager("Scholar Tessa", new Color(0.17f, 0.48f, 0.47f), new Color(1.0f, 0.96f, 0.86f), new Vector3(0f, fountainY, 62f), 0f, 0.96f, 7.6f, 0.24f);
            SpawnVillager("Pip the Lookout", new Color(0.18f, 0.62f, 0.27f), new Color(1.0f, 0.62f, 0.11f), new Vector3(24f, ProceduralIslandGenerator.EvaluateIslandHeight(harborIsland, 24f, 98f), 98f), -125f, 0.80f, 2.8f, 0.52f);
            SpawnVillager("Fisherman Otto", new Color(0.23f, 0.43f, 0.65f), new Color(0.90f, 0.49f, 0.13f), new Vector3(16f, ProceduralIslandGenerator.EvaluateIslandHeight(harborIsland, 16f, 44f), 44f), -150f, 1.02f, 0f, 0f);

            // 6. Terracotta smashable Clay Pots around Windfall Town Square
            Vector2[] potCoords =
            {
                new Vector2(-6.2f, 46.5f), new Vector2(-7.3f, 47.4f),
                new Vector2(5.8f, 46.5f), new Vector2(-11.5f, 56f),
                new Vector2(11.8f, 57f), new Vector2(9.4f, 67f),
                new Vector2(-6.0f, 74f), new Vector2(-14.5f, 62f)
            };
            for (int i = 0; i < potCoords.Length; i++)
            {
                float py = ProceduralIslandGenerator.EvaluateIslandHeight(harborIsland, potCoords[i].x, potCoords[i].y);
                SpawnClayPot(new Vector3(potCoords[i].x, py, potCoords[i].y), i);
            }
        }

        private void Update()
        {
            float t = Time.time;
            float dt = Time.deltaTime;

            if (_windmillRotor != null)
            {
                _windmillRotor.Rotate(0f, 0f, -30f * dt, Space.Self);
            }
            if (_fountainWater != null)
            {
                Vector3 p = _fountainWater.localPosition;
                p.y = 1.02f + Mathf.Sin(t * 3.4f) * 0.04f;
                _fountainWater.localPosition = p;
            }

            if (_harborIsland == null) return;
            for (int i = 0; i < _villagers.Count; i++)
            {
                VillagerAgent v = _villagers[i];
                if (v.Root == null) continue;
                if (v.PatrolRadius > 0.1f)
                {
                    float ang = t * v.PatrolSpeed + v.Phase;
                    float nx = v.BasePos.x + Mathf.Cos(ang) * v.PatrolRadius;
                    float nz = v.BasePos.z + Mathf.Sin(ang) * v.PatrolRadius;
                    float ny = ProceduralIslandGenerator.EvaluateIslandHeight(_harborIsland, nx, nz);
                    v.Root.position = new Vector3(nx, ny, nz);
                    v.Root.rotation = Quaternion.Euler(0f, Mathf.Atan2(-Mathf.Sin(ang), Mathf.Cos(ang)) * Mathf.Rad2Deg, 0f);

                    float stride = Mathf.Sin(t * 5.2f + v.Phase) * 24f;
                    v.LeftLeg.localRotation = Quaternion.Euler(stride, 0f, 0f);
                    v.RightLeg.localRotation = Quaternion.Euler(-stride, 0f, 0f);
                    v.LeftArm.localRotation = Quaternion.Euler(-stride * 0.6f, 0f, 0f);
                    v.RightArm.localRotation = Quaternion.Euler(stride * 0.6f, 0f, 0f);
                }
            }
        }

        private void CreateMaterials()
        {
            Shader urpLit = Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard");
            _stuccoMat = MakeLit(urpLit, new Color(0.95f, 0.91f, 0.84f), 0.12f, 0f);
            _stoneMat = MakeLit(urpLit, new Color(0.64f, 0.62f, 0.57f), 0.08f, 0f);
            _timberMat = MakeLit(urpLit, new Color(0.52f, 0.34f, 0.20f), 0.18f, 0f);
            _roofRedMat = MakeLit(urpLit, new Color(0.78f, 0.32f, 0.22f), 0.25f, 0f);
            _roofBlueMat = MakeLit(urpLit, new Color(0.17f, 0.44f, 0.66f), 0.25f, 0f);
            _goldMat = MakeLit(urpLit, new Color(0.96f, 0.77f, 0.26f), 0.72f, 0.75f);
            _potMat = MakeLit(urpLit, new Color(0.79f, 0.42f, 0.24f), 0.35f, 0f);

            _windowGlowMat = MakeLit(urpLit, new Color(1f, 0.90f, 0.60f), 0.6f, 0f);
            _windowGlowMat.EnableKeyword("_EMISSION");
            _windowGlowMat.SetColor("_EmissionColor", new Color(1.6f, 1.15f, 0.42f));

            _waterMat = MakeLit(urpLit, new Color(0.20f, 0.85f, 0.88f), 0.82f, 0.1f);
            _waterMat.EnableKeyword("_EMISSION");
            _waterMat.SetColor("_EmissionColor", new Color(0.08f, 0.42f, 0.48f));
        }

        private static Material MakeLit(Shader shader, Color col, float smoothness, float metallic)
        {
            Material m = new Material(shader);
            if (m.HasProperty("_BaseColor")) m.SetColor("_BaseColor", col);
            else m.color = col;
            if (m.HasProperty("_Smoothness")) m.SetFloat("_Smoothness", smoothness);
            if (m.HasProperty("_Metallic")) m.SetFloat("_Metallic", metallic);
            return m;
        }

        private void BuildTownhouse(string objName, IslandDefinition isl, float x, float z, float yawDeg, bool redRoof, float scale)
        {
            float y = ProceduralIslandGenerator.EvaluateIslandHeight(isl, x, z);
            GameObject root = new GameObject(objName);
            root.transform.SetParent(transform, false);
            root.transform.position = new Vector3(x, y, z);
            root.transform.rotation = Quaternion.Euler(0f, yawDeg, 0f);
            root.transform.localScale = Vector3.one * scale;

            Material roofMat = redRoof ? _roofRedMat : _roofBlueMat;
            // Deep stone retaining wall sinks -8.7m into hillside slopes
            MakePart(root.transform, PrimitiveType.Cube, "Foundation", new Vector3(0f, -3.7f, 0f), new Vector3(9.6f, 10.0f, 7.8f), _stoneMat, true);
            MakePart(root.transform, PrimitiveType.Cube, "Body", new Vector3(0f, 4.2f, 0f), new Vector3(9.0f, 6.2f, 7.2f), _stuccoMat, true);
            MakePart(root.transform, PrimitiveType.Cube, "MidBeam", new Vector3(0f, 4.35f, 0f), new Vector3(9.35f, 0.36f, 7.55f), _timberMat, false);

            Transform rL = MakePart(root.transform, PrimitiveType.Cube, "RoofL", new Vector3(0f, 8.75f, -1.95f), new Vector3(10.4f, 0.36f, 5.1f), roofMat, false);
            rL.localRotation = Quaternion.Euler(32f, 0f, 0f);
            Transform rR = MakePart(root.transform, PrimitiveType.Cube, "RoofR", new Vector3(0f, 8.75f, 1.95f), new Vector3(10.4f, 0.36f, 5.1f), roofMat, false);
            rR.localRotation = Quaternion.Euler(-32f, 0f, 0f);
            MakePart(root.transform, PrimitiveType.Cube, "Chimney", new Vector3(2.9f, 9.6f, -1.5f), new Vector3(1.35f, 4.8f, 1.35f), _stoneMat, false);
            MakePart(root.transform, PrimitiveType.Cube, "Door", new Vector3(0f, 2.65f, 3.62f), new Vector3(2.1f, 3.0f, 0.45f), _timberMat, false);

            // Glowing upper-story windows
            MakePart(root.transform, PrimitiveType.Cube, "WinL", new Vector3(-2.4f, 5.8f, 3.64f), new Vector3(1.1f, 1.3f, 0.16f), _windowGlowMat, false);
            MakePart(root.transform, PrimitiveType.Cube, "WinR", new Vector3(2.4f, 5.8f, 3.64f), new Vector3(1.1f, 1.3f, 0.16f), _windowGlowMat, false);
        }

        private void BuildGreatWindmill(Vector3 worldPos)
        {
            GameObject root = new GameObject("GreatWindfallWindmill");
            root.transform.SetParent(transform, false);
            root.transform.position = worldPos;
            root.transform.rotation = Quaternion.Euler(0f, -20f, 0f);

            MakePart(root.transform, PrimitiveType.Cylinder, "StoneBase", new Vector3(0f, 1.5f, 0f), new Vector3(11.4f, 4.5f, 11.4f), _stoneMat, true);
            MakePart(root.transform, PrimitiveType.Cylinder, "Shaft", new Vector3(0f, 12.0f, 0f), new Vector3(8.6f, 7.0f, 8.6f), _stuccoMat, true);
            MakePart(root.transform, PrimitiveType.Cylinder, "Balcony", new Vector3(0f, 15.8f, 0f), new Vector3(10.6f, 0.3f, 10.6f), _timberMat, true);
            MakePart(root.transform, PrimitiveType.Cylinder, "LanternCore", new Vector3(0f, 20.1f, 0f), new Vector3(4.6f, 1.4f, 4.6f), _windowGlowMat, false);
            MakePart(root.transform, PrimitiveType.Cylinder, "SpireCap", new Vector3(0f, 23.4f, 0f), new Vector3(6.8f, 2.2f, 6.8f), _roofBlueMat, false);

            GameObject rotor = new GameObject("WindmillRotor");
            rotor.transform.SetParent(root.transform, false);
            rotor.transform.localPosition = new Vector3(0f, 16.6f, -4.5f);
            _windmillRotor = rotor.transform;

            for (int i = 0; i < 4; i++)
            {
                GameObject blade = new GameObject($"Blade_{i}");
                blade.transform.SetParent(rotor.transform, false);
                blade.transform.localRotation = Quaternion.Euler(0f, 0f, i * 90f);
                MakePart(blade.transform, PrimitiveType.Cube, "Spar", new Vector3(0f, 5.9f, 0f), new Vector3(0.32f, 11.5f, 0.28f), _timberMat, false);
                MakePart(blade.transform, PrimitiveType.Cube, "Sail", new Vector3(1.28f, 6.8f, 0.08f), new Vector3(2.45f, 9.2f, 0.08f), _stuccoMat, false);
            }
        }

        private void BuildFountain(Vector3 worldPos)
        {
            GameObject root = new GameObject("WindfallTownFountain");
            root.transform.SetParent(transform, false);
            root.transform.position = worldPos;

            MakePart(root.transform, PrimitiveType.Cylinder, "OuterBasin", new Vector3(0f, 0.55f, 0f), new Vector3(9.0f, 0.58f, 9.0f), _stoneMat, true);
            _fountainWater = MakePart(root.transform, PrimitiveType.Cylinder, "WaterSurface", new Vector3(0f, 1.02f, 0f), new Vector3(7.7f, 0.12f, 7.7f), _waterMat, false);
            MakePart(root.transform, PrimitiveType.Cylinder, "Pedestal", new Vector3(0f, 1.95f, 0f), new Vector3(2.2f, 1.6f, 2.2f), _stoneMat, true);
            MakePart(root.transform, PrimitiveType.Cylinder, "UpperBowl", new Vector3(0f, 3.5f, 0f), new Vector3(3.8f, 0.38f, 3.8f), _stoneMat, false);
            MakePart(root.transform, PrimitiveType.Cube, "CrestFinial", new Vector3(0f, 4.9f, 0f), new Vector3(0.85f, 1.15f, 0.85f), _goldMat, false);
        }

        private void BuildMarketPavilion(Vector3 worldPos)
        {
            GameObject root = new GameObject("HarborMarketPavilion");
            root.transform.SetParent(transform, false);
            root.transform.position = worldPos;
            root.transform.rotation = Quaternion.Euler(0f, 18f, 0f);

            MakePart(root.transform, PrimitiveType.Cube, "Deck", new Vector3(0f, 0.2f, 0f), new Vector3(9.2f, 1.4f, 5.8f), _stoneMat, true);
            MakePart(root.transform, PrimitiveType.Cube, "Canopy", new Vector3(0f, 5.45f, 0f), new Vector3(10.2f, 0.28f, 6.8f), _roofRedMat, false);
            MakePart(root.transform, PrimitiveType.Cube, "Counter", new Vector3(0f, 1.55f, -0.5f), new Vector3(6.8f, 1.3f, 1.5f), _timberMat, true);
            MakePart(root.transform, PrimitiveType.Sphere, "LanternL", new Vector3(-2.8f, 4.65f, 2.35f), Vector3.one * 0.55f, _windowGlowMat, false);
            MakePart(root.transform, PrimitiveType.Sphere, "LanternR", new Vector3(2.8f, 4.65f, 2.35f), Vector3.one * 0.55f, _windowGlowMat, false);
        }

        private void SpawnVillager(string npcName, Color coatColor, Color accentColor, Vector3 pos, float yawDeg, float heightScale, float patrolRadius, float patrolSpeed)
        {
            Shader urpLit = Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard");
            Material coatMat = MakeLit(urpLit, coatColor, 0.2f, 0f);
            Material accentMat = MakeLit(urpLit, accentColor, 0.25f, 0f);
            Material skinMat = MakeLit(urpLit, new Color(0.94f, 0.76f, 0.60f), 0.3f, 0f);

            GameObject root = new GameObject($"Villager_{npcName}");
            root.transform.SetParent(transform, false);
            root.transform.position = pos;
            root.transform.rotation = Quaternion.Euler(0f, yawDeg, 0f);
            root.transform.localScale = Vector3.one * heightScale;

            Transform legL = new GameObject("LeftLeg").transform;
            legL.SetParent(root.transform, false);
            legL.localPosition = new Vector3(-0.14f, 0.82f, 0f);
            MakePart(legL, PrimitiveType.Capsule, "Mesh", new Vector3(0f, -0.40f, 0f), new Vector3(0.18f, 0.42f, 0.18f), accentMat, false);

            Transform legR = new GameObject("RightLeg").transform;
            legR.SetParent(root.transform, false);
            legR.localPosition = new Vector3(0.14f, 0.82f, 0f);
            MakePart(legR, PrimitiveType.Capsule, "Mesh", new Vector3(0f, -0.40f, 0f), new Vector3(0.18f, 0.42f, 0.18f), accentMat, false);

            MakePart(root.transform, PrimitiveType.Cylinder, "Torso", new Vector3(0f, 1.15f, 0f), new Vector3(0.46f, 0.42f, 0.36f), coatMat, patrolRadius <= 0.1f);
            MakePart(root.transform, PrimitiveType.Sphere, "Head", new Vector3(0f, 1.75f, 0f), new Vector3(0.34f, 0.37f, 0.34f), skinMat, false);
            MakePart(root.transform, PrimitiveType.Cylinder, "HatBrim", new Vector3(0f, 1.89f, 0f), new Vector3(0.58f, 0.04f, 0.58f), accentMat, false);
            MakePart(root.transform, PrimitiveType.Cylinder, "HatCrown", new Vector3(0f, 1.99f, 0f), new Vector3(0.34f, 0.10f, 0.34f), coatMat, false);

            Transform armL = new GameObject("LeftArm").transform;
            armL.SetParent(root.transform, false);
            armL.localPosition = new Vector3(-0.27f, 1.46f, 0f);
            MakePart(armL, PrimitiveType.Capsule, "Mesh", new Vector3(0f, -0.24f, 0f), new Vector3(0.13f, 0.25f, 0.13f), coatMat, false);

            Transform armR = new GameObject("RightArm").transform;
            armR.SetParent(root.transform, false);
            armR.localPosition = new Vector3(0.27f, 1.46f, 0f);
            MakePart(armR, PrimitiveType.Capsule, "Mesh", new Vector3(0f, -0.24f, 0f), new Vector3(0.13f, 0.25f, 0.13f), coatMat, false);

            _villagers.Add(new VillagerAgent
            {
                Root = root.transform,
                LeftLeg = legL,
                RightLeg = legR,
                LeftArm = armL,
                RightArm = armR,
                BasePos = pos,
                PatrolRadius = patrolRadius,
                PatrolSpeed = patrolSpeed,
                Phase = Mathf.Abs(pos.x * 0.37f + pos.z * 0.19f)
            });
        }

        private void SpawnClayPot(Vector3 worldPos, int idx)
        {
            GameObject pot = new GameObject($"ClayPot_{idx}");
            pot.transform.SetParent(transform, false);
            pot.transform.position = worldPos;
            MakePart(pot.transform, PrimitiveType.Sphere, "Belly", new Vector3(0f, 0.48f, 0f), new Vector3(0.92f, 1.05f, 0.92f), _potMat, true);
            MakePart(pot.transform, PrimitiveType.Cylinder, "Neck", new Vector3(0f, 0.96f, 0f), new Vector3(0.56f, 0.18f, 0.56f), _potMat, false);
            BreakableProp prop = pot.AddComponent<BreakableProp>();
            prop.Initialize(BreakablePropKind.ClayPot, 10);
        }

        private static Transform MakePart(Transform parent, PrimitiveType type, string name, Vector3 localPos, Vector3 scale, Material mat, bool keepCollider)
        {
            GameObject go = GameObject.CreatePrimitive(type);
            go.name = name;
            go.transform.SetParent(parent, false);
            go.transform.localPosition = localPos;
            go.transform.localScale = scale;
            if (!keepCollider && go.TryGetComponent(out Collider c)) Destroy(c);
            if (mat != null) go.GetComponent<MeshRenderer>().sharedMaterial = mat;
            return go.transform;
        }
    }
}
