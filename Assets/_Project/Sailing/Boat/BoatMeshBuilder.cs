using System.Collections.Generic;
using UnityEngine;
using WindWake.Core.Config;

namespace WindWake.Sailing.Boat
{
    /// <summary>
    /// Zero-asset procedural mesh generator for the stylized WindWake sailboat:
    /// tapered low-poly timber hull with curved prow & figurehead, pivoting rudder, mast/yardarm,
    /// subdivided striped sail cloth, and downwind masthead pennant.
    /// </summary>
    public static class BoatMeshBuilder
    {
        public static Mesh BuildHullMesh()
        {
            List<Vector3> verts = new List<Vector3>();
            List<int> tris = new List<int>();
            List<Color> colors = new List<Color>();

            // Cross-section stations from stern (-Z) to swept prow (+Z)
            // Each station: (z, halfWidth, bottomY, deckY, gunwaleY)
            (float z, float hw, float botY, float deckY, float topY)[] stations =
            {
                (-2.30f, 0.72f, -0.25f, 0.42f, 0.76f),
                (-1.20f, 1.06f, -0.46f, 0.34f, 0.66f),
                ( 0.20f, 1.14f, -0.50f, 0.32f, 0.64f),
                ( 1.45f, 0.82f, -0.36f, 0.38f, 0.78f),
                ( 2.45f, 0.24f, -0.02f, 0.56f, 1.06f),
                ( 3.05f, 0.04f,  0.48f, 0.88f, 1.38f),
            };

            // Outer hull ribs & gunwales
            for (int i = 0; i < stations.Length - 1; i++)
            {
                var a = stations[i];
                var b = stations[i + 1];

                Vector3 aKeel = new Vector3(0f, a.botY, a.z);
                Vector3 bKeel = new Vector3(0f, b.botY, b.z);

                Vector3 aMidL = new Vector3(-a.hw * 0.85f, Mathf.Lerp(a.botY, a.topY, 0.42f), a.z);
                Vector3 bMidL = new Vector3(-b.hw * 0.85f, Mathf.Lerp(b.botY, b.topY, 0.42f), b.z);
                Vector3 aTopL = new Vector3(-a.hw, a.topY, a.z);
                Vector3 bTopL = new Vector3(-b.hw, b.topY, b.z);

                Vector3 aMidR = new Vector3(a.hw * 0.85f, Mathf.Lerp(a.botY, a.topY, 0.42f), a.z);
                Vector3 bMidR = new Vector3(b.hw * 0.85f, Mathf.Lerp(b.botY, b.topY, 0.42f), b.z);
                Vector3 aTopR = new Vector3(a.hw, a.topY, a.z);
                Vector3 bTopR = new Vector3(b.hw, b.topY, b.z);

                // Port lower & upper planks
                AddQuad(verts, tris, colors, aKeel, aMidL, bMidL, bKeel, ArtPalette.HullKeel);
                AddQuad(verts, tris, colors, aMidL, aTopL, bTopL, bMidL, ArtPalette.HullCedar);

                // Starboard lower & upper planks
                AddQuad(verts, tris, colors, aKeel, bKeel, bMidR, aMidR, ArtPalette.HullKeel);
                AddQuad(verts, tris, colors, aMidR, bMidR, bTopR, aTopR, ArtPalette.HullCedar);

                // Recessed inner deck floor & warm gold gunwale rail
                Vector3 aDeckL = new Vector3(-a.hw * 0.82f, a.deckY, a.z);
                Vector3 bDeckL = new Vector3(-b.hw * 0.82f, b.deckY, b.z);
                Vector3 aDeckR = new Vector3(a.hw * 0.82f, a.deckY, a.z);
                Vector3 bDeckR = new Vector3(b.hw * 0.82f, b.deckY, b.z);

                AddQuad(verts, tris, colors, aDeckL, bDeckL, bDeckR, aDeckR, ArtPalette.HullTrim * 0.92f);
                // Inner hull side walls
                AddQuad(verts, tris, colors, aTopL, aDeckL, bDeckL, bTopL, ArtPalette.HullCedar * 0.88f);
                AddQuad(verts, tris, colors, aTopR, bTopR, bDeckR, aDeckR, ArtPalette.HullCedar * 0.88f);
            }

            // Stern transom closure
            var stern = stations[0];
            Vector3 sKeel = new Vector3(0f, stern.botY, stern.z);
            Vector3 sMidL = new Vector3(-stern.hw * 0.85f, Mathf.Lerp(stern.botY, stern.topY, 0.42f), stern.z);
            Vector3 sMidR = new Vector3(stern.hw * 0.85f, Mathf.Lerp(stern.botY, stern.topY, 0.42f), stern.z);
            Vector3 sTopL = new Vector3(-stern.hw, stern.topY, stern.z);
            Vector3 sTopR = new Vector3(stern.hw, stern.topY, stern.z);
            AddTriangle(verts, tris, colors, sKeel, sMidR, sMidL, ArtPalette.HullKeel);
            AddQuad(verts, tris, colors, sMidL, sMidR, sTopR, sTopL, ArtPalette.HullCedar);

            // Stylized prow crest / golden figurehead ornament
            AddBox(verts, tris, colors, new Vector3(0f, 1.38f, 3.12f), new Vector3(0.22f, 0.42f, 0.46f), ArtPalette.SailCrimson);
            AddBox(verts, tris, colors, new Vector3(0f, 1.66f, 3.24f), new Vector3(0.16f, 0.24f, 0.34f), ArtPalette.SurgeGold);

            // Seating benches (stern & midship)
            AddBox(verts, tris, colors, new Vector3(0f, 0.54f, -1.65f), new Vector3(1.50f, 0.10f, 0.46f), ArtPalette.HullTrim);
            AddBox(verts, tris, colors, new Vector3(0f, 0.50f, 0.25f), new Vector3(1.75f, 0.10f, 0.38f), ArtPalette.HullTrim);

            // Keel fin underneath for visual weight during Wave Hops
            AddBox(verts, tris, colors, new Vector3(0f, -0.58f, -0.1f), new Vector3(0.12f, 0.32f, 3.2f), ArtPalette.HullKeel);

            return FinalizeFlatMesh("WindWake_BoatHull", verts, tris, colors);
        }

