using UnityEngine;
using WindWake.Core.Config;

namespace WindWake.Sailing.Wind
{
    /// <summary>
    /// Procedural stylized airborne wind ribbons (zero external textures) that sweep around the boat
    /// along the active wind direction, giving instant spatial readability to wind angle & gusts.
    /// </summary>
    public sealed class WindStreakParticles : MonoBehaviour
    {
        private sealed class StreakWisp
        {
            public Transform Transform;
            public TrailRenderer Trail;
            public Vector3 LocalOffset;
            public float Age;
            public float Lifetime;
            public float CurlPhase;
            public float SpeedMultiplier;
        }

        [SerializeField] private WindSystem windSystem;
        [SerializeField] private Transform followTarget;
        [SerializeField] private int wispCount = 16;
        [SerializeField] private float spawnRadius = 38f;
        [SerializeField] private float minHeight = 1.6f;
        [SerializeField] private float maxHeight = 11.0f;

        private StreakWisp[] _wisps;
        private Material _wispMaterial;

        public void Initialize(WindSystem wind, Transform target)
        {
            windSystem = wind;
            followTarget = target;
            BuildPoolIfNeeded();
        }

        private void Start()
        {
            BuildPoolIfNeeded();
        }

        private void BuildPoolIfNeeded()
        {
            if (_wisps != null) return;

            Shader shader = Shader.Find("Universal Render Pipeline/Unlit")
                         ?? Shader.Find("Sprites/Default")
                         ?? Shader.Find("Unlit/Color");
            _wispMaterial = new Material(shader)
            {
                name = "WindWake_WindStreak_Mat",
                color = new Color(ArtPalette.OceanFoam.r, ArtPalette.OceanFoam.g, ArtPalette.OceanFoam.b, 0.65f)
            };

            _wisps = new StreakWisp[Mathf.Clamp(wispCount, 6, 32)];
            for (int i = 0; i < _wisps.Length; i++)
            {
                GameObject go = new GameObject($"WindWisp_{i}");
                go.transform.SetParent(transform, false);

                TrailRenderer tr = go.AddComponent<TrailRenderer>();
                tr.sharedMaterial = _wispMaterial;
                tr.time = 0.75f;
                tr.minVertexDistance = 0.25f;
                tr.startWidth = 0.14f;
                tr.endWidth = 0.0f;
                tr.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                tr.receiveShadows = false;

                Gradient grad = new Gradient();
                grad.SetKeys(
                    new[]
                    {
                        new GradientColorKey(ArtPalette.OceanFoam, 0f),
                        new GradientColorKey(ArtPalette.SkyHorizon, 1f)
                    },
                    new[]
                    {
                        new GradientAlphaKey(0.0f, 0f),
                        new GradientAlphaKey(0.65f, 0.2f),
                        new GradientAlphaKey(0.0f, 1f)
                    });
                tr.colorGradient = grad;

                _wisps[i] = new StreakWisp
                {
                    Transform = go.transform,
                    Trail = tr,
                    CurlPhase = i * 1.17f,
                    SpeedMultiplier = Random.Range(0.85f, 1.35f)
                };

                RespawnWisp(_wisps[i], Random.Range(0f, 1.8f));
            }
        }

        private void Update()
        {
            if (_wisps == null || windSystem == null) return;

            Vector3 windDir = windSystem.WindDirection;
            float windSpeed = windSystem.CurrentWindSpeed * 1.65f;
            Vector3 perp = Vector3.Cross(Vector3.up, windDir);
            float dt = Time.deltaTime;

            for (int i = 0; i < _wisps.Length; i++)
            {
                StreakWisp w = _wisps[i];
                w.Age += dt;
                if (w.Age >= w.Lifetime)
                {
                    RespawnWisp(w, 0f);
                    continue;
                }

                float curl = Mathf.Sin(w.Age * 4.5f + w.CurlPhase) * 1.4f;
                float bob = Mathf.Cos(w.Age * 3.2f + w.CurlPhase) * 0.55f;
                Vector3 velocity = windDir * (windSpeed * w.SpeedMultiplier) + perp * curl + Vector3.up * bob;
                w.Transform.position += velocity * dt;
            }
        }

        private void RespawnWisp(StreakWisp w, float initialAge)
        {
            Vector3 center = followTarget != null ? followTarget.position : Vector3.zero;
            Vector3 windDir = windSystem != null ? windSystem.WindDirection : Vector3.forward;
            Vector3 side = Vector3.Cross(Vector3.up, windDir);

            float upwindOffset = Random.Range(-spawnRadius * 0.9f, spawnRadius * 0.25f);
            float sideOffset = Random.Range(-spawnRadius * 0.85f, spawnRadius * 0.85f);
            float height = Random.Range(minHeight, maxHeight);

            w.Transform.position = center + windDir * upwindOffset + side * sideOffset + Vector3.up * height;
            w.Trail.Clear();
            w.Age = initialAge;
            w.Lifetime = Random.Range(1.4f, 2.6f);
        }
    }
}
