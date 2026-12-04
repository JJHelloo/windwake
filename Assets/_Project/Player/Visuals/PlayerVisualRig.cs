using UnityEngine;
using WindWake.Core.Config;

namespace WindWake.Player.Visuals
{
    /// <summary>
    /// Zero-asset procedural articulated Hero visual rig (emerald tunic, swept cap, broadsword, kite shield,
    /// deployable Paraglider canopy, and glowing Grapple Rope LineRenderer).
    /// </summary>
    public sealed class PlayerVisualRig : MonoBehaviour
    {
        public Transform BodyPivot { get; private set; }
        public Transform SwordArm { get; private set; }
        public Transform ShieldArm { get; private set; }
        public GameObject GliderCanopy { get; private set; }
        public LineRenderer GrappleLine { get; private set; }

        public void BuildRig(Material toonMat)
        {
            BodyPivot = new GameObject("BodyPivot").transform;
            BodyPivot.SetParent(transform, false);

            CreatePart(BodyPivot, "Torso", new Vector3(0f, 0.86f, 0f), new Vector3(0.52f, 0.68f, 0.36f), ArtPalette.HeroTunic, toonMat);
            CreatePart(BodyPivot, "Head", new Vector3(0f, 1.40f, 0.02f), new Vector3(0.42f, 0.42f, 0.40f), new Color(0.97f, 0.78f, 0.62f, 1f), toonMat);
            CreatePart(BodyPivot, "Cap", new Vector3(0f, 1.64f, -0.06f), new Vector3(0.46f, 0.18f, 0.56f), ArtPalette.HeroTunic, toonMat);

            SwordArm = new GameObject("SwordArm").transform;
            SwordArm.SetParent(BodyPivot, false);
            SwordArm.localPosition = new Vector3(0.36f, 1.06f, 0f);
            CreatePart(SwordArm, "Blade", new Vector3(0f, -0.35f, 0.85f), new Vector3(0.10f, 0.14f, 1.38f), ArtPalette.OceanFoam, toonMat);

            ShieldArm = new GameObject("ShieldArm").transform;
            ShieldArm.SetParent(BodyPivot, false);
            ShieldArm.localPosition = new Vector3(-0.36f, 1.04f, 0.06f);
            CreatePart(ShieldArm, "KiteShield", new Vector3(-0.10f, -0.24f, 0.22f), new Vector3(0.12f, 0.68f, 0.56f), ArtPalette.HullCedar, toonMat);

            GliderCanopy = new GameObject("ParagliderCanopy");
            GliderCanopy.transform.SetParent(BodyPivot, false);
            GliderCanopy.transform.localPosition = new Vector3(0f, 2.35f, 0f);
            CreatePart(GliderCanopy.transform, "Wing", Vector3.zero, new Vector3(3.1f, 0.08f, 1.25f), ArtPalette.SailCrimson, toonMat);
            CreatePart(GliderCanopy.transform, "Stripe", new Vector3(0f, 0.04f, 0f), new Vector3(0.65f, 0.09f, 1.28f), ArtPalette.SurgeGold, toonMat);
            GliderCanopy.SetActive(false);

            GameObject lineGo = new GameObject("GrappleRope");
            lineGo.transform.SetParent(transform, false);
            GrappleLine = lineGo.AddComponent<LineRenderer>();
            GrappleLine.positionCount = 2;
            GrappleLine.startWidth = 0.08f;
            GrappleLine.endWidth = 0.08f;
            GrappleLine.enabled = false;
        }

        private static void CreatePart(Transform parent, string name, Vector3 pos, Vector3 scale, Color color, Material mat)
        {
            GameObject go = GameObject.CreatePrimitive(PrimitiveType.Cube);
            go.name = name;
            Destroy(go.GetComponent<Collider>());
            go.transform.SetParent(parent, false);
            go.transform.localPosition = pos;
            go.transform.localScale = scale;

            MeshFilter mf = go.GetComponent<MeshFilter>();
            Mesh copy = Instantiate(mf.sharedMesh);
            Color[] cols = new Color[copy.vertexCount];
            for (int i = 0; i < cols.Length; i++) cols[i] = color;
            copy.colors = cols;
            mf.sharedMesh = copy;

            if (mat != null) go.GetComponent<MeshRenderer>().sharedMaterial = mat;
        }
    }
}