        public static Mesh BuildRudderMesh()
        {
            List<Vector3> verts = new List<Vector3>();
            List<int> tris = new List<int>();
            List<Color> colors = new List<Color>();

            // Submerged rudder blade extending aft (-Z) and downward (-Y)
            AddBox(verts, tris, colors, new Vector3(0f, -0.45f, -0.42f), new Vector3(0.10f, 1.15f, 0.72f), ArtPalette.HullKeel);
            // Rudder post
            AddBox(verts, tris, colors, new Vector3(0f, 0.20f, -0.05f), new Vector3(0.14f, 0.65f, 0.16f), ArtPalette.HullCedar);
            // Tiller handle extending forward into cockpit
            AddBox(verts, tris, colors, new Vector3(0f, 0.56f, 0.48f), new Vector3(0.10f, 0.10f, 0.96f), ArtPalette.HullTrim);

            return FinalizeFlatMesh("WindWake_BoatRudder", verts, tris, colors);
        }

        public static Mesh BuildMastAndYardarmMesh()
        {
            List<Vector3> verts = new List<Vector3>();
            List<int> tris = new List<int>();
            List<Color> colors = new List<Color>();

            // Vertical mast pole
            AddBox(verts, tris, colors, new Vector3(0f, 2.35f, 0f), new Vector3(0.18f, 4.70f, 0.18f), ArtPalette.HullTrim);
            // Crow's-nest ring collar
            AddBox(verts, tris, colors, new Vector3(0f, 4.45f, 0f), new Vector3(0.32f, 0.14f, 0.32f), ArtPalette.HullKeel);
            // Upper yardarm bar (crossbar holding the sail)
            AddBox(verts, tris, colors, new Vector3(0f, 4.10f, 0.14f), new Vector3(3.15f, 0.13f, 0.13f), ArtPalette.HullCedar);
            // Lower boom bar
            AddBox(verts, tris, colors, new Vector3(0f, 1.25f, 0.14f), new Vector3(2.85f, 0.11f, 0.11f), ArtPalette.HullCedar);

            return FinalizeFlatMesh("WindWake_BoatMast", verts, tris, colors);
        }

        /// <summary>
        /// Subdivided vertex-colored striped sail mesh tailored for SailCloth.shader billowing.
        /// Spans width ~2.9m, height ~2.8m anchored at top yardarm (y = 4.08) down to boom (y = 1.28).
        /// </summary>
        public static Mesh BuildSailMesh(int cols = 12, int rows = 14)
        {
            int c = Mathf.Max(4, cols);
            int r = Mathf.Max(4, rows);
            int vertCount = (c + 1) * (r + 1);

            Vector3[] verts = new Vector3[vertCount];
            Vector3[] norms = new Vector3[vertCount];
            Vector2[] uvs = new Vector2[vertCount];
            Color[] colors = new Color[vertCount];

            const float topWidth = 2.95f;
            const float bottomWidth = 2.65f;
            const float yBottom = 1.28f;
            const float yTop = 4.06f;
            const float zOffset = 0.16f;

            for (int y = 0; y <= r; y++)
            {
                float v = y / (float)r;
                float width = Mathf.Lerp(bottomWidth, topWidth, v);
                float py = Mathf.Lerp(yBottom, yTop, v);

                // Bold horizontal crimson & cream Wind-Waker-inspired sail stripes + golden center emblem band
                bool isStripe = (y / 2) % 2 == 0;
                Color rowColor = isStripe ? ArtPalette.SailCrimson : ArtPalette.SailCream;

                for (int x = 0; x <= c; x++)
                {
                    float u = x / (float)c;
                    float px = (u - 0.5f) * width;
                    int idx = y * (c + 1) + x;

                    verts[idx] = new Vector3(px, py, zOffset);
                    norms[idx] = Vector3.forward;
                    uvs[idx] = new Vector2(u, v);

                    // Golden diamond crest in the center of the sail
                    float dx = Mathf.Abs(u - 0.5f);
                    float dy = Mathf.Abs(v - 0.52f);
                    bool inCrest = (dx * 1.4f + dy) < 0.22f;
                    colors[idx] = inCrest ? ArtPalette.SurgeGold : rowColor;
                }
            }

            int[] tris = new int[c * r * 6];
            int t = 0;
            for (int y = 0; y < r; y++)
            {
                for (int x = 0; x < c; x++)
                {
                    int bl = y * (c + 1) + x;
                    int br = bl + 1;
                    int tl = bl + (c + 1);
                    int tr = tl + 1;

                    tris[t++] = bl;
                    tris[t++] = tl;
                    tris[t++] = br;

                    tris[t++] = br;
                    tris[t++] = tl;
                    tris[t++] = tr;
                }
            }

            Mesh mesh = new Mesh { name = "WindWake_SailClothMesh" };
            mesh.SetVertices(verts);
            mesh.SetNormals(norms);
            mesh.SetUVs(0, uvs);
            mesh.SetColors(colors);
            mesh.SetTriangles(tris, 0);
            mesh.RecalculateBounds();
            return mesh;
        }

