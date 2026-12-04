using UnityEngine;

namespace WindWake.World.Ocean
{
    /// <summary>
    /// Deterministic CPU Gerstner wave evaluator that mirrors StylizedOcean.shader identically
    /// and publishes wave uniforms globally every frame so buoyancy matches rendered crests.
    /// </summary>
    public sealed class OceanWaveSampler : MonoBehaviour, IOceanSurface
    {
        public const int WaveCount = 4;
        private const float Gravity = 9.81f;

        private static readonly int WaveAProp = Shader.PropertyToID("_WindWakeWaveA");
        private static readonly int WaveBProp = Shader.PropertyToID("_WindWakeWaveB");
        private static readonly int WaveTimeProp = Shader.PropertyToID("_WindWakeWaveTime");

        [SerializeField] private OceanConfig config;

        private readonly Vector4[] _waveA = new Vector4[WaveCount];
        private readonly Vector4[] _waveB = new Vector4[WaveCount];
        private bool _buffersInitialized;

        public OceanConfig Config
        {
            get => config;
            set
            {
                config = value;
                SyncShaderUniforms();
            }
        }

        public float WaveTime => Time.time;

        private void Awake()
        {
            if (config == null)
            {
                config = OceanConfig.CreateRuntimeDefault();
            }

            SyncShaderUniforms();
        }

        private void Update()
        {
            SyncShaderUniforms();
        }

        public void SyncShaderUniforms()
        {
            EnsureBuffers();
            Shader.SetGlobalVectorArray(WaveAProp, _waveA);
            Shader.SetGlobalVectorArray(WaveBProp, _waveB);
            Shader.SetGlobalFloat(WaveTimeProp, WaveTime);
        }

        public OceanSample Sample(Vector3 worldPosition)
        {
            return SampleAtTime(worldPosition, WaveTime);
        }

        public OceanSample SampleAtTime(Vector3 worldPosition, float time)
        {
            EnsureBuffers();

            // Two-pass fixed-point inverse refinement for horizontal Gerstner displacement
            Vector2 targetXZ = new Vector2(worldPosition.x, worldPosition.z);
            Vector2 queryXZ = targetXZ;

            for (int iter = 0; iter < 2; iter++)
            {
                Vector3 disp = EvaluateDisplacementOnly(queryXZ, time);
                queryXZ = targetXZ - new Vector2(disp.x, disp.z);
            }

            return EvaluateFull(queryXZ, time);
        }

        /// <summary>
        /// Pure static helper for EditMode tests and deterministic queries without requiring a scene instance.
        /// </summary>
        public static OceanSample SampleWithConfig(OceanConfig oceanConfig, Vector3 worldPosition, float time)
        {
            Vector4[] waveA = new Vector4[WaveCount];
            Vector4[] waveB = new Vector4[WaveCount];
            PackWaves(oceanConfig, waveA, waveB);

            Vector2 targetXZ = new Vector2(worldPosition.x, worldPosition.z);
            Vector2 queryXZ = targetXZ;

            for (int iter = 0; iter < 2; iter++)
            {
                Vector3 disp = EvaluateDisplacementOnly(queryXZ, time, waveA, waveB);
                queryXZ = targetXZ - new Vector2(disp.x, disp.z);
            }

            return EvaluateFull(queryXZ, time, waveA, waveB);
        }

        private void EnsureBuffers()
        {
            if (config == null)
            {
                config = OceanConfig.CreateRuntimeDefault();
            }

            PackWaves(config, _waveA, _waveB);
            _buffersInitialized = true;
        }

        private static void PackWaves(OceanConfig cfg, Vector4[] outA, Vector4[] outB)
        {
            GerstnerWaveDefinition[] waves = cfg != null ? cfg.Waves : null;
            for (int i = 0; i < WaveCount; i++)
            {
                if (waves != null && i < waves.Length)
                {
                    GerstnerWaveDefinition w = waves[i];
                    Vector2 dir = w.DirectionNormalized;
                    outA[i] = new Vector4(dir.x, dir.y, Mathf.Clamp01(w.Steepness), Mathf.Max(1f, w.Wavelength));
                    outB[i] = new Vector4(Mathf.Max(0f, w.Amplitude), Mathf.Max(0.1f, w.Speed), 0f, 0f);
                }
                else
                {
                    outA[i] = new Vector4(1f, 0f, 0f, 10f);
                    outB[i] = Vector4.zero;
                }
            }
        }

        private Vector3 EvaluateDisplacementOnly(Vector2 xz, float time)
        {
            if (!_buffersInitialized) EnsureBuffers();
            return EvaluateDisplacementOnly(xz, time, _waveA, _waveB);
        }

        private OceanSample EvaluateFull(Vector2 xz, float time)
        {
            if (!_buffersInitialized) EnsureBuffers();
            return EvaluateFull(xz, time, _waveA, _waveB);
        }

        private static Vector3 EvaluateDisplacementOnly(Vector2 xz, float time, Vector4[] waveA, Vector4[] waveB)
        {
            Vector3 disp = Vector3.zero;
            for (int i = 0; i < WaveCount; i++)
            {
                float dirX = waveA[i].x;
                float dirZ = waveA[i].y;
                float steepness = waveA[i].z;
                float wavelength = waveA[i].w;
                float amplitude = waveB[i].x;
                float speed = waveB[i].y;

                if (amplitude <= 0.0001f) continue;

                float k = (2f * Mathf.PI) / wavelength;
                float c = Mathf.Sqrt(Gravity / k) * speed;
                float f = k * (dirX * xz.x + dirZ * xz.y - c * time);
                float cosF = Mathf.Cos(f);
                float sinF = Mathf.Sin(f);
                float horiz = amplitude * steepness;

                disp.x += dirX * horiz * cosF;
                disp.y += amplitude * sinF;
                disp.z += dirZ * horiz * cosF;
            }

            return disp;
        }

        private static OceanSample EvaluateFull(Vector2 xz, float time, Vector4[] waveA, Vector4[] waveB)
        {
            float height = 0f;
            Vector3 tangent = new Vector3(1f, 0f, 0f);
            Vector3 binormal = new Vector3(0f, 0f, 1f);
            float crestAccum = 0f;
            float steepnessSum = 0.0001f;

            for (int i = 0; i < WaveCount; i++)
            {
                float dirX = waveA[i].x;
                float dirZ = waveA[i].y;
                float steepness = waveA[i].z;
                float wavelength = waveA[i].w;
                float amplitude = waveB[i].x;
                float speed = waveB[i].y;

                if (amplitude <= 0.0001f) continue;

                float k = (2f * Mathf.PI) / wavelength;
                float c = Mathf.Sqrt(Gravity / k) * speed;
                float f = k * (dirX * xz.x + dirZ * xz.y - c * time);
                float cosF = Mathf.Cos(f);
                float sinF = Mathf.Sin(f);
                float ka = k * amplitude;
                float kas = ka * steepness;

                height += amplitude * sinF;

                tangent.x -= dirX * dirX * kas * sinF;
                tangent.y += dirX * ka * cosF;
                tangent.z -= dirX * dirZ * kas * sinF;

                binormal.x -= dirX * dirZ * kas * sinF;
                binormal.y += dirZ * ka * cosF;
                binormal.z -= dirZ * dirZ * kas * sinF;

                crestAccum += Mathf.Max(0f, sinF) * steepness;
                steepnessSum += steepness;
            }

            Vector3 normal = Vector3.Cross(binormal, tangent).normalized;
            float crestFactor = Mathf.Clamp01(crestAccum / steepnessSum);
            return new OceanSample(height, normal, crestFactor);
        }
    }
}
