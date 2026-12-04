using System;
using UnityEngine;
using WindWake.Core.Audio;
using WindWake.Core.Input;
using WindWake.Sailing.Wind;
using WindWake.World.Ocean;

namespace WindWake.Sailing.Boat
{
    /// <summary>
    /// Physics-driven stylized sailboat controller for Milestone 1:
    /// - 4-point pontoon buoyancy synced with OceanWaveSampler
    /// - Momentum & anisotropic keel carving hydrodynamics
    /// - Articulated rudder turning & auto-trimming billowing sail
    /// - Crosswind Surge boost mechanic (charge on crosswind sweet spot, burst on Shift)
    /// - Wave Hop jump with wave-crest launch bonus & coyote grace window
    /// </summary>
    [RequireComponent(typeof(Rigidbody))]
    public sealed class BoatController : MonoBehaviour
    {
        private static readonly int BillowProp = Shader.PropertyToID("_BillowAmount");
        private static readonly int FlutterAmountProp = Shader.PropertyToID("_FlutterAmount");
        private static readonly int FlutterSpeedProp = Shader.PropertyToID("_FlutterSpeed");
        private static readonly int SurgeGlowProp = Shader.PropertyToID("_SurgeGlow");

        [Header("References")]
        [SerializeField] private BoatConfig config;
        [SerializeField] private SailingInputReader inputReader;
        [SerializeField] private WindSystem windSystem;
        [SerializeField] private OceanWaveSampler oceanSampler;
        [SerializeField] private ProceduralSeaAudio seaAudio;

        [Header("Visual Rig References")]
        [SerializeField] private Transform rudderPivot;
        [SerializeField] private Transform mastPivot;
        [SerializeField] private Transform pennantPivot;
        [SerializeField] private MeshRenderer sailRenderer;
        [SerializeField] private BoatWakeEffect wakeEffect;

        private Rigidbody _rb;
        private Material _sailRuntimeMaterial;

        private float _currentYawVelocity;
        private float _smoothedRudderAngle;
        private float _smoothedSailYaw;
        private float _smoothedBillow;
        private float _smoothedBankAngle;

        private float _surgeCharge;
        private float _surgeTimer;
        private bool _wasInCrosswindSweetSpot;

        private float _hopCooldownTimer;
        private float _coyoteWaterTimer;
        private bool _wasInWater = true;
        private float _lastCrestFactor;
        private float _airbornePeakHeight;

        public BoatConfig Config => config;
        public float ForwardSpeed { get; private set; }
        public float HorizontalSpeed { get; private set; }
        public float SpeedNormalized => config != null
            ? Mathf.Clamp01(HorizontalSpeed / Mathf.Max(1f, config.SurgeTopSpeed))
            : 0f;
        public float SurgeCharge => _surgeCharge;
        public bool IsSurging => _surgeTimer > 0f;
        public bool CanActivateSurge => !IsSurging && config != null && _surgeCharge >= config.SurgeMinActivationCharge;
        public bool IsInWater => _coyoteWaterTimer > 0f;
        public bool CanWaveHop => _hopCooldownTimer <= 0f && _coyoteWaterTimer > 0f;
        public SailWindEvaluation LastWindEvaluation { get; private set; }

        public event Action OnWaveHop;
        public event Action<float> OnWaterLanding;
        public event Action OnSurgeActivated;
        public event Action OnCrosswindSweetSpotEntered;

        public void Initialize(
            BoatConfig boatConfig,
            SailingInputReader input,
            WindSystem wind,
            OceanWaveSampler ocean,
            ProceduralSeaAudio audio,
            Transform rudder,
            Transform mast,
            Transform pennant,
            MeshRenderer sailMeshRenderer,
            BoatWakeEffect wake)
        {
            config = boatConfig;
            inputReader = input;
            windSystem = wind;
            oceanSampler = ocean;
            seaAudio = audio;
            rudderPivot = rudder;
            mastPivot = mast;
            pennantPivot = pennant;
            sailRenderer = sailMeshRenderer;
            wakeEffect = wake;

            ConfigureRigidbody();
            CacheSailMaterial();
        }

