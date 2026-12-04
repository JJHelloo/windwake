using UnityEngine;
using WindWake.Core.Config;
using WindWake.World.Ocean;

namespace WindWake.World.Encounters
{
    /// <summary>
    /// 12-segment procedural swimming Giant Sea-Serpent Mini-Boss ("Leviathan of the Wake")
    /// undulating through the northern Great Sea swells.
    /// </summary>
    public sealed class SeaSerpentBoss : MonoBehaviour
    {
        [SerializeField] private OceanWaveSampler oceanSampler;
        [SerializeField] private Vector3 patrolCenter = new Vector3(12f, 0f, 295f);
        [SerializeField] private float patrolRadius = 54f;
        [SerializeField] private int maxHp = 12;

        public int CurrentHp { get; private set; }
        public bool IsAlive => CurrentHp > 0;
        public Vector3 HeadPosition => _segments != null && _segments.Length > 0 ? _segments[0].position : patrolCenter;

        private Transform[] _segments;
        private float _orbitAngle;

        public void Initialize(OceanWaveSampler sampler, Material toonMaterial)
        {
            oceanSampler = sampler;
            CurrentHp = maxHp;
            BuildSegments(toonMaterial);
        }

        private void BuildSegments(Material toonMat)
        {
            _segments = new Transform[12];
            for (int i = 0; i < 12; i++)
            {
                GameObject seg = GameObject.CreatePrimitive(PrimitiveType.Cube);
                seg.name = $"SerpentSegment_{i:00}";
                seg.transform.SetParent(transform, false);
                float size = i == 0 ? 3.2f : Mathf.Max(1.1f, 2.7f - i * 0.14f);
                seg.transform.localScale = new Vector3(size, size * 0.9f, size * 1.45f);

                MeshFilter mf = seg.GetComponent<MeshFilter>();
                Mesh copy = Instantiate(mf.sharedMesh);
                Color col = i % 2 == 0 ? new Color(0.10f, 0.48f, 0.46f, 1f) : new Color(0.49f, 0.91f, 0.78f, 1f);
                Color[] cols = new Color[copy.vertexCount];
                for (int v = 0; v < cols.Length; v++) cols[v] = col;
                copy.colors = cols;
                mf.sharedMesh = copy;

                if (toonMat != null) seg.GetComponent<MeshRenderer>().sharedMaterial = toonMat;
                _segments[i] = seg.transform;
            }
        }

        public bool TakeCannonHit(int damage)
        {
            if (!IsAlive) return false;
            CurrentHp = Mathf.Max(0, CurrentHp - damage);
            if (!IsAlive)
            {
                gameObject.SetActive(false);
                return true;
            }
            return false;
        }

        private void Update()
        {
            if (!IsAlive || _segments == null) return;
            _orbitAngle += Time.deltaTime * 0.42f;

            for (int i = 0; i < _segments.Length; i++)
            {
                float a = _orbitAngle - i * 0.085f;
                float sx = patrolCenter.x + Mathf.Cos(a) * patrolRadius;
                float sz = patrolCenter.z + Mathf.Sin(a) * patrolRadius;
                float waveY = oceanSampler != null ? oceanSampler.Sample(new Vector3(sx, 0f, sz)).Height : 0f;
                float arch = Mathf.Sin(Time.time * 2.8f - i * 0.55f) * 4.4f + (i == 0 ? 1.8f : 0.4f);

                _segments[i].position = new Vector3(sx, waveY + arch, sz);
                float nextA = a + 0.05f;
                Vector3 nextPos = new Vector3(patrolCenter.x + Mathf.Cos(nextA) * patrolRadius, waveY + arch, patrolCenter.z + Mathf.Sin(nextA) * patrolRadius);
                _segments[i].LookAt(nextPos);
            }
        }
    }
}
