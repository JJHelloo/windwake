using System;
using UnityEngine;

namespace WindWake.Core.State
{
    /// <summary>
    /// Central runtime state authority for switching between Sailing, OnFoot, Dungeon, and Paused modes.
    /// </summary>
    public sealed class GameStateManager : MonoBehaviour
    {
        public static GameStateManager Instance { get; private set; }

        [SerializeField] private GameMode initialMode = GameMode.Sailing;

        public GameMode CurrentMode { get; private set; }
        public event Action<GameMode, GameMode> OnModeChanged;

        private void Awake()
        {
            if (Instance != null && Instance != this)
            {
                Destroy(gameObject);
                return;
            }

            Instance = this;
            CurrentMode = initialMode;
        }

        private void OnDestroy()
        {
            if (Instance == this)
            {
                Instance = null;
            }
        }

        public void SetMode(GameMode nextMode)
        {
            if (CurrentMode == nextMode)
            {
                return;
            }

            GameMode previous = CurrentMode;
            CurrentMode = nextMode;
            Time.timeScale = nextMode == GameMode.Paused ? 0f : 1f;
            OnModeChanged?.Invoke(previous, nextMode);
        }
    }
}