        private void Awake()
        {
            if (config == null) config = BoatConfig.CreateRuntimeDefault();
            ConfigureRigidbody();
            CacheSailMaterial();
        }

        private void ConfigureRigidbody()
        {
            if (_rb == null) _rb = GetComponent<Rigidbody>();
            _rb.mass = 1.0f;
            _rb.linearDamping = 0.08f;
            _rb.angularDamping = 2.4f;
            _rb.useGravity = true;
            _rb.interpolation = RigidbodyInterpolation.Interpolate;
            _rb.collisionDetectionMode = CollisionDetectionMode.ContinuousDynamic;
        }

        private void CacheSailMaterial()
        {
            if (sailRenderer != null && _sailRuntimeMaterial == null)
            {
                _sailRuntimeMaterial = sailRenderer.material;
            }
        }

        private void Update()
        {
            if (config == null) return;

            float dt = Time.deltaTime;
            if (_hopCooldownTimer > 0f) _hopCooldownTimer = Mathf.Max(0f, _hopCooldownTimer - dt);

            if (inputReader != null)
            {
                if (inputReader.HopPressedThisFrame && CanWaveHop)
                {
                    PerformWaveHop();
                }

                if (inputReader.SurgePressedThisFrame && CanActivateSurge)
                {
                    ActivateCrosswindSurge();
                }
            }

            UpdateVisualRig(dt);

            if (wakeEffect != null)
            {
                wakeEffect.UpdateWake(SpeedNormalized, IsSurging, IsInWater);
            }

            if (seaAudio != null)
            {
                float windNorm = windSystem != null ? windSystem.WindIntensityNormalized : 0.5f;
                seaAudio.UpdateSailingTelemetry(SpeedNormalized, windNorm, IsSurging, !IsInWater);
            }
        }

        private void FixedUpdate()
        {
            if (config == null || _rb == null) return;

            float dt = Time.fixedDeltaTime;
            IOceanSurface ocean = oceanSampler;

            // 1. 4-point pontoon buoyancy & wave surface contact
            int submergedPoints = ApplyFourPointBuoyancy(ocean, out float maxCrest);
            _lastCrestFactor = maxCrest;

            bool currentlyInWater = submergedPoints > 0;
            if (currentlyInWater)
            {
                if (!_wasInWater && _airbornePeakHeight > 1.25f)
                {
                    float impact = Mathf.Clamp01((_airbornePeakHeight - 0.8f) / 3.8f);
                    seaAudio?.PlayWaterSplash(impact);
                    OnWaterLanding?.Invoke(impact);
                }

                _coyoteWaterTimer = config.HopCoyoteWindow;
                _airbornePeakHeight = 0f;
            }
            else
            {
                _coyoteWaterTimer = Mathf.Max(0f, _coyoteWaterTimer - dt);
                float sampleH = ocean != null ? ocean.Sample(transform.position).Height : 0f;
                _airbornePeakHeight = Mathf.Max(_airbornePeakHeight, transform.position.y - sampleH);
                // Crisp arcade gravity feel while hopping over waves
                _rb.AddForce(Physics.gravity * (config.AirborneGravityMultiplier - 1f), ForceMode.Acceleration);
            }

            _wasInWater = currentlyInWater;

            // 2. Evaluate wind polar curve & update Crosswind Surge state
            LastWindEvaluation = windSystem != null
                ? windSystem.EvaluateBoatHeading(transform.forward)
                : new SailWindEvaluation(0.85f, PointOfSail.Downwind, false, 0f, 0f);

            UpdateSurgeTimers(dt);

            // 3. Apply sail propulsion, anisotropic keel carving, and rudder turning
            ApplySailingHydrodynamics(dt, currentlyInWater);
            ApplyRudderSteering(dt, currentlyInWater);
            StabilizePitchAndRoll(dt);

            // 4. Update public telemetry
            Vector3 planarVel = new Vector3(_rb.linearVelocity.x, 0f, _rb.linearVelocity.z);
            HorizontalSpeed = planarVel.magnitude;
            Vector3 planarFwd = new Vector3(transform.forward.x, 0f, transform.forward.z).normalized;
            ForwardSpeed = Vector3.Dot(planarVel, planarFwd);
        }

