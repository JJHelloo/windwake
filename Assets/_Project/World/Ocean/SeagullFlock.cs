using UnityEngine;
using WindWake.Core.Config;

namespace WindWake.World.Ocean
{
    /// <summary>
    /// Soaring flock of stylized procedural cel-shaded seagulls wheeling gracefully around the player's mast.
    /// </summary>
    public sealed class SeagullFlock : MonoBehaviour
    {
        [SerializeField] private Transform followTarget;
        [SerializeField] private int gullCount = 9;

        private Transform[] _gulls;
        private float[] _angles;
        private float[] _radii;
        private float[] _heights;

        public void Initialize(Transform target, Material toonMat)
        {
            followTarget = target;
            _gulls = new Transform[gullCount];
            _angles = new float[gullCount];
            _radii = new float[gullCount];
            _heights = new float[gullCount];

            for (int i = 0; i < gullCount; i++)
            {
                GameObject bird = GameObject.CreatePrimitive(PrimitiveType.Cube);
                bird.name = $"Seagull_{i:00}";
                Destroy(bird.GetComponent<Collider>());
                bird.transform.SetParent(transform, false);
                bird.transform.localScale = new Vector3(1.65f, 0.12f, 0.55f);

                MeshFilter mf = bird.GetComponent<MeshFilter>();
                Mesh copy = Instantiate(mf.sharedMesh);
                Color[] cols = new Color[copy.vertexCount];
                for (int v = 0; v < cols.Length; v++) cols[v] = ArtPalette.OceanFoam;
                copy.colors = cols;
                mf.sharedMesh = copy;

                if (toonMat != null) bird.GetComponent<MeshRenderer>().sharedMaterial = toonMat;

                _gulls[i] = bird.transform;
                _angles[i] = (i / (float)gullCount) * Mathf.PI * 2f;
                _radii[i] = 16f + (i % 4) * 9f;
                _heights[i] = 10f + (i % 3) * 4.5f;
            }
        }

        private void Update()
        {
            if (_gulls == null) return;
            Vector3 center = followTarget != null ? followTarget.position : Vector3.zero;
            float dt = Time.deltaTime;

            for (int i = 0; i < _gulls.Length; i++)
            {
                _angles[i] += (0.42f + (i % 3) * 0.14f) * dt;
                float x = center.x + Mathf.Cos(_angles[i]) * _radii[i];
                float z = center.z + Mathf.Sin(_angles[i]) * _radii[i];
                float y = _heights[i] + Mathf.Sin(Time.time * 1.4f + i * 1.3f) * 2.2f;
                _gulls[i].position = new Vector3(x, y, z);
                _gulls[i].rotation = Quaternion.Euler(0f, -_angles[i] * Mathf.Rad2Deg, 14f);
            }
        }
    }
}
