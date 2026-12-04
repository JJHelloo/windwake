using UnityEngine;
using WindWake.Core.Input;

namespace WindWake.Sailing.Wind
{
    public enum PointOfSail
    {
        InIrons = 0,          // Heading directly into the wind (150-180 deg off wind travel)
        CloseHauled = 1,      // Tacking steeply upwind (115-150 deg)
        CrosswindSweetSpot = 2, // Beam & broad reach (50-115 deg): max speed + charges Surge
        Downwind = 3          // Running with the wind at your stern (0-50 deg)
    }

    public readonly struct SailWindEvaluation
    {
        public readonly float Efficiency;
        public readonly PointOfSail PointOfSail;
        public readonly bool IsCrosswindSweetSpot;
        public readonly float AngleToWindTravelDeg;
        public readonly float SignedAngleToWindDeg;

        public SailWindEvaluation(
            float efficiency,
            PointOfSail pointOfSail,
            bool isCrosswindSweetSpot,
            float angleToWindTravelDeg,
            float signedAngleToWindDeg)
        {
            Efficiency = efficiency;
            PointOfSail = pointOfSail;
            IsCrosswindSweetSpot = isCrosswindSweetSpot;
            AngleToWindTravelDeg = angleToWindTravelDeg;
            SignedAngleToWindDeg = signedAngleToWindDeg;
        }
    }

    /// <summary>
    /// Global dynamic wind field with slow organic shifts, gust oscillation, manual Q/E preview shift,
    /// and deterministic polar sailing efficiency evaluation.
    /// </summary>
    public sealed class WindSystem : MonoBehaviour
    {
        [Header("Wind Direction & Gusts")]
        [SerializeField, Range(0f, 360f)] private float baseWindAzimuthDeg = 42f;
        [SerializeField] private float organicDriftDegrees = 14f;
        [SerializeField] private float organicDriftSpeed = 0.055f;
        [SerializeField] private float manualShiftSpeedDegPerSec = 70f;
        [SerializeField] private float baseWindSpeed = 12f;
        [SerializeField] private float gustAmplitude = 2.4f;
        [SerializeField] private float gustFrequency = 0.28f;

        [SerializeField] private SailingInputReader inputReader;

        public float CurrentAzimuthDeg { get; private set; }
        public Vector3 WindDirection { get; private set; } = Vector3.forward;
        public float CurrentWindSpeed { get; private set; } = 12f;
        public float WindIntensityNormalized { get; private set; } = 0.7f;

        public void Initialize(SailingInputReader input)
        {
            inputReader = input;
            UpdateWindState(0f);
        }

        private void Awake()
        {
            UpdateWindState(0f);
        }

        private void Update()
        {
            if (inputReader != null && Mathf.Abs(inputReader.WindShiftDelta) > 0.01f)
            {
                baseWindAzimuthDeg = Mathf.Repeat(
                    baseWindAzimuthDeg + inputReader.WindShiftDelta * manualShiftSpeedDegPerSec * Time.deltaTime,
                    360f);
            }

            UpdateWindState(Time.time);
        }

        private void UpdateWindState(float time)
        {
            float drift = Mathf.Sin(time * organicDriftSpeed) * organicDriftDegrees;
            CurrentAzimuthDeg = Mathf.Repeat(baseWindAzimuthDeg + drift, 360f);

            float rad = CurrentAzimuthDeg * Mathf.Deg2Rad;
            WindDirection = new Vector3(Mathf.Sin(rad), 0f, Mathf.Cos(rad)).normalized;

            float gust = Mathf.Sin(time * gustFrequency) * 0.6f + Mathf.Cos(time * gustFrequency * 1.73f) * 0.4f;
            CurrentWindSpeed = Mathf.Max(4f, baseWindSpeed + gust * gustAmplitude);
            WindIntensityNormalized = Mathf.Clamp01((CurrentWindSpeed - 4f) / 14f);
        }

        public SailWindEvaluation EvaluateBoatHeading(Vector3 boatForward)
        {
            return EvaluatePointOfSail(boatForward, WindDirection);
        }

        /// <summary>
        /// Pure deterministic polar sail curve:
        /// - 0 deg (boat heading == wind travel direction): Downwind (0.85 efficiency)
        /// - 50..115 deg: Crosswind Sweet Spot (1.0 efficiency + charges Surge boost)
        /// - 115..150 deg: Close-Hauled (0.85 -> 0.42 efficiency)
        /// - 150..180 deg: In Irons / Headwind (0.25 efficiency; never a dead stop)
        /// </summary>
        public static SailWindEvaluation EvaluatePointOfSail(Vector3 boatForward, Vector3 windDirection)
        {
            Vector3 fwd = new Vector3(boatForward.x, 0f, boatForward.z);
            Vector3 wind = new Vector3(windDirection.x, 0f, windDirection.z);

            if (fwd.sqrMagnitude < 0.0001f) fwd = Vector3.forward;
            if (wind.sqrMagnitude < 0.0001f) wind = Vector3.forward;

            fwd.Normalize();
            wind.Normalize();

            float signedAngle = Vector3.SignedAngle(fwd, wind, Vector3.up);
            float absAngle = Mathf.Abs(signedAngle);

            if (absAngle >= 50f && absAngle <= 115f)
            {
                // Peak 1.0 across the sweet spot with gentle taper right at edges
                float distFromCenter = Mathf.Abs(absAngle - 82.5f) / 32.5f;
                float eff = Mathf.Lerp(1.0f, 0.94f, distFromCenter * distFromCenter);
                return new SailWindEvaluation(eff, PointOfSail.CrosswindSweetSpot, true, absAngle, signedAngle);
            }

            if (absAngle < 50f)
            {
                float t = absAngle / 50f;
                float eff = Mathf.Lerp(0.84f, 0.94f, t);
                return new SailWindEvaluation(eff, PointOfSail.Downwind, false, absAngle, signedAngle);
            }

            if (absAngle <= 150f)
            {
                float t = (absAngle - 115f) / 35f;
                float eff = Mathf.Lerp(0.92f, 0.40f, t);
                return new SailWindEvaluation(eff, PointOfSail.CloseHauled, false, absAngle, signedAngle);
            }

            float ironsT = (absAngle - 150f) / 30f;
            float ironsEff = Mathf.Lerp(0.40f, 0.24f, ironsT);
            return new SailWindEvaluation(ironsEff, PointOfSail.InIrons, false, absAngle, signedAngle);
        }
    }
}
