using System;
using UnityEngine;

namespace WindWake.World.Islands
{
    public enum IslandStyle
    {
        Atoll,
        Basalt,
        Arch,
        Windmill,
        Forest,
        Starlight,
        Citadel
    }

    [Serializable]
    public sealed class IslandDefinition
    {
        public string Id;
        public string DisplayName;
        public string Subtitle;
        public Vector3 Center;
        public float Radius;
        public float PeakHeight;
        public IslandStyle Style;
        public float Seed;
        public Vector3 DockPosition;
        public Vector3 BeaconPosition;
        public bool BeaconIgnited;
    }

    public sealed class GrappleAnchorData
    {
        public string Id;
        public Vector3 Position;
        public Transform RingTransform;
    }

    public sealed class WindUpdraftData
    {
        public Vector3 Position;
        public float Radius;
        public float Height;
        public float LiftStrength;
    }

    public sealed class TreasureChestData
    {
        public string Id;
        public Vector3 Position;
        public int RewardGold;
        public string RewardLabel;
        public bool Opened;
        public Transform LidPivot;
    }

    public readonly struct IslandGroundSample
    {
        public readonly float Height;
        public readonly bool OnLand;
        public readonly IslandDefinition Island;

        public IslandGroundSample(float height, bool onLand, IslandDefinition island)
        {
            Height = height;
            OnLand = onLand;
            Island = island;
        }
    }
}
