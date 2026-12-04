using UnityEngine;
using WindWake.Core.Audio;
using WindWake.Core.State;

namespace WindWake.World.Encounters
{
    public enum BreakablePropKind
    {
        ClayPot,
        GrassBush
    }

    /// <summary>
    /// Interactive Wind-Waker smashable terracotta pot or cuttable grass bush
    /// that shatters on sword impact and awards Rupees or Heart recovery.
    /// </summary>
    public sealed class BreakableProp : MonoBehaviour
    {
        [SerializeField] private BreakablePropKind kind = BreakablePropKind.ClayPot;
        [SerializeField] private int rupeeReward = 10;

        public bool IsBroken { get; private set; }

        public void Initialize(BreakablePropKind propKind, int rewardGold = 10)
        {
            kind = propKind;
            rupeeReward = rewardGold;
        }

        public void Smash(ProgressionManager progression, ProceduralSeaAudio audio)
        {
            if (IsBroken) return;
            IsBroken = true;
            if (progression != null)
            {
                progression.AddGold(rupeeReward);
            }
            if (audio != null)
            {
                audio.PlayCrosswindChime();
            }
            gameObject.SetActive(false);
        }
    }
}