        public static Mesh BuildPennantMesh()
        {
            List<Vector3> verts = new List<Vector3>();
            List<int> tris = new List<int>();
            List<Color> colors = new List<Color>();

            // Tapered pennant ribbon pointing along +Z so rotating it to WindDirection reads immediately
            Vector3 p0 = new Vector3(0f, 0.16f, 0f);
            Vector3 p1 = new Vector3(0f, -0.16f, 0f);
            Vector3 p2 = new Vector3(0f, 0.08f, 0.75f);
            Vector3 p3 = new Vector3(0f, -0.08f, 0.75f);
            Vector3 tip = new Vector3(0f, 0f, 1.55f);

            // Double-sided triangles
            AddQuad(verts, tris, colors, p0, p2, p3, p1, ArtPalette.SailCrimson);
            AddQuad(verts, tris, colors, p1, p3, p2, p0, ArtPalette.SailCrimson);
            AddTriangle(verts, tris, colors, p2, tip, p3, ArtPalette.SurgeGold);
            AddTriangle(verts, tris, colors, p3, tip, p2, ArtPalette.SurgeGold);

            return FinalizeFlatMesh("WindWake_MastPennant", verts, tris, colors);
        }

        private static void AddTriangle(List<Vector3> verts, List<int> tris, List<Color> colors, Vector3 a, Vector3 b, Vector3 c, Color col)
        {
            int idx = verts.Count;
            verts.Add(a);
            verts.Add(b);
            verts.Add(c);
            tris.Add(idx);
            tris.Add(idx + 1);
            tris.Add(idx + 2);
            colors.Add(col);
            colors.Add(col);
            colors.Add(col);
        }

        private static void AddQuad(List<Vector3> verts, List<int> tris, List<Color> colors, Vector3 a, Vector3 b, Vector3 c, Vector3 d, Color col)
        {
            AddTriangle(verts, tris, colors, a, b, c, col);
            AddTriangle(verts, tris, colors, a, c, d, col);
        }

        private static void AddBox(List<Vector3> verts, List<int> tris, List<Color> colors, Vector3 center, Vector3 size, Color col)
        {
            Vector3 h = size * 0.5f;
            Vector3 p000 = center + new Vector3(-h.x, -h.y, -h.z);
            Vector3 p100 = center + new Vector3( h.x, -h.y, -h.z);
            Vector3 p110 = center + new Vector3( h.x,  h.y, -h.z);
            Vector3 p010 = center + new Vector3(-h.x,  h.y, -h.z);
            Vector3 p001 = center + new Vector3(-h.x, -h.y,  h.z);
            Vector3 p101 = center + new Vector3( h.x, -h.y,  h.z);
            Vector3 p111 = center + new Vector3( h.x,  h.y,  h.z);
            Vector3 p011 = center + new Vector3(-h.x,  h.y,  h.z);

            AddQuad(verts, tris, colors, p001, p101, p111, p011, col); // +Z
            AddQuad(verts, tris, colors, p100, p000, p010, p110, col); // -Z
            AddQuad(verts, tris, colors, p010, p011, p111, p110, col); // +Y
            AddQuad(verts, tris, colors, p000, p100, p101, p001, col); // -Y
            AddQuad(verts, tris, colors, p101, p100, p110, p111, col); // +X
            AddQuad(verts, tris, colors, p000, p001, p011, p010, col); // -X
        }

        private static Mesh FinalizeFlatMesh(string name, List<Vector3> verts, List<int> tris, List<Color> colors)
        {
            Mesh mesh = new Mesh { name = name };
            mesh.SetVertices(verts);
            mesh.SetTriangles(tris, 0);
            mesh.SetColors(colors);
            mesh.RecalculateNormals();
            mesh.RecalculateBounds();
            return mesh;
        }
    }
}
