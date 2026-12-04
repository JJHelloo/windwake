using NUnit.Framework;
using UnityEngine;
using WindWake.Sailing.Boat;
using WindWake.Sailing.Wind;
using WindWake.World.Ocean;

namespace WindWake.Tests.EditMode
{
    public sealed class OceanAndSailingTests
    {
        [Test]
        public void GerstnerWaveSampler_ReturnsFiniteHeightAndUnitNormal()
        {
            OceanConfig config = OceanConfig.CreateRuntimeDefault();
            try
            {
                float maxPossibleAmp = 0f;
                foreach (GerstnerWaveDefinition w in config.Waves)
                {
                    maxPossibleAmp += w.Amplitude;
                }

                for (int i = 0; i < 16; i++)
                {
                    Vector3 pos = new Vector3(i * 7.3f - 40f, 0f, i * -5.1f + 22f);
                    OceanSample sample = OceanWaveSampler.SampleWithConfig(config, pos, i * 0.45f);

                    Assert.IsFalse(float.IsNaN(sample.Height), "Wave height must not be NaN.");
                    Assert.LessOrEqual(Mathf.Abs(sample.Height), maxPossibleAmp + 0.01f, "Height must stay within sum of wave amplitudes.");
                    Assert.AreEqual(1f, sample.Normal.magnitude, 0.01f, "Wave normal must be normalized.");
                    Assert.Greater(sample.Normal.y, 0.25f, "Ocean surface normal should point generally upward.");
                    Assert.GreaterOrEqual(sample.CrestFactor, 0f);
                    Assert.LessOrEqual(sample.CrestFactor, 1f);
                }
            }
            finally
            {
                Object.DestroyImmediate(config);
            }
        }

        [Test]
        public void WindPolarCurve_RewardsCrosswindAndPenalizesHeadwind()
        {
            Vector3 windDir = Vector3.forward; // Wind blowing +Z

            // Crosswind (90 deg right of wind): sweet spot
            SailWindEvaluation crosswind = WindSystem.EvaluatePointOfSail(Vector3.right, windDir);
            Assert.AreEqual(PointOfSail.CrosswindSweetSpot, crosswind.PointOfSail);
            Assert.IsTrue(crosswind.IsCrosswindSweetSpot);
            Assert.GreaterOrEqual(crosswind.Efficiency, 0.95f);

            // Downwind (0 deg): fast, not sweet spot
            SailWindEvaluation downwind = WindSystem.EvaluatePointOfSail(Vector3.forward, windDir);
            Assert.AreEqual(PointOfSail.Downwind, downwind.PointOfSail);
            Assert.IsFalse(downwind.IsCrosswindSweetSpot);
            Assert.Greater(downwind.Efficiency, 0.8f);

            // Headwind / In Irons (180 deg): reduced speed but never zero
            SailWindEvaluation headwind = WindSystem.EvaluatePointOfSail(Vector3.back, windDir);
            Assert.AreEqual(PointOfSail.InIrons, headwind.PointOfSail);
            Assert.IsFalse(headwind.IsCrosswindSweetSpot);
            Assert.Greater(headwind.Efficiency, 0.2f);
            Assert.Less(headwind.Efficiency, 0.35f);
        }

        [Test]
        public void BoatMeshBuilder_GeneratesValidProceduralMeshes()
        {
            Mesh[] meshes =
            {
                BoatMeshBuilder.BuildHullMesh(),
                BoatMeshBuilder.BuildRudderMesh(),
                BoatMeshBuilder.BuildMastAndYardarmMesh(),
                BoatMeshBuilder.BuildSailMesh(),
                BoatMeshBuilder.BuildPennantMesh()
            };

            try
            {
                foreach (Mesh m in meshes)
                {
                    Assert.IsNotNull(m);
                    Assert.Greater(m.vertexCount, 0, $"{m.name} must contain vertices.");
                    Assert.Greater(m.triangles.Length, 0, $"{m.name} must contain triangles.");
                    Assert.AreEqual(m.vertexCount, m.colors.Length, $"{m.name} must have per-vertex colors.");
                    Assert.AreEqual(m.vertexCount, m.normals.Length, $"{m.name} must have normals.");
                }
            }
            finally
            {
                foreach (Mesh m in meshes)
                {
                    if (m != null) Object.DestroyImmediate(m);
                }
            }
        }

        [Test]
        public void InfiniteOceanGrid_GeneratesTieredMeshWithinExpectedBounds()
        {
            Mesh mesh = InfiniteOceanGrid.BuildTieredOceanMesh(64, 1.6f, 500f);
            try
            {
                Assert.AreEqual(65 * 65, mesh.vertexCount);
                Assert.AreEqual(64 * 64 * 6, mesh.triangles.Length);
                Assert.GreaterOrEqual(mesh.bounds.size.x, 1000f);
            }
            finally
            {
                Object.DestroyImmediate(mesh);
            }
        }
    }
}
