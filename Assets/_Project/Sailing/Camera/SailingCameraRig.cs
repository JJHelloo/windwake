using UnityEngine;
using WindWake.Core.Input;
using WindWake.Sailing.Boat;
using WindWake.World.Ocean;

namespace WindWake.Sailing.CameraRig
{
    /// <summary>
    /// Speed-reactive third-person sailing camera:
    /// - Smoothly pulls back (9.5m -> 15.5m) and widens FOV (60 -> 75 deg) with boat speed & Surge
    /// - Supports mouse right-drag / right-stick orbit with gentle auto-recentering behind the boat
    /// - Responds to Wave Hop landings and Surge boosts with crisp camera impulse punch
    /// - Keeps camera clearance above Gerstner wave crests
    /// </summary>
    [RequireComponent(typeof(UnityEngine.Camera))]
    public sealed class SailingCameraRig : MonoBehaviour
    {
        [Header("References")]
        [SerializeField] private BoatController targetBoat;
        [SerializeField] private SailingInputReader inputReader;
        [SerializeField] private OceanWaveSampler oceanSampler;

        [Header("Speed-Reactive Framing")]
        [SerializeField] private float baseDistance = 9.5f;
        [SerializeField] private float maxSpeedDistance = 15.5f;
        [SerializeField] private float surgeExtraDistance = 2.0f;
        [SerializeField] private float baseHeight = 4.2f;
        [SerializeField] private float maxSpeedHeight = 5.6f;
        [SerializeField] private float lookAheadOffset = 3.2f;

        [Header("FOV Feel")]
        [SerializeField] private float baseFov = 60f;
        [SerializeField] private float maxSpeedFov = 74f;
        [SerializeField] private float surgeExtraFov = 4.5f;

        [Header("Orbit & Smoothing")]
        [SerializeField] private float followDamping = 6.5f;
        [SerializeField] private float recenterDelay = 1.6f;
        [SerializeField] private float recenterSpeed = 2.6f;
        [SerializeField] private float minPitchDeg = 8f;
        [SerializeField] private float maxPitchDeg = 42f;

        private UnityEngine.Camera _camera;
        private float _yawOffsetDeg;
        private float _pitchDeg = 16.5f;
        private float _timeSinceManualOrbit = 10f;

        private float _smoothedDistance;
        private float _smoothedHeight;
        private float _smoothedFov;
        private Vector3 _smoothedPivotPos;
        private float _shakeTrauma;
        private bool _initialized;

        public void Initialize(BoatController boat, SailingInputReader input, OceanWaveSampler ocean)
        {
            UnsubscribeBoatEvents();
            targetBoat = boat;
            inputReader = input;
            oceanSampler = ocean;
            SubscribeBoatEvents();

            _camera = GetComponent<UnityEngine.Camera>();
            _smoothedDistance = baseDistance;
            _smoothedHeight = baseHeight;
            _smoothedFov = baseFov;

            if (targetBoat != null)
            {
                _smoothedPivotPos = targetBoat.transform.position;
                _initialized = true;
            }
        }

        private void Awake()
        {
            _camera = GetComponent<UnityEngine.Camera>();
            _smoothedDistance = baseDistance;
            _smoothedHeight = baseHeight;
            _smoothedFov = baseFov;
        }

        private void OnEnable()
        {
            SubscribeBoatEvents();
        }

        private void OnDisable()
        {
            UnsubscribeBoatEvents();
        }

        private void SubscribeBoatEvents()
        {
            if (targetBoat == null) return;
            targetBoat.OnWaterLanding += HandleWaterLanding;
            targetBoat.OnSurgeActivated += HandleSurgeActivated;
        }

        private void UnsubscribeBoatEvents()
        {
            if (targetBoat == null) return;
            targetBoat.OnWaterLanding -= HandleWaterLanding;
            targetBoat.OnSurgeActivated -= HandleSurgeActivated;
        }

        private void HandleWaterLanding(float impact)
        {
            _shakeTrauma = Mathf.Clamp01(_shakeTrauma + 0.25f + impact * 0.45f);
        }

        private void HandleSurgeActivated()
        {
            _shakeTrauma = Mathf.Clamp01(_shakeTrauma + 0.35f);
        }