        private int ApplyFourPointBuoyancy(IOceanSurface ocean, out float maxCrest)
        {
            Vector3[] localPoints =
            {
                config.BowSample,
                config.SternSample,
                config.PortSample,
                config.StarboardSample
            };

            int submerged = 0;
            maxCrest = 0f;
            float invCount = 1f / localPoints.Length;

            for (int i = 0; i < localPoints.Length; i++)
            {
                Vector3 worldPt = transform.TransformPoint(localPoints[i]);
                OceanSample sample = ocean != null
                    ? ocean.Sample(worldPt)
                    : new OceanSample(0f, Vector3.up, 0f);

                maxCrest = Mathf.Max(maxCrest, sample.CrestFactor);

                float waterY = sample.Height + config.WaterDraftOffset;
                float depth = waterY - worldPt.y;
                if (depth > 0f)
                {
                    submerged++;
                    Vector3 pointVel = _rb.GetPointVelocity(worldPt);
                    float upForce = depth * config.BuoyancySpring - pointVel.y * config.BuoyancyDamping;
                    upForce = Mathf.Max(0f, upForce);
                    _rb.AddForceAtPosition(Vector3.up * (upForce * invCount), worldPt, ForceMode.Acceleration);
                }
            }

            return submerged;
        }

        private void UpdateSurgeTimers(float dt)
        {
            if (_surgeTimer > 0f)
            {
                _surgeTimer = Mathf.Max(0f, _surgeTimer - dt);
                _surgeCharge = Mathf.Clamp01(_surgeTimer / config.SurgeDurationSeconds);
                _wasInCrosswindSweetSpot = false;
                return;
            }

            bool inSweetSpot = LastWindEvaluation.IsCrosswindSweetSpot && HorizontalSpeed > 3.5f;
            if (inSweetSpot)
            {
                if (!_wasInCrosswindSweetSpot)
                {
                    seaAudio?.PlaySweetSpotChime();
                    OnCrosswindSweetSpotEntered?.Invoke();
                }

                _surgeCharge = Mathf.Clamp01(_surgeCharge + config.SurgeChargeRatePerSec * dt);
            }
            else if (config.SurgePassiveDecayPerSec > 0f)
            {
                _surgeCharge = Mathf.Max(0f, _surgeCharge - config.SurgePassiveDecayPerSec * dt);
            }

            _wasInCrosswindSweetSpot = inSweetSpot;
        }

        private void ApplySailingHydrodynamics(float dt, bool inWater)
        {
            float throttleInput = inputReader != null ? inputReader.Throttle : 0f;

            Vector3 planarFwd = new Vector3(transform.forward.x, 0f, transform.forward.z).normalized;
            Vector3 planarRight = Vector3.Cross(Vector3.up, planarFwd).normalized;

            Vector3 vel = _rb.linearVelocity;
            float fwdSpeed = Vector3.Dot(vel, planarFwd);
            float lateralSpeed = Vector3.Dot(vel, planarRight);

            if (inWater)
            {
                // Auto-sail baseline when neutral or pushing W; gentle braking/reversing with S
                float sailTrimFactor = throttleInput >= -0.05f
                    ? Mathf.Lerp(0.76f, 1.08f, Mathf.Clamp01(throttleInput))
                    : 0f;

                float topSpeed = IsSurging ? config.SurgeTopSpeed : config.BaseTopSpeed * Mathf.Max(0.32f, LastWindEvaluation.Efficiency);
                float windFactor = windSystem != null ? Mathf.Lerp(0.85f, 1.15f, windSystem.WindIntensityNormalized) : 1f;
                topSpeed *= windFactor;

                if (sailTrimFactor > 0f)
                {
                    float accel = config.SailAccelerationForce * LastWindEvaluation.Efficiency * sailTrimFactor;
                    if (IsSurging) accel *= 1.85f;

                    float speedRoom = Mathf.Clamp01(1f - (fwdSpeed / Mathf.Max(1f, topSpeed)));
                    _rb.AddForce(planarFwd * (accel * (0.28f + 0.72f * speedRoom)), ForceMode.Acceleration);
                }
                else
                {
                    // Reverse oar / sail furling brake for tight docking near beaches
                    _rb.AddForce(planarFwd * (throttleInput * config.ReverseOarForce), ForceMode.Acceleration);
                }

                // Anisotropic keel hydrodynamics: high lateral grip for crisp carving, low forward drag for lively glide
                Vector3 lateralKill = -planarRight * (lateralSpeed * config.LateralKeelGrip);
                Vector3 forwardDrag = -planarFwd * (fwdSpeed * config.LongitudinalDrag);
                _rb.AddForce(lateralKill + forwardDrag, ForceMode.Acceleration);
            }
            else
            {
                // Minimal air drag while hopping across waves
                _rb.AddForce(-planarFwd * (fwdSpeed * 0.08f), ForceMode.Acceleration);
            }
        }

