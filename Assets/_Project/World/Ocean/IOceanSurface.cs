using UnityEngine;

namespace WindWake.World.Ocean
{
    public readonly struct OceanSample
    {
        public readonly float Height;
        public readonly Vector3 Normal;
        public readonly float CrestFactor;

        public OceanSample(float height, Vector3 normal, float crestFactor)
        {
            Height = height;
            Normal = normal;
            CrestFactor = crestFactor;
        }
    }

    /// <summary>
    /// Read-only ocean surface query contract consumed by boat buoyancy, wake VFX, and swimming/salvage systems.
    /// </summary>
    public interface IOceanSurface
    {
        float WaveTime { get; }
        OceanSample Sample(Vector3 worldPosition);
        OceanSample SampleAtTime(Vector3 worldPosition, float time);
    }
}
