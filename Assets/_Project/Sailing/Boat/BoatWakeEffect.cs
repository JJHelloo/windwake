using UnityEngine;
using WindWake.Core.Config;

namespace WindWake.Sailing.Boat
{
    /// <summary>
    /// Procedural V-shaped stylized foam wake trails behind the boat hull that scale with speed & Surge
    /// and cleanly pause emission while the boat is airborne during a Wave Hop.
    /// </summary>
    public sealed class BoatWakeEffect : MonoBehaviour
    {
        private TrailRenderer _portWake;
        private TrailRenderer _starboardWake;
        private TrailRenderer _centerWake;
        private Material _wakeMaterial;

        public void Initialize()
        {
            if (_centerWake != null) return;

            Shader shader = Shader.Find("Universal Render Pipeline/Unlit")
                         ?? Shader.Find("Sprites/Default")
                         ?? Shader.Find("Unlit/Color");
            _wakeMaterial = new Material(shader)
            {
                name = "WindWake_BoatWake_Mat",
                color = ArtPalette.OceanFoam
            };

            _portWake = CreateWakeTrail("Wake_Port", new Vector3(-0.92f, 0.08f, -1.55f), 0.55f);
            _starboardWake = CreateWakeTrail("Wake_Starboard", new Vector3(0.92f, 0.08f, -1.55f), 0.55f);
            _centerWake = CreateWakeTrail("Wake_Center", new Vector3(0f, 0.04f, -2.25f), 1.15f);
        }

        public void UpdateWake(float speedNormalized, bool isSurging, bool isInWater)
        {
            if (_centerWake == null) Initialize();

            bool emit = isInWater && speedNormalized > 0.08f;
            float widthScale = Mathf.Lerp(0.45f, 1.35f, speedNormalized) * (isSurging ? 1.45f : 1.0f);
            float trailTime = Mathf.Lerp(0.55f, 1.45f, speedNormalized) * (isSurging ? 1.25f : 1.0f);

            UpdateSingle(_portWake, emit, 0.52f * widthScale, trailTime);
            UpdateSingle(_starboardWake, emit, 0.52f * widthScale, trailTime);
            UpdateSingle(_centerWake, emit, 1.15f * widthScale, trailTime * 0.9f);
        }

        private static void UpdateSingle(TrailRenderer tr, bool emit, float startWidth, float time)
        {
            if (tr == null) return;
            tr.emitting = emit;
            tr.startWidth = startWidth;
            tr.time = time;
        }

        private TrailRenderer CreateWakeTrail(string name, Vector3 localPos, float baseWidth)
        {
            GameObject go = new GameObject(name);
            go.transform.SetParent(transform, false);
            go.transform.localPosition = localPos;

            TrailRenderer tr = go.AddComponent<TrailRenderer>();
            tr.sharedMaterial = _wakeMaterial;
            tr.alignment = LineAlignment.TransformZ;
            go.transform.localRotation = Quaternion.Euler(90f, 0f, 0f);
            tr.time = 1.1f;
            tr.minVertexDistance = 0.25f;
            tr.startWidth = baseWidth;
            tr.endWidth = baseWidth * 2.1f;
            tr.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
            tr.receiveShadows = false;

            Gradient grad = new Gradient();
            grad.SetKeys(
                new[]
                {
                    new GradientColorKey(ArtPalette.OceanFoam, 0f),
                    new GradientColorKey(ArtPalette.OceanShallow, 1f)
                },
                new[]
                {
                    new GradientAlphaKey(0.85f, 0f),
                    new GradientAlphaKey(0.42f, 0.45f),
                    new GradientAlphaKey(0.0f, 1f)
                });
            tr.colorGradient = grad;
            return tr;
        }
    }
}
