Shader "WindWake/StylizedTerrain"
{
    Properties
    {
        _StyleCode ("Biome Style (0=Harbor, 1=Volcanic, 2=Sanctum)", Float) = 0
        _IslandCenter ("Island Center XZ", Vector) = (0, 0, 0, 0)
        _ShadowColor ("Shadow Tint", Color) = (0.169, 0.298, 0.494, 1)
        _ShadowStrength ("Shadow Tint Strength", Range(0, 1)) = 0.52
    }

    SubShader
    {
        Tags
        {
            "RenderType" = "Opaque"
            "RenderPipeline" = "UniversalPipeline"
            "Queue" = "Geometry"
        }

        Pass
        {
            Name "ForwardLit"
            Tags { "LightMode" = "UniversalForward" }
            Cull Back
            ZWrite On

            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile _ _MAIN_LIGHT_SHADOWS _MAIN_LIGHT_SHADOWS_CASCADE _MAIN_LIGHT_SHADOWS_SCREEN
            #pragma multi_compile _ _SHADOWS_SOFT
            #pragma multi_compile_fog

            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Lighting.hlsl"

            CBUFFER_START(UnityPerMaterial)
                float _StyleCode;
                float4 _IslandCenter;
                half4 _ShadowColor;
                half _ShadowStrength;
            CBUFFER_END

            struct Attributes
            {
                float4 positionOS : POSITION;
                float3 normalOS   : NORMAL;
            };

            struct Varyings
            {
                float4 positionCS : SV_POSITION;
                float3 positionWS : TEXCOORD0;
                float3 normalWS   : TEXCOORD1;
                float  fogFactor  : TEXCOORD2;
            };

            float Hash21(float2 p)
            {
                p = frac(p * float2(127.1, 311.7));
                p += dot(p, p + 34.5);
                return frac(p.x * p.y);
            }

            float ValueNoise(float2 p)
            {
                float2 i = floor(p);
                float2 f = frac(p);
                float2 u = f * f * (3.0 - 2.0 * f);
                return lerp(
                    lerp(Hash21(i), Hash21(i + float2(1.0, 0.0)), u.x),
                    lerp(Hash21(i + float2(0.0, 1.0)), Hash21(i + float2(1.0, 1.0)), u.x),
                    u.y);
            }

            float Fbm(float2 p)
            {
                float v = 0.0;
                v += 0.55 * ValueNoise(p);
                v += 0.30 * ValueNoise(p * 2.13 + float2(17.2, 9.4));
                v += 0.15 * ValueNoise(p * 4.41 - float2(5.1, 23.8));
                return v;
            }

            Varyings vert(Attributes IN)
            {
                Varyings OUT;
                VertexPositionInputs posInputs = GetVertexPositionInputs(IN.positionOS.xyz);
                VertexNormalInputs normInputs = GetVertexNormalInputs(IN.normalOS);
                OUT.positionCS = posInputs.positionCS;
                OUT.positionWS = posInputs.positionWS;
                OUT.normalWS = normInputs.normalWS;
                OUT.fogFactor = ComputeFogFactor(posInputs.positionCS.z);
                return OUT;
            }

            half4 frag(Varyings IN) : SV_Target
            {
                float3 normalWS = normalize(IN.normalWS);
                float2 wp = IN.positionWS.xz;
                float wy = IN.positionWS.y;
                float slope = saturate(normalWS.y);

                float nLarge = Fbm(wp * 0.045);
                float nMed = Fbm(wp * 0.19);
                float nFine = ValueNoise(wp * 0.85);

                half3 wetSand = half3(0.58h, 0.46h, 0.28h);
                half3 drySand = lerp(half3(0.86h, 0.74h, 0.46h), half3(0.78h, 0.66h, 0.40h), (half)nMed);
                half3 sandCol = lerp(wetSand, drySand, (half)smoothstep(0.35, 1.55, wy));

                half3 grassDeep = half3(0.11h, 0.40h, 0.16h);
                half3 grassMid = half3(0.18h, 0.56h, 0.20h);
                half3 grassSun = half3(0.36h, 0.68h, 0.22h);
                half3 grassCol = lerp(grassDeep, grassMid, (half)smoothstep(0.25, 0.72, nLarge));
                grassCol = lerp(grassCol, grassSun, (half)(smoothstep(0.42, 0.82, nMed) * 0.68));
                grassCol *= (half)(0.90 + nFine * 0.18);

                float strata = sin(wy * 2.1 + nLarge * 4.5) * 0.5 + 0.5;
                half3 cliffCol;
                if (_StyleCode > 0.5 && _StyleCode < 1.5)
                {
                    cliffCol = lerp(half3(0.22h, 0.19h, 0.21h), half3(0.45h, 0.27h, 0.20h), (half)(strata * 0.55 + nMed * 0.35));
                    grassCol = lerp(half3(0.42h, 0.34h, 0.22h), half3(0.54h, 0.42h, 0.24h), (half)nLarge);
                }
                else if (_StyleCode >= 1.5)
                {
                    cliffCol = lerp(half3(0.46h, 0.48h, 0.52h), half3(0.76h, 0.73h, 0.64h), (half)(strata * 0.6));
                    grassCol = lerp(grassCol, half3(0.42h, 0.56h, 0.44h), (half)(smoothstep(10.0, 15.0, wy) * 0.55));
                }
                else
                {
                    cliffCol = lerp(half3(0.36h, 0.39h, 0.44h), half3(0.60h, 0.58h, 0.54h), (half)(strata * 0.65 + nFine * 0.2));
                }

                half grassMask = (half)smoothstep(2.1 + nLarge * 1.1, 3.6 + nLarge * 1.1, wy);
                half3 albedo = lerp(sandCol, grassCol, grassMask);

                half cliffMask = 1.0h - (half)smoothstep(0.58, 0.80, slope);
                albedo = lerp(albedo, cliffCol, cliffMask);

                // Windfall Harbor cobblestone Town Square & winding hill road
                if (_StyleCode < 0.5)
                {
                    float pathCenterX = sin((wp.y - 36.0) * 0.042) * 5.0;
                    float distToPath = abs(wp.x - pathCenterX);
                    float onRoad = (1.0 - smoothstep(2.8, 5.2, distToPath)) * smoothstep(32.0, 42.0, wp.y) * (1.0 - smoothstep(108.0, 124.0, wp.y));
                    float onPlaza = 1.0 - smoothstep(12.0, 17.5, length(wp - float2(0.0, 62.0)));
                    float cobbleMask = saturate(max(onRoad, onPlaza)) * smoothstep(0.68, 0.86, slope);

                    float2 tileUv = frac(wp * 0.55);
                    float grout = smoothstep(0.04, 0.11, tileUv.x) * smoothstep(0.04, 0.11, tileUv.y)
                                * smoothstep(0.04, 0.11, 1.0 - tileUv.x) * smoothstep(0.04, 0.11, 1.0 - tileUv.y);
                    half3 stoneTile = lerp(half3(0.62h, 0.56h, 0.46h), half3(0.84h, 0.78h, 0.65h), (half)(grout * (0.82 + nFine * 0.24)));
                    albedo = lerp(albedo, stoneTile, (half)(cobbleMask * 0.92));
                }

                float4 shadowCoord = TransformWorldToShadowCoord(IN.positionWS);
                Light mainLight = GetMainLight(shadowCoord);
                half ndotl = saturate(dot(normalWS, mainLight.direction));
                half lit = ndotl * mainLight.shadowAttenuation;

                half3 shaded = lerp(albedo, albedo * _ShadowColor.rgb, _ShadowStrength);
                half3 finalRgb = lerp(shaded, albedo * mainLight.color, smoothstep(0.08h, 0.55h, lit));
                finalRgb += SampleSH(normalWS) * albedo * 0.28h;
                finalRgb = MixFog(finalRgb, IN.fogFactor);

                return half4(finalRgb, 1.0h);
            }
            ENDHLSL
        }

        Pass
        {
            Name "ShadowCaster"
            Tags { "LightMode" = "ShadowCaster" }
            ZWrite On
            ZTest LEqual
            ColorMask 0

            HLSLPROGRAM
            #pragma vertex ShadowPassVertex
            #pragma fragment ShadowPassFragment

            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Shadows.hlsl"

            float3 _LightDirection;

            struct Attributes
            {
                float4 positionOS : POSITION;
                float3 normalOS   : NORMAL;
            };

            struct Varyings
            {
                float4 positionCS : SV_POSITION;
            };

            Varyings ShadowPassVertex(Attributes IN)
            {
                Varyings OUT;
                float3 posWS = TransformObjectToWorld(IN.positionOS.xyz);
                float3 normWS = TransformObjectToWorldNormal(IN.normalOS);
                OUT.positionCS = TransformWorldToHClip(ApplyShadowBias(posWS, normWS, _LightDirection));
                return OUT;
            }

            half4 ShadowPassFragment(Varyings IN) : SV_Target
            {
                return 0;
            }
            ENDHLSL
        }
    }
}
