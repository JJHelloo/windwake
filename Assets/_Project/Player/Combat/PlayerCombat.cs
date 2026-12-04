using System;
using UnityEngine;
using WindWake.Core.State;
using WindWake.World.Encounters;

namespace WindWake.Player.Combat
{
    /// <summary>
    /// Snappy reactive combat controller:
    /// - 3-hit melee sword combo with forward lunge & hit-stop freeze frames
    /// - Directional Parry (0.24s window -> hit-stop + 0.50s slow-mo Counter-Slash window)
    /// - Lock-On targeting camera support
    /// </summary>
    public sealed class PlayerCombat : MonoBehaviour
    {
        [SerializeField] private float comboResetWindow = 0.72f;
        [SerializeField] private float parryWindow = 0.24f;
        [SerializeField] private float counterWindow = 0.60f;
        [SerializeField] private ProgressionManager progression;

        public int ComboStep { get; private set; }
        public bool IsParryActive => _parryTimer > 0f;
        public bool IsCounterReady => _counterTimer > 0f;
        public Transform LockedTarget { get; private set; }

        public event Action<float> OnHitStopRequested;
        public event Action<float, float> OnSlowMoRequested;

        private float _attackTimer;
        private float _comboResetTimer;
        private float _parryTimer;
        private float _parryCooldown;
        private float _counterTimer;

        public void Initialize(ProgressionManager prog)
        {
            progression = prog;
        }

        private void Update()
        {
            float dt = Time.deltaTime;
            if (_attackTimer > 0f) _attackTimer = Mathf.Max(0f, _attackTimer - dt);
            if (_parryTimer > 0f) _parryTimer = Mathf.Max(0f, _parryTimer - dt);
            if (_parryCooldown > 0f) _parryCooldown = Mathf.Max(0f, _parryCooldown - dt);
            if (_counterTimer > 0f) _counterTimer = Mathf.Max(0f, _counterTimer - dt);

            if (_comboResetTimer > 0f)
            {
                _comboResetTimer = Mathf.Max(0f, _comboResetTimer - dt);
                if (_comboResetTimer <= 0f) ComboStep = 0;
            }
        }

        public bool TryParry()
        {
            if (_parryCooldown > 0f) return false;
            _parryTimer = parryWindow;
            _parryCooldown = 0.45f;
            return true;
        }

        public void NotifyParrySuccess(EnemyGuardian attacker)
        {
            _parryTimer = 0f;
            _counterTimer = counterWindow;
            attacker?.TriggerParryStagger(2.6f);
            OnHitStopRequested?.Invoke(0.09f);
            OnSlowMoRequested?.Invoke(0.48f, 0.26f);
        }

        public Vector3 TrySwordCombo(EnemyGuardian[] enemies, TempestConstructBoss boss)
        {
            if (_attackTimer > 0f) return Vector3.zero;

            bool isCounter = IsCounterReady;
            if (isCounter)
            {
                _counterTimer = 0f;
                ComboStep = 3;
            }
            else
            {
                ComboStep = (ComboStep % 3) + 1;
            }

            bool isFinisher = ComboStep == 3;
            _attackTimer = isFinisher ? 0.34f : 0.23f;
            _comboResetTimer = comboResetWindow;

            float dmgMult = progression != null ? progression.SwordDamageMultiplier : 1.0f;
            float baseDmg = (isCounter ? 4.0f : isFinisher ? 2.5f : 1.5f) * dmgMult;
            float range = isCounter ? 4.4f : isFinisher ? 3.8f : 3.3f;

            if (enemies != null)
            {
                for (int i = 0; i < enemies.Length; i++)
                {
                    EnemyGuardian e = enemies[i];
                    if (e == null || !e.IsAlive) continue;
                    Vector3 toE = e.transform.position - transform.position;
                    if (toE.magnitude <= range + 1.1f)
                    {
                        e.ApplyDamage(baseDmg, toE.normalized * (isFinisher ? 11f : 5.5f));
                        OnHitStopRequested?.Invoke(isFinisher || isCounter ? 0.08f : 0.045f);
                    }
                }
            }

            if (boss != null && boss.IsAlive && Vector3.Distance(transform.position, boss.transform.position) <= range + 3.4f)
            {
                boss.ApplyDamage(baseDmg);
                OnHitStopRequested?.Invoke(0.085f);
            }

            float lunge = isCounter ? 12.5f : isFinisher ? 9.5f : 6.2f;
            return transform.forward * lunge;
        }

        public void ToggleLockOn(EnemyGuardian[] enemies)
        {
            if (LockedTarget != null)
            {
                LockedTarget = null;
                return;
            }

            Transform best = null;
            float bestDist = 24f;
            if (enemies != null)
            {
                for (int i = 0; i < enemies.Length; i++)
                {
                    if (enemies[i] == null || !enemies[i].IsAlive) continue;
                    float d = Vector3.Distance(transform.position, enemies[i].transform.position);
                    if (d < bestDist)
                    {
                        bestDist = d;
                        best = enemies[i].transform;
                    }
                }
            }
            LockedTarget = best;
        }
    }
}
