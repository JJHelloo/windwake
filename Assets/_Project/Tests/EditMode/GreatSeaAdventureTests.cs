using NUnit.Framework;
using UnityEngine;
using WindWake.Core.State;
using WindWake.World.Islands;

namespace WindWake.Tests.EditMode
{
    public sealed class GreatSeaAdventureTests
    {
        [Test]
        public void ProceduralIslandTerrain_ProducesValidSummitAndCoastline()
        {
            IslandDefinition citadel = new IslandDefinition
            {
                Id = "test-citadel",
                DisplayName = "Tempest Citadel",
                Center = Vector3.zero,
                Radius = 60f,
                PeakHeight = 28f,
                Style = IslandStyle.Citadel,
                Seed = 12.6f
            };

            float centerY = ProceduralIslandGenerator.EvaluateIslandHeight(citadel, 0f, 0f);
            float farOceanY = ProceduralIslandGenerator.EvaluateIslandHeight(citadel, 120f, 120f);

            Assert.Greater(centerY, 20f, "Citadel summit plateau should rise high above sea level.");
            Assert.Less(farOceanY, 0f, "Points far outside island radius should sit below sea level.");

            Mesh mesh = ProceduralIslandGenerator.BuildTerrainMesh(citadel);
            try
            {
                Assert.Greater(mesh.vertexCount, 1000);
                Assert.AreEqual(mesh.vertexCount, mesh.colors.Length);
                Assert.AreEqual(mesh.vertexCount, mesh.normals.Length);
            }
            finally
            {
                Object.DestroyImmediate(mesh);
            }
        }

        [Test]
        public void ProgressionManager_AppliesUpgradeMultipliersCorrectly()
        {
            GameObject go = new GameObject("TestProgression");
            try
            {
                ProgressionManager prog = go.AddComponent<ProgressionManager>();
                prog.ResetSave();

                Assert.AreEqual(5, prog.MaxHearts);
                Assert.AreEqual(1.0f, prog.SwordDamageMultiplier, 0.001f);
                Assert.AreEqual(2, prog.CannonDamage);

                prog.AddGold(1000);
                Assert.IsTrue(prog.BuyHeartContainer());
                Assert.IsTrue(prog.BuyGaleBlade());
                Assert.IsTrue(prog.BuySwiftSail());
                Assert.IsTrue(prog.BuyHeavyCannon());

                Assert.AreEqual(6, prog.MaxHearts);
                Assert.Greater(prog.SwordDamageMultiplier, 1.5f);
                Assert.Greater(prog.SailSpeedMultiplier, 1.2f);
                Assert.AreEqual(4, prog.CannonDamage);
            }
            finally
            {
                Object.DestroyImmediate(go);
            }
        }
    }
}
