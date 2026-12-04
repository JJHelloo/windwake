using UnityEngine;

namespace WindWake.Bootstrap
{
    /// <summary>
    /// Holds imported CC0 KayKit GLB/GLTF model prefabs & the hand-painted sail-crest texture
    /// (populated automatically by Milestone1SceneBootstrap in the Unity Editor from Assets/_Project/Models/).
    /// </summary>
    public sealed class GreatSeaModelLibrary : MonoBehaviour
    {
        [Header("Hand-Painted Textures")]
        public Texture2D SailCrestTexture;

        [Header("Rigged & Animated Character Prefabs (.glb)")]
        public GameObject HeroPrefab;
        public GameObject HeroSwordPrefab;
        public GameObject HeroShieldPrefab;
        public GameObject ElderPrefab;
        public GameObject EnemyChargerPrefab;
        public GameObject EnemyMagePrefab;
        public GameObject BossKnightPrefab;

        [Header("Environment & Ruin Prefabs (.glb / .gltf)")]
        public GameObject ChestGoldPrefab;
        public GameObject ArchPrefab;
        public GameObject PillarPrefab;
        public GameObject TorchPrefab;
        public GameObject CottageRedPrefab;
        public GameObject CottageBluePrefab;
        public GameObject MarketStallPrefab;
        public GameObject LighthouseTowerPrefab;

        public GameObject InstantiateStylized(GameObject prefab, Transform parent, Vector3 worldPos, Quaternion rot, float targetHeight, Material toonMat)
        {
            if (prefab == null) return null;

            GameObject instance = Instantiate(prefab, worldPos, rot, parent);
            NormalizeHeight(instance, targetHeight);
            if (toonMat != null)
            {
                ApplyToonTintPreservingTextures(instance, toonMat);
            }
            return instance;
        }

        /// <summary>
        /// Strips default Rogue weapons (crossbow/knives) and mounts the CC0 1-Handed Sword
        /// and Crest Shield directly onto the rigged Hero's handslot.r and handslot.l bones.
        /// </summary>
        public void EquipHeroSwordAndShield(GameObject heroInstance, Material toonMat)
        {
            if (heroInstance == null) return;

            Transform rightSlot = null;
            Transform leftSlot = null;
            Transform[] all = heroInstance.GetComponentsInChildren<Transform>(true);
            for (int i = 0; i < all.Length; i++)
            {
                string n = all[i].name.ToLowerInvariant().Replace(".", "").Replace("_", "");
                if (n.Contains("crossbow") || n.Contains("knife") || n.Contains("throwable") || n.Contains("quiver"))
                {
                    all[i].gameObject.SetActive(false);
                }
                else if (rightSlot == null && (n == "handslotr" || n == "handr"))
                {
                    rightSlot = all[i];
                }
                else if (leftSlot == null && (n == "handslotl" || n == "handl"))
                {
                    leftSlot = all[i];
                }
            }

            if (rightSlot != null && HeroSwordPrefab != null)
            {
                GameObject sword = Instantiate(HeroSwordPrefab, rightSlot);
                sword.transform.localPosition = new Vector3(0f, 0.033f, 0f);
                sword.transform.localRotation = Quaternion.Euler(0f, 180f, 0f);
                sword.transform.localScale = Vector3.one * 1.15f;
                if (toonMat != null) ApplyToonTintPreservingTextures(sword, toonMat);
            }

            if (leftSlot != null && HeroShieldPrefab != null)
            {
                GameObject shield = Instantiate(HeroShieldPrefab, leftSlot);
                shield.transform.localPosition = new Vector3(0f, 0.017f, 0.156f);
                shield.transform.localRotation = Quaternion.identity;
                shield.transform.localScale = Vector3.one * 1.05f;
                if (toonMat != null) ApplyToonTintPreservingTextures(shield, toonMat);
            }
        }

        private static void NormalizeHeight(GameObject go, float targetHeight)
        {
            Renderer[] renderers = go.GetComponentsInChildren<Renderer>();
            if (renderers.Length == 0) return;

            Bounds b = renderers[0].bounds;
            for (int i = 1; i < renderers.Length; i++) b.Encapsulate(renderers[i].bounds);

            if (b.size.y > 0.05f)
            {
                float scale = targetHeight / b.size.y;
                go.transform.localScale *= scale;
            }
        }

        private static void ApplyToonTintPreservingTextures(GameObject go, Material toonTemplate)
        {
            Renderer[] renderers = go.GetComponentsInChildren<Renderer>();
            for (int i = 0; i < renderers.Length; i++)
            {
                Material[] mats = renderers[i].sharedMaterials;
                for (int m = 0; m < mats.Length; m++)
                {
                    if (mats[m] == null) continue;
                    Texture mainTex = mats[m].HasProperty("_BaseMap") ? mats[m].GetTexture("_BaseMap") : mats[m].mainTexture;
                    Color baseCol = mats[m].HasProperty("_BaseColor") ? mats[m].GetColor("_BaseColor") : Color.white;
                    Material toonCopy = new Material(toonTemplate);
                    if (toonCopy.HasProperty("_BaseColor")) toonCopy.SetColor("_BaseColor", baseCol);
                    if (mainTex != null && toonCopy.HasProperty("_MainTex")) toonCopy.SetTexture("_MainTex", mainTex);
                    mats[m] = toonCopy;
                }
                renderers[i].sharedMaterials = mats;
            }
        }
    }
}
