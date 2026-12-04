using UnityEngine;
using UnityEngine.Rendering;
using UnityEngine.UIElements;
using WindWake.Core.Audio;
using WindWake.Core.Config;
using WindWake.Core.Input;
using WindWake.Core.State;
using WindWake.Sailing.Boat;
using WindWake.Sailing.CameraRig;
using WindWake.Sailing.Wind;
using WindWake.UI.HUD;
using WindWake.World.Ocean;

namespace WindWake.Bootstrap
{
    /// <summary>
    /// Zero-asset runtime orchestrator for Milestone 1 (Stylized Ocean & Sailing Toy).
    /// Attach to an empty GameObject (or invoke via menu: WindWake -> Setup Milestone 1) and press Play
    /// to spawn the complete Gerstner ocean, stylized sky & sun lighting, procedural boat, wind streaks,
    /// speed-reactive camera, procedural audio, buoyant sea markers, and UI Toolkit wind HUD.
    /// </summary>
    public sealed class Milestone1Bootstrap : MonoBehaviour
    {
        [Header("Optional ScriptableObject Configs (Auto-Created If Empty)")]
        [SerializeField] private OceanConfig oceanConfig;
        [SerializeField] private BoatConfig boatConfig;

        [Header("Scene Marker Buoys")]
        [SerializeField] private int seaBuoyRingCount = 12;
        [SerializeField] private float seaBuoyRingRadius = 110f;

        private bool _built;

        private void Start()
        {
            BuildPlayableToy();
        }

        public void BuildPlayableToy()
        {
            if (_built) return;
            _built = true;

            if (oceanConfig == null) oceanConfig = OceanConfig.CreateRuntimeDefault();
            if (boatConfig == null) boatConfig = BoatConfig.CreateRuntimeDefault();

            SetupAtmosphereAndLighting();

            // 1. Core services
            GameObject coreRoot = new GameObject("WindWake_Core");
            coreRoot.AddComponent<GameStateManager>();
            SailingInputReader inputReader = coreRoot.AddComponent<SailingInputReader>();
            ProceduralSeaAudio seaAudio = coreRoot.AddComponent<ProceduralSeaAudio>();

            // 2. Wind & Ocean wave authority
            GameObject worldRoot = new GameObject("WindWake_World");
            OceanWaveSampler waveSampler = worldRoot.AddComponent<OceanWaveSampler>();
            waveSampler.Config = oceanConfig;

            WindSystem windSystem = worldRoot.AddComponent<WindSystem>();
            windSystem.Initialize(inputReader);

            // 3. Procedural Boat
            Material toonMat = CreateMaterial("WindWake/ToonLit", "WindWake_ToonLit_Mat");
            Material sailMat = CreateMaterial("WindWake/SailCloth", "WindWake_SailCloth_Mat");
            BoatController boat = SpawnProceduralBoat(boatConfig, inputReader, windSystem, waveSampler, seaAudio, toonMat, sailMat);

            // 4. Infinite Gerstner Ocean Surface
            GameObject oceanGo = new GameObject("WindWake_InfiniteOcean");
            oceanGo.transform.SetParent(worldRoot.transform, false);
            InfiniteOceanGrid oceanGrid = oceanGo.AddComponent<InfiniteOceanGrid>();
            Material oceanMat = CreateMaterial("WindWake/StylizedOcean", "WindWake_StylizedOcean_Mat");
            oceanGrid.Initialize(oceanConfig, boat.transform, oceanMat);

            // 5. Stylized Wind Streaks following the boat
            GameObject streaksGo = new GameObject("WindWake_WindStreaks");
            streaksGo.transform.SetParent(worldRoot.transform, false);
            WindStreakParticles windStreaks = streaksGo.AddComponent<WindStreakParticles>();
            windStreaks.Initialize(windSystem, boat.transform);

            // 6. Floating Sea-Buoy Slalom Markers for immediate speed & wave-hop reference
            SpawnBuoyRing(worldRoot.transform, waveSampler, toonMat);

            // 7. Speed-Reactive Sailing Camera
            Camera mainCam = EnsureMainCamera();
            SailingCameraRig camRig = mainCam.GetComponent<SailingCameraRig>() ?? mainCam.gameObject.AddComponent<SailingCameraRig>();
            camRig.Initialize(boat, inputReader, waveSampler);

            // 8. Nautical UI Toolkit HUD
            GameObject hudGo = new GameObject("WindWake_SailingHUD");
            hudGo.AddComponent<UIDocument>();
            SailingHudController hud = hudGo.AddComponent<SailingHudController>();
            hud.Initialize(boat, windSystem, mainCam.transform);
        }

