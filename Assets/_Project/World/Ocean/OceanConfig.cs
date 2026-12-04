using System;
using UnityEngine;
using WindWake.Core.Config;

namespace WindWake.World.Ocean
{
    [Serializable]
    public struct GerstnerWaveDefinition
    {
        [Range(0f, 360f)] public float DirectionDegrees;
        [Min(1f)] public float Wavelength;
        [Min(0f)] public float Amplitude;
        [Range(0f, 1f)] public float Steepness;
        [Min(0.1f)] public float Speed;

        public Vector2 DirectionNormalized
        {
            get
            {
                float rad = DirectionDegrees * Mathf.Deg2Rad;
                return new Vector2(Mathf.Cos(rad), Mathf.Sin(rad)).normalized;
            }
        }
    }

    [CreateAssetMenu(fileName = "OceanConfig", menuName = "WindWake/Config/Ocean Config")]
    public sealed class OceanConfig : ScriptableObject
    {
        [Header("4-Octave Gerstner Waves (Synced CPU + GPU)")]
        public GerstnerWaveDefinition[] Waves = new[]
        {
            new GerstnerWaveDefinition { DirectionDegrees = 25f,  Wavelength = 34.0f, Amplitude = 0.65f, Steepness = 0.28f, Speed = 1.00f },
            new GerstnerWaveDefinition { DirectionDegrees = 110f, Wavelength = 21.0f, Amplitude = 0.35f, Steepness = 0.22f, Speed = 1.15f },
            new GerstnerWaveDefinition { DirectionDegrees = 200f, Wavelength = 11.5f, Amplitude = 0.16f, Steepness = 0.18f, Speed = 1.35f },
            new GerstnerWaveDefinition { DirectionDegrees = 310f, Wavelength = 6.8f,  Amplitude = 0.08f, Steepness = 0.14f, Speed = 1.60f },
        };

        [Header("Stylized Palette")]
        public Color DeepColor = ArtPalette.OceanDeep;
        public Color MidColor = ArtPalette.OceanMid;
        public Color ShallowColor = ArtPalette.OceanShallow;
        public Color FoamColor = ArtPalette.OceanFoam;

        [Header("Foam & Cel Bands")]
        [Range(0.1f, 0.95f)] public float CrestFoamThreshold = 0.42f;
        [Range(0.01f, 0.25f)] public float FoamBandThreshold = 0.78f;

        [Header("Infinite Grid Mesh")]
        [Min(32)] public int InnerGridResolution = 140;
        [Min(0.5f)] public float InnerCellSize = 1.6f;
        [Min(100f)] public float HorizonExtent = 680f;

        public static OceanConfig CreateRuntimeDefault()
        {
            return CreateInstance<OceanConfig>();
        }
    }
}