        private void LateUpdate()
        {
            if (targetBoat == null) return;

            float dt = Time.deltaTime;
            if (!_initialized)
            {
                _smoothedPivotPos = targetBoat.transform.position;
                _initialized = true;
            }

            // 1. Orbit input & gentle auto-recenter behind boat heading
            if (inputReader != null && inputReader.IsCameraOrbitActive)
            {
                _timeSinceManualOrbit = 0f;
                _yawOffsetDeg += inputReader.CameraOrbitDelta.x;
                _pitchDeg = Mathf.Clamp(_pitchDeg - inputReader.CameraOrbitDelta.y * 0.65f, minPitchDeg, maxPitchDeg);
            }
            else
            {
                _timeSinceManualOrbit += dt;
                if (_timeSinceManualOrbit >= recenterDelay)
                {
                    _yawOffsetDeg = Mathf.LerpAngle(_yawOffsetDeg, 0f, dt * recenterSpeed);
                    _pitchDeg = Mathf.Lerp(_pitchDeg, 16.5f, dt * recenterSpeed * 0.6f);
                }
            }

            // 2. Smooth speed-reactive distance pullback & FOV expansion
            float speedNorm = targetBoat.SpeedNormalized;
            bool surging = targetBoat.IsSurging;

            float desiredDist = Mathf.Lerp(baseDistance, maxSpeedDistance, speedNorm) + (surging ? surgeExtraDistance : 0f);
            float desiredHeight = Mathf.Lerp(baseHeight, maxSpeedHeight, speedNorm);
            float desiredFov = Mathf.Lerp(baseFov, maxSpeedFov, speedNorm) + (surging ? surgeExtraFov : 0f);

            _smoothedDistance = Mathf.Lerp(_smoothedDistance, desiredDist, dt * 3.8f);
            _smoothedHeight = Mathf.Lerp(_smoothedHeight, desiredHeight, dt * 4.0f);
            _smoothedFov = Mathf.Lerp(_smoothedFov, desiredFov, dt * 4.5f);

            if (_camera != null)
            {
                _camera.fieldOfView = _smoothedFov;
            }

            // 3. Smooth world pivot tracking (damp vertical wave bounce slightly for comfortable horizon)
            Vector3 boatPos = targetBoat.transform.position;
            _smoothedPivotPos.x = Mathf.Lerp(_smoothedPivotPos.x, boatPos.x, dt * followDamping * 1.4f);
            _smoothedPivotPos.z = Mathf.Lerp(_smoothedPivotPos.z, boatPos.z, dt * followDamping * 1.4f);
            _smoothedPivotPos.y = Mathf.Lerp(_smoothedPivotPos.y, boatPos.y, dt * followDamping * 0.75f);

            float boatYaw = targetBoat.transform.eulerAngles.y;
            Quaternion orbitRot = Quaternion.Euler(_pitchDeg, boatYaw + _yawOffsetDeg, 0f);
            Vector3 offset = orbitRot * new Vector3(0f, 0f, -_smoothedDistance);
            Vector3 desiredPos = _smoothedPivotPos + offset + Vector3.up * (_smoothedHeight * 0.42f);

            // Prevent camera from dipping under high Gerstner wave crests
            if (oceanSampler != null)
            {
                float waveY = oceanSampler.Sample(desiredPos).Height;
                desiredPos.y = Mathf.Max(desiredPos.y, waveY + 1.8f);
            }

            // 4. Subtle decaying impulse shake for Surge bursts & Wave Hop splashes
            Vector3 shakeOffset = Vector3.zero;
            if (_shakeTrauma > 0.001f)
            {
                float shakeMag = _shakeTrauma * _shakeTrauma * 0.42f;
                shakeOffset = new Vector3(
                    (Mathf.PerlinNoise(Time.time * 28f, 1.3f) - 0.5f) * 2f,
                    (Mathf.PerlinNoise(3.7f, Time.time * 28f) - 0.5f) * 2f,
                    0f) * shakeMag;
                _shakeTrauma = Mathf.Max(0f, _shakeTrauma - dt * 2.2f);
            }

            transform.position = desiredPos + shakeOffset;

            Vector3 planarFwd = new Vector3(targetBoat.transform.forward.x, 0f, targetBoat.transform.forward.z).normalized;
            Vector3 lookTarget = _smoothedPivotPos + Vector3.up * 1.65f + planarFwd * (lookAheadOffset * (0.6f + speedNorm * 0.75f));
            transform.LookAt(lookTarget, Vector3.up);
        }
    }
}