        private void SetupAtmosphereAndLighting()
        {
            // Warm directional key sun angled across the play axis (per scene-lighting floor)
            Light sun = FindFirstObjectByType<Light>();
            if (sun == null || sun.type != LightType.Directional)
            {
                GameObject sunGo = new GameObject("WindWake_SunLight");
                sun = sunGo.AddComponent<Light>();
                sun.type = LightType.Directional;
            }

            sun.color = ArtPalette.SunWarm;
            sun.intensity = 1.22f;
            sun.shadows = LightShadows.Soft;
            sun.transform.rotation = Quaternion.Euler(42f, -35f, 0f);

            // Gradient environment lighting keeps cel-shaded shadow sides vibrant cobalt, never flat gray
            RenderSettings.ambientMode = AmbientMode.Trilight;
            RenderSettings.ambientSkyColor = ArtPalette.SkyZenith * 0.72f;
            RenderSettings.ambientEquatorColor = ArtPalette.SkyHorizon * 0.55f;
            RenderSettings.ambientGroundColor = ArtPalette.ShadowCobalt * 0.65f;

            // Stylized gradient skybox
            Shader skyShader = Shader.Find("WindWake/StylizedSky");
            if (skyShader != null)
            {
                Material skyMat = new Material(skyShader) { name = "WindWake_StylizedSky_Mat" };
                skyMat.SetColor("_ZenithColor", ArtPalette.SkyZenith);
                skyMat.SetColor("_HorizonColor", ArtPalette.SkyHorizon);
                skyMat.SetColor("_GroundColor", ArtPalette.SkyGround);
                skyMat.SetColor("_SunColor", ArtPalette.SunWarm);
                RenderSettings.skybox = skyMat;
            }

            // Palette-tinted horizon fog melts the ocean skirt seamlessly into the sky
            RenderSettings.fog = true;
            RenderSettings.fogMode = FogMode.Linear;
            RenderSettings.fogColor = ArtPalette.FogTint;
            RenderSettings.fogStartDistance = 240f;
            RenderSettings.fogEndDistance = 640f;
        }

        private static BoatController SpawnProceduralBoat(
            BoatConfig cfg,
            SailingInputReader input,
            WindSystem wind,
            OceanWaveSampler ocean,
            ProceduralSeaAudio audio,
            Material toonMat,
            Material sailMat)
        {
            GameObject boatGo = new GameObject("WindWake_Boat");
            boatGo.transform.position = new Vector3(0f, 1.0f, 0f);

            BoxCollider hullCollider = boatGo.AddComponent<BoxCollider>();
            hullCollider.center = new Vector3(0f, 0.2f, 0.25f);
            hullCollider.size = new Vector3(2.1f, 1.15f, 4.9f);

            // Hull mesh child
            CreateMeshChild(boatGo.transform, "HullVisual", BoatMeshBuilder.BuildHullMesh(), toonMat, Vector3.zero);

            // Articulated Rudder
            GameObject rudderPivot = new GameObject("RudderPivot");
            rudderPivot.transform.SetParent(boatGo.transform, false);
            rudderPivot.transform.localPosition = new Vector3(0f, 0.32f, -2.28f);
            CreateMeshChild(rudderPivot.transform, "RudderVisual", BoatMeshBuilder.BuildRudderMesh(), toonMat, Vector3.zero);

            // Rotating Mast, Yardarm & Billowing Sail
            GameObject mastPivot = new GameObject("MastPivot");
            mastPivot.transform.SetParent(boatGo.transform, false);
            mastPivot.transform.localPosition = new Vector3(0f, 0.45f, 0.35f);
            CreateMeshChild(mastPivot.transform, "MastVisual", BoatMeshBuilder.BuildMastAndYardarmMesh(), toonMat, Vector3.zero);
            MeshRenderer sailRenderer = CreateMeshChild(mastPivot.transform, "SailVisual", BoatMeshBuilder.BuildSailMesh(), sailMat, Vector3.zero);

            // Downwind Masthead Pennant
            GameObject pennantPivot = new GameObject("PennantPivot");
            pennantPivot.transform.SetParent(boatGo.transform, false);
            pennantPivot.transform.localPosition = new Vector3(0f, 5.15f, 0.35f);
            CreateMeshChild(pennantPivot.transform, "PennantVisual", BoatMeshBuilder.BuildPennantMesh(), toonMat, Vector3.zero);

            // Foam Wake Ribbons
            BoatWakeEffect wake = boatGo.AddComponent<BoatWakeEffect>();
            wake.Initialize();

            // Boat Controller
            BoatController controller = boatGo.AddComponent<BoatController>();
            controller.Initialize(
                cfg,
                input,
                wind,
                ocean,
                audio,
                rudderPivot.transform,
                mastPivot.transform,
                pennantPivot.transform,
                sailRenderer,
                wake);

            return controller;
        }

