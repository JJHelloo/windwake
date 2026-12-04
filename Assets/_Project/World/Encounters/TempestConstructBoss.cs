using UnityEngine;

namespace WindWake.World.Encounters
{
    /// <summary>
    /// Multi-phase dungeon boss ("Tempest Construct") guarding the summit arena of Tempest Citadel.
    /// Phase 1: Orbits arena firing parryable energy volleys; Phase 2 (<50% HP): Wind shockwaves & rapid volleys.
    /// </summary>
    public sealed class TempestConstructBoss : MonoBehaviour
    {
        [SerializeField] private float maxHp = 28f;
        public float CurrentHp { get; private set; }
        public bool IsAlive => CurrentHp > 0f;
        public bool IsPhase2 => CurrentHp <= maxHp * 0.5f;
        public bool IsStaggered => _staggerTimer > 0f;

        private Vector3 _arenaCenter;
        private float _orbitAngle;
        private float _staggerTimer;

        public void Initialize(Vector3 arenaCenter)
        {
            _arenaCenter = arenaCenter;
            CurrentHp = maxHp;
            transform.position = arenaCenter + Vector3.up * 4.5f;
        }

        public bool ApplyDamage(float damage)
        {
            if (!IsAlive) return false;
            float mult = IsStaggered ? 1.8f : 0.75f;
            CurrentHp = Mathf.Max(0f, CurrentHp - damage * mult);
            if (!IsAlive)
            {
                gameObject.SetActive(false);
                return true;
            }
            return false;
        }

        public void TriggerParryReflectStagger()
        {
            _staggerTimer = 4.2f;
            ApplyDamage(5f);
        }

        private void Update()
        {
            if (!IsAlive) return;
            float dt = Time.deltaTime;

            if (_staggerTimer > 0f)
            {
                _staggerTimer = Mathf.Max(0f, _staggerTimer - dt);
                Vector3 lowPos = new Vector3(transform.position.x, _arenaCenter.y + 2.1f, transform.position.z);
                transform.position = Vector3.Lerp(transform.position, lowPos, dt * 6f);
                return;
            }

            _orbitAngle += dt * (IsPhase2 ? 0.82f : 0.48f);
            Vector3 desired = _arenaCenter + new Vector3(Mathf.Cos(_orbitAngle) * 11.5f, 4.4f + Mathf.Sin(Time.time * 2.2f) * 0.9f, Mathf.Sin(_orbitAngle) * 11.5f);
            transform.position = Vector3.Lerp(transform.position, desired, dt * 3f);
            transform.Rotate(0f, 35f * dt, 0f, Space.Self);
        }
    }
}
