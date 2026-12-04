using UnityEngine;
#if ENABLE_INPUT_SYSTEM
using UnityEngine.InputSystem;
#endif
using WindWake.Player.Combat;
using WindWake.Player.Visuals;
using WindWake.World.Islands;
using WindWake.World.Ocean;

namespace WindWake.Player.Controller
{
    /// <summary>
    /// Responsive third-person island traversal controller:
    /// - Camera-relative movement, coyote jump, Dodge Roll (i-frames)
    /// - Paraglider with turquoise Wind Updraft lift
    /// - Grappling Hook zip to golden Grapple Anchor Rings
    /// - Seamless Boat <-> Island Disembark / Board transitions
    /// </summary>
    [RequireComponent(typeof(PlayerVisualRig), typeof(PlayerCombat))]
    public sealed class PlayerController : MonoBehaviour
    {
        [SerializeField] private float runSpeed = 9.4f;
        [SerializeField] private float jumpVelocity = 10.2f;
        [SerializeField] private float dodgeSpeed = 14.5f;
        [SerializeField] private float grappleSpeed = 30f;

        private ProceduralIslandGenerator _islands;
        private OceanWaveSampler _ocean;
        private PlayerVisualRig _rig;
        private PlayerCombat _combat;

        private Vector3 _velocity;
        private bool _isGrounded;
        private bool _isGliding;
        private bool _isGrappling;
        private Vector3 _grappleTarget;
        private float _coyoteTimer;
        private float _dodgeTimer;
        private float _dodgeCooldown;

        public float Stamina { get; private set; } = 1f;
        public bool IsGliding => _isGliding;
        public bool IsGrappling => _isGrappling;

        public void Initialize(ProceduralIslandGenerator islands, OceanWaveSampler ocean, Material toonMat)
        {
            _islands = islands;
            _ocean = ocean;
            _rig = GetComponent<PlayerVisualRig>();
            _combat = GetComponent<PlayerCombat>();
            _rig.BuildRig(toonMat);
        }

        public void SpawnOnBeach(Vector3 pos, Quaternion rot)
        {
            gameObject.SetActive(true);
            transform.SetPositionAndRotation(pos, rot);
            _velocity = Vector3.up * 4f;
            _isGliding = false;
            _isGrappling = false;
            Stamina = 1f;
        }

        private void Update()
        {
            float dt = Time.deltaTime;
            if (_dodgeTimer > 0f) _dodgeTimer = Mathf.Max(0f, _dodgeTimer - dt);
            if (_dodgeCooldown > 0f) _dodgeCooldown = Mathf.Max(0f, _dodgeCooldown - dt);

            ReadInputs(out Vector2 move, out bool jumpDown, out bool jumpHeld, out bool dodgeDown, out bool grappleDown, out bool attackDown, out bool parryDown);

            // Grapple Hook (G)
            if (grappleDown && !_isGrappling && _islands != null)
            {
                GrappleAnchorData anchor = _islands.FindNearestGrappleAnchor(transform.position, 30f);
                if (anchor != null)
                {
                    _isGrappling = true;
                    _isGliding = false;
                    _grappleTarget = anchor.Position;
                }
            }

            if (_isGrappling)
            {
                Vector3 toAnchor = _grappleTarget - transform.position;
                float dist = toAnchor.magnitude;
                if (dist < 1.8f)
                {
                    _isGrappling = false;
                    _velocity = transform.forward * 5.5f + Vector3.up * 8.2f;
                    if (_rig.GrappleLine != null) _rig.GrappleLine.enabled = false;
                }
                else
                {
                    transform.position += toAnchor.normalized * Mathf.Min(dist, grappleSpeed * dt);
                    if (_rig.GrappleLine != null)
                    {
                        _rig.GrappleLine.enabled = true;
                        _rig.GrappleLine.SetPosition(0, transform.position + Vector3.up * 1.1f);
                        _rig.GrappleLine.SetPosition(1, _grappleTarget);
                    }
                }
                return;
            }

            if (parryDown) _combat.TryParry();
            if (attackDown)
            {
                Vector3 lunge = _combat.TrySwordCombo(null, null);
                if (lunge.sqrMagnitude > 0.01f)
                {
                    _velocity.x = lunge.x;
                    _velocity.z = lunge.z;
                }
            }

            Transform cam = Camera.main != null ? Camera.main.transform : transform;
            Vector3 camFwd = Vector3.ProjectOnPlane(cam.forward, Vector3.up).normalized;
            Vector3 camRight = Vector3.ProjectOnPlane(cam.right, Vector3.up).normalized;
            Vector3 moveDir = (camFwd * move.y + camRight * move.x);
            if (moveDir.sqrMagnitude > 1f) moveDir.Normalize();

            if (dodgeDown && _dodgeCooldown <= 0f && _isGrounded)
            {
                _dodgeTimer = 0.34f;
                _dodgeCooldown = 0.52f;
                Vector3 dir = moveDir.sqrMagnitude > 0.01f ? moveDir : transform.forward;
                transform.rotation = Quaternion.LookRotation(dir);
                _velocity.x = dir.x * dodgeSpeed;
                _velocity.z = dir.z * dodgeSpeed;
            }

            if (_isGrounded)
            {
                _coyoteTimer = 0.14f;
                _isGliding = false;
                Stamina = Mathf.Min(1f, Stamina + dt * 0.42f);
            }
            else
            {
                _coyoteTimer = Mathf.Max(0f, _coyoteTimer - dt);
            }

            if (jumpDown && _coyoteTimer > 0f)
            {
                _velocity.y = jumpVelocity;
                _isGrounded = false;
                _coyoteTimer = 0f;
            }
            else if (!_isGrounded && jumpHeld && _velocity.y < 1.2f && Stamina > 0.05f)
            {
                _isGliding = true;
            }
            else if (!jumpHeld || Stamina <= 0.02f)
            {
                _isGliding = false;
            }

            if (_dodgeTimer <= 0f)
            {
                float speed = _isGliding ? 11.2f : runSpeed;
                _velocity.x = Mathf.Lerp(_velocity.x, moveDir.x * speed, dt * 10f);
                _velocity.z = Mathf.Lerp(_velocity.z, moveDir.z * speed, dt * 10f);
                if (moveDir.sqrMagnitude > 0.01f)
                {
                    transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(moveDir), dt * 12f);
                }
            }