        private void ApplyRudderSteering(float dt, bool inWater)
        {
            float steerInput = inputReader != null ? inputReader.Steer : 0f;

            // Snappy rudder turning scaled by speed, with a responsive minimum pivot rate so docking never feels sluggish
            float speedFactor = Mathf.Clamp01(HorizontalSpeed / 10f);
            float maxTurnDeg = Mathf.Lerp(config.MinPivotTurnRateDeg, config.RudderTurnRateDeg, speedFactor);
            if (!inWater) maxTurnDeg *= 0.35f;

            float targetYawDegPerSec = steerInput * maxTurnDeg;
            _currentYawVelocity = Mathf.Lerp(_currentYawVelocity, targetYawDegPerSec, dt * config.TurnResponsiveness);

            Quaternion deltaYaw = Quaternion.Euler(0f, _currentYawVelocity * dt, 0f);
            _rb.MoveRotation(_rb.rotation * deltaYaw);

            // Dynamic carving lean into turns
            float targetBank = -steerInput * config.CarvingBankAngleDeg * Mathf.Clamp01(HorizontalSpeed / 12f);
            _smoothedBankAngle = Mathf.Lerp(_smoothedBankAngle, targetBank, dt * 5f);
        }

        private void StabilizePitchAndRoll(float dt)
        {
            Vector3 euler = transform.eulerAngles;
            float pitch = NormalizeSignedAngle(euler.x);
            float roll = NormalizeSignedAngle(euler.z);

            float targetRoll = _smoothedBankAngle;
            float pitchError = Mathf.Clamp(pitch, -config.MaxPitchDegrees, config.MaxPitchDegrees) - pitch;
            float rollError = (Mathf.Clamp(roll, -config.MaxRollDegrees, config.MaxRollDegrees) - roll)
                            + (targetRoll - roll) * 0.35f;

            // Gentle upright restoration torque keeps buoyancy playful without ever capsizing
            Vector3 localTorque = new Vector3(
                pitchError * config.UprightStabilizerStrength * Mathf.Deg2Rad,
                0f,
                rollError * config.UprightStabilizerStrength * Mathf.Deg2Rad);
            _rb.AddRelativeTorque(localTorque, ForceMode.Acceleration);

            // Clamp extreme roll/pitch angles hard as a safety net
            if (Mathf.Abs(pitch) > config.MaxPitchDegrees + 6f || Mathf.Abs(roll) > config.MaxRollDegrees + 8f)
            {
                float clampedPitch = Mathf.Clamp(pitch, -config.MaxPitchDegrees, config.MaxPitchDegrees);
                float clampedRoll = Mathf.Clamp(roll, -config.MaxRollDegrees, config.MaxRollDegrees);
                _rb.MoveRotation(Quaternion.Euler(clampedPitch, euler.y, clampedRoll));
            }
        }

        private void PerformWaveHop()
        {
            _hopCooldownTimer = config.HopCooldown;
            _coyoteWaterTimer = 0f;

            // Reward hopping off a wave crest with extra hang-time!
            float crestBonus = _lastCrestFactor * config.WaveCrestBonusImpulse;
            Vector3 vel = _rb.linearVelocity;
            if (vel.y < 0f) vel.y = 0f;
            vel.y += config.WaveHopImpulse + crestBonus;
            _rb.linearVelocity = vel;

            // Crisp upward bow pitch kick for stylized jump feel
            _rb.AddRelativeTorque(new Vector3(-1.8f, 0f, 0f), ForceMode.VelocityChange);

            seaAudio?.PlayWaveHop();
            OnWaveHop?.Invoke();
        }

