using UnityEngine;
using UnityEngine.Rendering;

namespace WindWake.World.Ocean
{
    /// <summary>
    /// Builds an infinite-feeling, vertex-snapped procedural ocean mesh with dense inner wave detail
    /// and a wide horizon skirt that follows the active camera/boat without vertex swimming.
    /// </summary>
    [RequireComponent(typeof(MeshFilter), typeof(MeshRenderer))]
    public sealed class InfiniteOceanGrid : MonoBehaviour
    {
        [SerializeField] private OceanConfig config;
        [SerializeField] private Transform followTarget;
        [SerializeField] private Material oceanMaterial;

        private float _snapCellSize = 1.6f;

        public Transform FollowTarget
        {
            get => followTarget;
            set => followTarget = value;
        }

        public void Initialize(OceanConfig oceanConfig, Transform target, Material material)
        {
            config = oceanConfig;
            followTarget = target;
            oceanMaterial = material;
            BuildMeshAndApplyMaterial();
        }

        private void Start()
        {
            MeshFilter mf = GetComponent<MeshFilter>();
            if (mf.sharedMesh == null)
            {
                BuildMeshAndApplyMaterial();
            }
        }

        private void LateUpdate()
        {
            Transform target = followTarget != null ? followTarget : (Camera.main != null ? Camera.main.transform : null);
            if (target == null) return;

            float step = Mathf.Max(0.5f, _snapCellSize);
            float snappedX = Mathf.Round(target.position.x / step) * step;
            float snappedZ = Mathf.Round(target.position.z / step) * step;
            transform.position = new Vector3(snappedX, 0f, snappedZ);
        }

        private void BuildMeshAndApplyMaterial()
        {
            if (config == null)
            {
                config = OceanConfig.CreateRuntimeDefault();
            }

            _snapCellSize = config.InnerCellSize;

            MeshFilter mf = GetComponent<MeshFilter>();
            MeshRenderer mr = GetComponent<MeshRenderer>();

            mf.sharedMesh = BuildTieredOceanMesh(config.InnerGridResolution, config.InnerCellSize, config.HorizonExtent);
            mr.shadowCastingMode = ShadowCastingMode.Off;
            mr.receiveShadows = true;

            if (oceanMaterial == null)
            {
                Shader shader = Shader.Find("WindWake/StylizedOcean");
                if (shader == null)
                {
                    shader = Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard");
                }

                oceanMaterial = new Material(shader) { name = "WindWake_StylizedOcean_Mat" };
            }

            ApplyPaletteToMaterial(oceanMaterial, config);
            mr.sharedMaterial = oceanMaterial;
        }

        public static void ApplyPaletteToMaterial(Material mat, OceanConfig cfg)
        {
            if (mat == null || cfg == null) return;
            if (mat.HasProperty("_DeepColor")) mat.SetColor("_DeepColor", cfg.DeepColor);
            if (mat.HasProperty("_MidColor")) mat.SetColor("_MidColor", cfg.MidColor);
            if (mat.HasProperty("_ShallowColor")) mat.SetColor("_ShallowColor", cfg.ShallowColor);
            if (mat.HasProperty("_FoamColor")) mat.SetColor("_FoamColor", cfg.FoamColor);
            if (mat.HasProperty("_CrestFoamThreshold")) mat.SetFloat("_CrestFoamThreshold", cfg.CrestFoamThreshold);
            if (mat.HasProperty("_FoamBandThreshold")) mat.SetFloat("_FoamBandThreshold", cfg.FoamBandThreshold);
        }

        /// <summary>
        /// Builds a radially expanded grid: uniform cell spacing inside the sailing arena, smoothly flaring
        /// exponentially past the inner radius out to HorizonExtent for a seamless ocean horizon.
        /// </summary>
        public static Mesh BuildTieredOceanMesh(int resolution, float innerCellSize, float horizonExtent)
        {
            int res = Mathf.Clamp(resolution, 32, 220);
            int ringVerts = res + 1;
            int vertCount = ringVerts * ringVerts;

            Vector3[] vertices = new Vector3[vertCount];
            Vector3[] normals = new Vector3[vertCount];
            Vector2[] uvs = new Vector2[vertCount];

            int half = res / 2;
            float innerHalfWidth = half * innerCellSize * 0.72f;
            float skirtSpan = Mathf.Max(horizonExtent - innerHalfWidth, innerHalfWidth);

            for (int z = 0; z < ringVerts; z++)
            {
                float nz = (z - half) / (float)half; // -1..1
                float wz = ExpandCoordinate(nz, innerHalfWidth, skirtSpan, innerCellSize);

                for (int x = 0; x < ringVerts; x++)
                {
                    float nx = (x - half) / (float)half; // -1..1
                    float wx = ExpandCoordinate(nx, innerHalfWidth, skirtSpan, innerCellSize);

                    int idx = z * ringVerts + x;
                    vertices[idx] = new Vector3(wx, 0f, wz);
                    normals[idx] = Vector3.up;
                    uvs[idx] = new Vector2(x / (float)res, z / (float)res);
                }
            }

            int[] triangles = new int[res * res * 6];
            int t = 0;
            for (int z = 0; z < res; z++)
            {
                for (int x = 0; x < res; x++)
                {
                    int bl = z * ringVerts + x;
                    int br = bl + 1;
                    int tl = bl + ringVerts;
                    int tr = tl + 1;

                    triangles[t++] = bl;
                    triangles[t++] = tl;
                    triangles[t++] = br;

                    triangles[t++] = br;
                    triangles[t++] = tl;
                    triangles[t++] = tr;
                }
            }

            Mesh mesh = new Mesh
            {
                name = "WindWake_InfiniteOceanMesh",
                indexFormat = vertCount > 65535 ? IndexFormat.UInt32 : IndexFormat.UInt16
            };
            mesh.SetVertices(vertices);
            mesh.SetNormals(normals);
            mesh.SetUVs(0, uvs);
            mesh.SetTriangles(triangles, 0);
            // Generous vertical bounds for Gerstner displacement so frustum culling never clips waves
            mesh.bounds = new Bounds(Vector3.zero, new Vector3(horizonExtent * 2.2f, 24f, horizonExtent * 2.2f));
            return mesh;
        }

        private static float ExpandCoordinate(float normalizedSigned, float innerHalf, float skirtSpan, float cellSize)
        {
            float absN = Mathf.Abs(normalizedSigned);
            float sign = Mathf.Sign(normalizedSigned);
            const float linearZone = 0.72f;

            if (absN <= linearZone)
            {
                // Snap inside linear zone to exact innerCellSize increments so camera XZ snapping never swims
                float raw = (absN / linearZone) * innerHalf;
                return sign * Mathf.Round(raw / cellSize) * cellSize;
            }

            float skirtT = (absN - linearZone) / (1f - linearZone);
            float flared = innerHalf + skirtSpan * (skirtT * skirtT * skirtT);
            return sign * flared;
        }
    }
}