        private void SpawnBuoyRing(Transform parent, OceanWaveSampler ocean, Material toonMat)
        {
            GameObject ringRoot = new GameObject("SeaBuoyMarkers");
            ringRoot.transform.SetParent(parent, false);

            Mesh buoyMesh = BuildBuoyMesh();
            int count = Mathf.Clamp(seaBuoyRingCount, 4, 24);
            for (int i = 0; i < count; i++)
            {
                float angle = (i / (float)count) * Mathf.PI * 2f;
                float radius = seaBuoyRingRadius * (i % 2 == 0 ? 1.0f : 0.62f);
                Vector3 pos = new Vector3(Mathf.Cos(angle) * radius, 0f, Mathf.Sin(angle) * radius);

                GameObject buoyGo = new GameObject($"SeaBuoy_{i:00}");
                buoyGo.transform.SetParent(ringRoot.transform, false);
                buoyGo.transform.position = pos;

                MeshFilter mf = buoyGo.AddComponent<MeshFilter>();
                mf.sharedMesh = buoyMesh;
                MeshRenderer mr = buoyGo.AddComponent<MeshRenderer>();
                mr.sharedMaterial = toonMat;

                OceanBuoy buoy = buoyGo.AddComponent<OceanBuoy>();
                buoy.Initialize(ocean, 0.15f);
            }
        }

        private static Mesh BuildBuoyMesh()
        {
            // Simple crisp procedural nautical beacon post with crimson/gold stripes
            GameObject temp = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
            Mesh source = temp.GetComponent<MeshFilter>().sharedMesh;
            Mesh copy = Object.Instantiate(source);
            copy.name = "WindWake_SeaBuoyMesh";
            Object.Destroy(temp);

            Vector3[] verts = copy.vertices;
            Color[] colors = new Color[verts.Length];
            for (int i = 0; i < verts.Length; i++)
            {
                Vector3 v = verts[i];
                // Taper top into a classic sea beacon silhouette
                float t = (v.y + 1f) * 0.5f; // 0..1
                float radiusScale = Mathf.Lerp(1.1f, 0.38f, t);
                verts[i] = new Vector3(v.x * radiusScale * 0.9f, (v.y + 0.6f) * 2.2f, v.z * radiusScale * 0.9f);
                colors[i] = t > 0.72f ? ArtPalette.SurgeGold : (t > 0.38f ? ArtPalette.SailCrimson : ArtPalette.SailCream);
            }

            copy.vertices = verts;
            copy.colors = colors;
            copy.RecalculateNormals();
            copy.RecalculateBounds();
            return copy;
        }

        private static MeshRenderer CreateMeshChild(Transform parent, string name, Mesh mesh, Material mat, Vector3 localPos)
        {
            GameObject go = new GameObject(name);
            go.transform.SetParent(parent, false);
            go.transform.localPosition = localPos;

            MeshFilter mf = go.AddComponent<MeshFilter>();
            mf.sharedMesh = mesh;
            MeshRenderer mr = go.AddComponent<MeshRenderer>();
            mr.sharedMaterial = mat;
            return mr;
        }

        private static Material CreateMaterial(string shaderName, string matName)
        {
            Shader shader = Shader.Find(shaderName)
                         ?? Shader.Find("Universal Render Pipeline/Lit")
                         ?? Shader.Find("Standard");
            return new Material(shader) { name = matName };
        }

        private static Camera EnsureMainCamera()
        {
            Camera cam = Camera.main;
            if (cam == null)
            {
                GameObject camGo = new GameObject("Main Camera");
                camGo.tag = "MainCamera";
                cam = camGo.AddComponent<Camera>();
                camGo.AddComponent<AudioListener>();
            }

            cam.farClipPlane = 950f;
            cam.nearClipPlane = 0.2f;
            return cam;
        }
    }
}