        private void ActivateCrosswindSurge()
        {
            float chargeRatio = Mathf.Clamp01(_surgeCharge);
            _surgeTimer = config.SurgeDurationSeconds * Mathf.Lerp(0.55f, 1.0f, chargeRatio);

            Vector3 planarFwd = new Vector3(transform.forward.x, 0f, transform.forward.z).normalized;
            _rb.AddForce(planarFwd * config.SurgeActivationImpulse, ForceMode.VelocityChange);

            seaAudio?.PlaySurgeActivate();
            OnSurgeActivated?.Invoke();
        }

        private void UpdateVisualRig(float dt)
        {
            // 1. Articulated rudder blade follows steering input
            float steerInput = inputReader != null ? inputReader.Steer : 0f;
            float targetRudder = -steerInput * 36f;
            _smoothedRudderAngle = Mathf.Lerp(_smoothedRudderAngle, targetRudder, dt * 11f);
            if (rudderPivot != null)
            {
                rudderPivot.localRotation = Quaternion.Euler(0f, _smoothedRudderAngle, 0f);
            }

            // 2. Sail yardarm trims cleanly relative to wind angle so player feels the sail catch the breeze
            float targetSailYaw = Mathf.Clamp(LastWindEvaluation.SignedAngleToWindDeg * 0.42f, -48f, 48f);
            _smoothedSailYaw = Mathf.Lerp(_smoothedSailYaw, targetSailYaw, dt * 4.5f);
            if (mastPivot != null)
            {
                mastPivot.localRotation = Quaternion.Euler(0f, _smoothedSailYaw, 0f);
            }

            // 3. Masthead pennant always whips straight downwind
            if (pennantPivot != null && windSystem != null)
            {
                Vector3 localWind = transform.InverseTransformDirection(windSystem.WindDirection);
                float pennantYaw = Mathf.Atan2(localWind.x, localWind.z) * Mathf.Rad2Deg;
                float whip = Mathf.Sin(Time.time * 12f) * 8f;
                pennantPivot.localRotation = Quaternion.Euler(0f, pennantYaw + whip, 0f);
            }

            // 4. Drive SailCloth.shader billow, luffing flutter, and golden Surge edge glow
            if (_sailRuntimeMaterial != null)
            {
                bool inIrons = LastWindEvaluation.PointOfSail == PointOfSail.InIrons;
                float targetBillow = inIrons
                    ? 0.08f
                    : Mathf.Lerp(0.32f, 1.05f, LastWindEvaluation.Efficiency) * (IsSurging ? 1.25f : 1.0f);
                _smoothedBillow = Mathf.Lerp(_smoothedBillow, targetBillow, dt * 5f);

                float flutterAmt = inIrons ? 0.20f : (IsSurging ? 0.12f : 0.055f);
                float flutterSpd = inIrons ? 16f : (IsSurging ? 14f : 7.5f);
                float surgeGlow = IsSurging
                    ? 1.25f
                    : (LastWindEvaluation.IsCrosswindSweetSpot ? Mathf.Lerp(0.35f, 0.85f, _surgeCharge) : _surgeCharge * 0.25f);

                _sailRuntimeMaterial.SetFloat(BillowProp, _smoothedBillow);
                _sailRuntimeMaterial.SetFloat(FlutterAmountProp, flutterAmt);
                _sailRuntimeMaterial.SetFloat(FlutterSpeedProp, flutterSpd);
                _sailRuntimeMaterial.SetFloat(SurgeGlowProp, surgeGlow);
            }
        }

        private static float NormalizeSignedAngle(float angleDeg)
        {
            angleDeg %= 360f;
            if (angleDeg > 180f) angleDeg -= 360f;
            if (angleDeg < -180f) angleDeg += 360f;
            return angleDeg;
        }
    }
}
