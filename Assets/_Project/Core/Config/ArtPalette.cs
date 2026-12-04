using UnityEngine;

namespace WindWake.Core.Config
{
    /// <summary>
    /// Shared art-bible color palette for WindWake (Zero External Assets).
    /// All shaders, procedural meshes, lighting, and HUD elements draw from these constants.
    /// </summary>
    public static class ArtPalette
    {
        // Ocean cel bands
        public static readonly Color OceanDeep = new Color(0.055f, 0.302f, 0.573f, 1f);      // #0E4D92
        public static readonly Color OceanMid = new Color(0.094f, 0.522f, 0.780f, 1f);       // #1885C7
        public static readonly Color OceanShallow = new Color(0.180f, 0.827f, 0.776f, 1f);   // #2ED3C6
        public static readonly Color OceanFoam = new Color(0.957f, 0.984f, 1.000f, 1f);      // #F4FBFF

        // Sky & Lighting
        public static readonly Color SunWarm = new Color(1.000f, 0.957f, 0.839f, 1f);        // #FFF4D6
        public static readonly Color ShadowCobalt = new Color(0.169f, 0.298f, 0.494f, 1f);   // #2B4C7E
        public static readonly Color SkyZenith = new Color(0.145f, 0.518f, 0.945f, 1f);      // #2584F1
        public static readonly Color SkyHorizon = new Color(0.710f, 0.922f, 0.992f, 1f);     // #B5EBFD
        public static readonly Color SkyGround = new Color(0.102f, 0.341f, 0.565f, 1f);      // #1A5790
        public static readonly Color FogTint = new Color(0.620f, 0.875f, 0.976f, 1f);        // #9EDFF9

        // Boat & Focal Accents
        public static readonly Color HullCedar = new Color(0.686f, 0.365f, 0.173f, 1f);      // #AF5D2C
        public static readonly Color HullTrim = new Color(0.878f, 0.710f, 0.365f, 1f);       // #E0B55D
        public static readonly Color HullKeel = new Color(0.329f, 0.184f, 0.118f, 1f);       // #542F1E
        public static readonly Color SailCrimson = new Color(0.898f, 0.239f, 0.239f, 1f);    // #E53D3D
        public static readonly Color SailCream = new Color(1.000f, 0.961f, 0.882f, 1f);      // #FFF5E1
        public static readonly Color SurgeGold = new Color(1.000f, 0.820f, 0.278f, 1f);      // #FFD147
        public static readonly Color HeroTunic = new Color(0.180f, 0.722f, 0.361f, 1f);      // #2EB85C
        public static readonly Color OutlineInk = new Color(0.102f, 0.169f, 0.286f, 1f);     // #1A2B49
    }
}