            if (_isGliding)
            {
                Stamina = Mathf.Max(0f, Stamina - dt * 0.11f);
                float updraft = _islands != null ? _islands.SampleUpdraftLift(transform.position) : 0f;
                _velocity.y = updraft > 0f
                    ? Mathf.Min(10.5f, _velocity.y + updraft * dt)
                    : Mathf.Max(-2.5f, _velocity.y - 12f * dt);
            }
            else
            {
                _velocity.y -= 24.5f * dt;
            }

            transform.position += _velocity * dt;

            if (_islands != null)
            {
                IslandGroundSample g = _islands.SampleGround(transform.position);
                if (g.OnLand && transform.position.y <= g.Height)
                {
                    transform.position = new Vector3(transform.position.x, g.Height, transform.position.z);
                    if (_velocity.y < 0f) _velocity.y = 0f;
                    _isGrounded = true;
                    _isGliding = false;
                }
                else
                {
                    _isGrounded = false;
                    float waveY = _ocean != null ? _ocean.Sample(transform.position).Height : 0f;
                    if (transform.position.y < waveY - 0.35f)
                    {
                        transform.position = new Vector3(transform.position.x, waveY - 0.35f, transform.position.z);
                        _velocity.y = Mathf.Max(0f, _velocity.y);
                    }
                }
            }

            if (_rig.GliderCanopy != null) _rig.GliderCanopy.SetActive(_isGliding);
        }

        private static void ReadInputs(out Vector2 move, out bool jumpDown, out bool jumpHeld, out bool dodgeDown, out bool grappleDown, out bool attackDown, out bool parryDown)
        {
            move = Vector2.zero;
            jumpDown = jumpHeld = dodgeDown = grappleDown = attackDown = parryDown = false;
#if ENABLE_INPUT_SYSTEM
            Keyboard kb = Keyboard.current;
            if (kb != null)
            {
                if (kb.aKey.isPressed) move.x -= 1f;
                if (kb.dKey.isPressed) move.x += 1f;
                if (kb.wKey.isPressed) move.y += 1f;
                if (kb.sKey.isPressed) move.y -= 1f;
                jumpDown = kb.spaceKey.wasPressedThisFrame;
                jumpHeld = kb.spaceKey.isPressed;
                dodgeDown = kb.leftShiftKey.wasPressedThisFrame;
                grappleDown = kb.gKey.wasPressedThisFrame;
                attackDown = kb.jKey.wasPressedThisFrame;
                parryDown = kb.kKey.wasPressedThisFrame;
            }
            Mouse mouse = Mouse.current;
            if (mouse != null)
            {
                attackDown |= mouse.leftButton.wasPressedThisFrame;
                parryDown |= mouse.rightButton.wasPressedThisFrame;
            }
#else
            move = new Vector2(UnityEngine.Input.GetAxisRaw("Horizontal"), UnityEngine.Input.GetAxisRaw("Vertical"));
            jumpDown = UnityEngine.Input.GetKeyDown(KeyCode.Space);
            jumpHeld = UnityEngine.Input.GetKey(KeyCode.Space);
            dodgeDown = UnityEngine.Input.GetKeyDown(KeyCode.LeftShift);
            grappleDown = UnityEngine.Input.GetKeyDown(KeyCode.G);
            attackDown = UnityEngine.Input.GetMouseButtonDown(0) || UnityEngine.Input.GetKeyDown(KeyCode.J);
            parryDown = UnityEngine.Input.GetMouseButtonDown(1) || UnityEngine.Input.GetKeyDown(KeyCode.K);
#endif
        }
    }
}
