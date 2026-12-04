using UnityEngine;

namespace WindWake.Sailing.Boat
{
    [CreateAssetMenu(fileName = "BoatConfig", menuName = "WindWake/Config/Boat Config")]
    public sealed class BoatConfig : ScriptableObject
    {
        [Header("Sailing Speed & Propulsion")]
        [Min(4f)] public float BaseTopSpeed = 18.0f;
        [Min(8f)] public float SurgeTopSpeed = 28.0f;
        [Min(1f)] public float SailAccelerationForce = 24.0f;
        [Min(0.5f)] public float ReverseOarForce = 9.0f;
        [Min(0.1f)] public float LongitudinalDrag = 0.52f;
        [Min(0.5f)] public float LateralKeelGrip = 6.2f;

        [Header("Rudder & Turning")]
        [Min(10f)] public float RudderTurnRateDeg = 85.0f;
        [Min(10f)] public float MinPivotTurnRateDeg = 46.0f;
        [Min(1f)] public float TurnResponsiveness = 7.5f;
        [Range(0f, 22f)] public float CarvingBankAngleDeg = 11.5f;

        [Header("Crosswind Surge / Boost")]
        [Min(0.05f)] public float SurgeChargeRatePerSec = 0.30f;
        [Min(0f)] public float SurgePassiveDecayPerSec = 0.025f;
        [Range(0.15f, 1f)] public float SurgeMinActivationCharge = 0.35f;
        [Min(0.5f)] public float SurgeDurationSeconds = 2.5f;
        [Min(5f)] public float SurgeActivationImpulse = 10.5f;

        [Header("Wave Hop")]
        [Min(2f)] public float WaveHopImpulse = 9.5f;
        [Min(0f)] public float WaveCrestBonusImpulse = 3.2f;
        [Range(0.02f, 0.3f)] public float HopCoyoteWindow = 0.14f;
        [Min(0.2f)] public float HopCooldown = 1.0f;
        [Min(0.5f)] public float AirborneGravityMultiplier = 1.45f;

        [Header("4-Point Buoyancy")]
        [Min(1f)] public float BuoyancySpring = 19.5f;
        [Min(0.5f)] public float BuoyancyDamping = 4.6f;
        [Min(0.2f)] public float WaterDraftOffset = 0.22f;
        [Range(8f, 45f)] public float MaxRollDegrees = 26.0f;
        [Range(8f, 40f)] public float MaxPitchDegrees = 22.0f;
        [Min(1f)] public float UprightStabilizerStrength = 9.0f;

        [Header("Hull Buoyancy Sample Offsets (Local Space)")]
        public Vector3 BowSample = new Vector3(0f, 0f, 2.35f);
        public Vector3 SternSample = new Vector3(0f, 0f, -2.15f);
        public Vector3 PortSample = new Vector3(-1.05f, 0f, 0.1f);
        public Vector3 StarboardSample = new Vector3(1.05f, 0f, 0.1f);

        public static BoatConfig CreateRuntimeDefault()
        {
            return CreateInstance<BoatConfig>();
        }
    }
}
