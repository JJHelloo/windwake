using UnityEngine;
using WindWake.Core.Config;

namespace WindWake.World.Encounters
{
    public enum EnemyArchetype
    {
        ShellCharger,
        RuneTurret
    }

    /// <summary>
    /// Island & Watchtower enemy guardian supporting ShellCharger (melee lunge with glowing telegraph)
    /// and RuneTurret (ranged energy orb reflectable via Directional Parry).
    /// </summary>
    public sealed class EnemyGuardian : MonoBehaviour
    {
        [SerializeField] private EnemyArchetype archetype = EnemyArchetype.ShellCharger;
        [SerializeField] private float maxHp = 6f;
        [SerializeField] private float aggroRange = 24f;
        [SerializeField] private float windupSeconds = 0.6f;

        public float CurrentHp { get; private set; }
        public bool IsAlive => CurrentHp > 0f;
        public bool IsStaggered => _staggerTimer > 0f;
        public bool IsTelegraphing => _windupTimer > 0f;
        public EnemyArchetype Archetype => archetype;

        private Transform _target;
        private float _windupTimer;
        private float _staggerTimer;
        private float _cooldownTimer;

        public void Initialize(EnemyArchetype type, Transform playerTarget)
        {
            archetype = type;
            _target = playerTarget;
            maxHp = type == EnemyArchetype.ShellCharger ? 6f : 5f;
            CurrentHp = maxHp;
        }

        private void Awake()
        {
            CurrentHp = maxHp;
        }

        public void ApplyDamage(float amount, Vector3 knockbackImpulse)
        {
            if (!IsAlive) return;
            float mult = IsStaggered ? 1.5f : 1.0f;
            CurrentHp = Mathf.Max(0f, CurrentHp - amount * mult);
            transform.position += knockbackImpulse * 0.15f;
            if (!IsAlive)
            {
                gameObject.SetActive(false);
            }
        }

        public void TriggerParryStagger(float duration = 2.6f)
        {
            _staggerTimer = duration;
            _windupTimer = 0f;
        }

        private void Update()
        {
            if (!IsAlive || _target == null) return;
            float dt = Time.deltaTime;

            if (_staggerTimer > 0f)
            {
                _staggerTimer = Mathf.Max(0f, _staggerTimer - dt);
                transform.localRotation = Quaternion.Euler(0f, transform.eulerAngles.y, Mathf.Sin(Time.time * 24f) * 14f);
                return;
            }

            if (_cooldownTimer > 0f) _cooldownTimer = Mathf.Max(0f, _cooldownTimer - dt);

            Vector3 toPlayer = _target.position - transform.position;
            toPlayer.y = 0f;
            float dist = toPlayer.magnitude;
            if (dist > aggroRange) return;

            if (toPlayer.sqrMagnitude > 0.01f)
            {
                transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(toPlayer.normalized), dt * 8f);
            }

            if (_windupTimer > 0f)
            {
                _windupTimer -= dt;
                if (_windupTimer <= 0f)
                {
                    if (archetype == EnemyArchetype.ShellCharger)
                    {
                        transform.position += transform.forward * 4.5f;
                    }
                    _cooldownTimer = 1.6f;
                }
                return;
            }

            if (archetype == EnemyArchetype.ShellCharger && dist > 3.2f)
            {
                transform.position += transform.forward * (5.0f * dt);
            }
            else if (_cooldownTimer <= 0f)
            {
                _windupTimer = windupSeconds;
            }
        }
    }
}
