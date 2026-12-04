using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;
using WindWake.Bootstrap;
using WindWake.Sailing.Boat;
using WindWake.World.Ocean;

namespace WindWake.Editor
{
    /// <summary>
    /// One-click Editor menu utility to generate default ScriptableObject tuning assets and
    /// create/save the playable Milestone 1 scene (Assets/_Project/Scenes/MainSea.unity).
    /// </summary>
    public static class Milestone1SceneBootstrap
    {
        private const string ConfigFolder = "Assets/_Project/Core/Config";
        private const string ScenePath = "Assets/_Project/Scenes/MainSea.unity";

        [MenuItem("WindWake/Setup Milestone 1 — Ocean & Sailing Toy", priority = 10)]
        public static void SetupMilestone1Scene()
        {
            EnsureDirectory(ConfigFolder);
            EnsureDirectory(Path.GetDirectoryName(ScenePath));

            OceanConfig oceanConfig = LoadOrCreateAsset<OceanConfig>($"{ConfigFolder}/DefaultOceanConfig.asset");
            BoatConfig boatConfig = LoadOrCreateAsset<BoatConfig>($"{ConfigFolder}/DefaultBoatConfig.asset");

            Scene scene = EditorSceneManager.NewScene(NewSceneSetup.DefaultGameObjects, NewSceneMode.Single);

            GameObject bootstrapGo = new GameObject("WindWake_Milestone1Bootstrap");
            Milestone1Bootstrap bootstrap = bootstrapGo.AddComponent<Milestone1Bootstrap>();

            SerializedObject so = new SerializedObject(bootstrap);
            so.FindProperty("oceanConfig").objectReferenceValue = oceanConfig;
            so.FindProperty("boatConfig").objectReferenceValue = boatConfig;
            so.ApplyModifiedPropertiesWithoutUndo();

            EditorSceneManager.MarkSceneDirty(scene);
            EditorSceneManager.SaveScene(scene, ScenePath);
            AssetDatabase.SaveAssets();

            Selection.activeGameObject = bootstrapGo;
            Debug.Log($"[WindWake] Milestone 1 scene created at '{ScenePath}'. Press Play to sail!");
        }

        [MenuItem("WindWake/Setup Full Great Sea Adventure (7 Islands + Bosses)", priority = 11)]
        public static void SetupFullGreatSeaScene()
        {
            EnsureDirectory(ConfigFolder);
            EnsureDirectory(Path.GetDirectoryName(ScenePath));

            OceanConfig oceanConfig = LoadOrCreateAsset<OceanConfig>($"{ConfigFolder}/DefaultOceanConfig.asset");
            BoatConfig boatConfig = LoadOrCreateAsset<BoatConfig>($"{ConfigFolder}/DefaultBoatConfig.asset");

            Scene scene = EditorSceneManager.NewScene(NewSceneSetup.DefaultGameObjects, NewSceneMode.Single);

            GameObject bootstrapGo = new GameObject("WindWake_GreatSeaAdventure");
            Milestone1Bootstrap baseBootstrap = bootstrapGo.AddComponent<Milestone1Bootstrap>();
            bootstrapGo.AddComponent<GreatSeaAdventureBootstrap>();
            GreatSeaModelLibrary modelLib = bootstrapGo.AddComponent<GreatSeaModelLibrary>();
            BindImportedModels(modelLib);

            SerializedObject so = new SerializedObject(baseBootstrap);
            so.FindProperty("oceanConfig").objectReferenceValue = oceanConfig;
            so.FindProperty("boatConfig").objectReferenceValue = boatConfig;
            so.ApplyModifiedPropertiesWithoutUndo();

            string fullScenePath = "Assets/_Project/Scenes/GreatSea.unity";
            EditorSceneManager.MarkSceneDirty(scene);
            EditorSceneManager.SaveScene(scene, fullScenePath);
            AssetDatabase.SaveAssets();

            Selection.activeGameObject = bootstrapGo;
            Debug.Log($"[WindWake] Full 7-Island Great Sea Adventure scene created at '{fullScenePath}'. Press Play!");
        }

        private static void BindImportedModels(GreatSeaModelLibrary lib)
        {
            const string m = "Assets/_Project/Models";
            lib.SailCrestTexture = AssetDatabase.LoadAssetAtPath<Texture2D>($"{m}/sail-crest.jpg");
            lib.HeroPrefab = AssetDatabase.LoadAssetAtPath<GameObject>($"{m}/hero.glb");
            lib.HeroSwordPrefab = AssetDatabase.LoadAssetAtPath<GameObject>($"{m}/weapons/sword_1handed.gltf");
            lib.HeroShieldPrefab = AssetDatabase.LoadAssetAtPath<GameObject>($"{m}/weapons/shield_badge_color.gltf");
            lib.ElderPrefab = AssetDatabase.LoadAssetAtPath<GameObject>($"{m}/elder.glb");
            lib.EnemyChargerPrefab = AssetDatabase.LoadAssetAtPath<GameObject>($"{m}/enemy_charger.glb");
            lib.EnemyMagePrefab = AssetDatabase.LoadAssetAtPath<GameObject>($"{m}/enemy_mage.glb");
            lib.BossKnightPrefab = AssetDatabase.LoadAssetAtPath<GameObject>($"{m}/boss_knight.glb");
            lib.ChestGoldPrefab = AssetDatabase.LoadAssetAtPath<GameObject>($"{m}/chest_gold.glb");
            lib.ArchPrefab = AssetDatabase.LoadAssetAtPath<GameObject>($"{m}/arch.glb");
            lib.PillarPrefab = AssetDatabase.LoadAssetAtPath<GameObject>($"{m}/pillar.glb");
            lib.TorchPrefab = AssetDatabase.LoadAssetAtPath<GameObject>($"{m}/torch.glb");
            lib.CottageRedPrefab = AssetDatabase.LoadAssetAtPath<GameObject>($"{m}/medieval/home_red.gltf");
            lib.CottageBluePrefab = AssetDatabase.LoadAssetAtPath<GameObject>($"{m}/medieval/home_blue.gltf");
            lib.MarketStallPrefab = AssetDatabase.LoadAssetAtPath<GameObject>($"{m}/medieval/market.gltf");
            lib.LighthouseTowerPrefab = AssetDatabase.LoadAssetAtPath<GameObject>($"{m}/medieval/tower.gltf");
            EditorUtility.SetDirty(lib);
        }

        private static T LoadOrCreateAsset<T>(string assetPath) where T : ScriptableObject
        {
            T existing = AssetDatabase.LoadAssetAtPath<T>(assetPath);
            if (existing != null) return existing;

            T instance = ScriptableObject.CreateInstance<T>();
            AssetDatabase.CreateAsset(instance, assetPath);
            return instance;
        }

        private static void EnsureDirectory(string projectRelativePath)
        {
            if (string.IsNullOrEmpty(projectRelativePath)) return;
            if (!Directory.Exists(projectRelativePath))
            {
                Directory.CreateDirectory(projectRelativePath);
            }
        }
    }
}
