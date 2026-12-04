Shader "WindWake/ToonLit"
{
    Properties
    {
        _BaseColor ("Base Color", Color) = (1, 1, 1, 1)
        _ShadowColor ("Shadow Tint", Color) = (0.169, 0.298, 0.494, 1)
        _Bands ("Lighting Bands", Range(2, 4)) = 3
        _BandSmoothness ("Band Edge Smoothness", Range(0.005, 0.1)) = 0.025
        _ShadowStrength ("Shadow Tint Strength", Range(0, 1)) = 0.65
        _RimColor ("Rim Color", Color) = (1.0, 0.96, 0.86, 1)
        _RimPower ("Rim Power", Range(1, 8)) = 3.5
        _RimThreshold ("Rim Threshold", Range(0.1, 0.95)) = 0.55
        _RimIntensity ("Rim Intensity", Range(0, 1.5)) = 0.45
        [HDR] _EmissionColor ("Emission Color", Color) = (0, 0, 0, 1)
        _OutlineColor ("Outline Color", Color) = (0.102, 0.169, 0.286, 1)
        _OutlineWidth ("Outline Width (m)", Range(0, 0.08)) = 0.022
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
                half4 _BaseColor;
                half4 _ShadowColor;
                half _Bands;
                half _BandSmoothness;
                half _ShadowStrength;
                half4 _RimColor;
                half _RimPower;
                half _RimThreshold;
                half _RimIntensity;
                half4 _EmissionColor;
                half4 _OutlineColor;
                half _OutlineWidth;
            CBUFFER_END

            struct Attributes
            {
                float4 positionOS : POSITION;
                float3 normalOS   : NORMAL;
                half4  color      : COLOR;
            };

            struct Varyings
            {
                float4 positionCS : SV_POSITION;
                float3 positionWS : TEXCOORD0;
                float3 normalWS   : TEXCOORD1;
                half4  color      : COLOR;
                float  fogFactor  : TEXCOORD2;
            };

            Varyings vert(Attributes IN)
            {
                Varyings OUT;
                VertexPositionInputs posInputs = GetVertexPositionInputs(IN.positionOS.xyz);
                VertexNormalInputs normInputs = GetVertexNormalInputs(IN.normalOS);

                OUT.positionCS = posInputs.positionCS;
                OUT.positionWS = posInputs.positionWS;
                OUT.normalWS = normInputs.normalWS;
                OUT.color = IN.color;
                OUT.fogFactor = ComputeFogFactor(posInputs.positionCS.z);
                return OUT;
            }

            half QuantizeBands(half value, half bands, half smoothness)
            {
                half scaled = saturate(value) * bands;
                half idx = floor(scaled);
                half fracPart = frac(scaled);
                half stepped = idx + smoothstep(0.5 - smoothness, 0.5 + smoothness, fracPart);
                return saturate(stepped / bands);
            }

            half4 frag(Varyings IN) : SV_Target
            {
                float3 normalWS = normalize(IN.normalWS);
                float3 viewDirWS = normalize(GetWorldSpaceViewDir(IN.positionWS));

                float4 shadowCoord = TransformWorldToShadowCoord(IN.positionWS);
                Light mainLight = GetMainLight(shadowCoord);

                half ndotl = saturate(dot(normalWS, mainLight.direction) * 0.5 + 0.5);
                half litSignal = ndotl * mainLight.shadowAttenuation;
                half band = QuantizeBands(litSignal, max(2.0h, _Bands), _BandSmoothness);

                half3 albedo = _BaseColor.rgb * IN.color.rgb;
                half3 shadedTint = lerp(albedo, albedo * _ShadowColor.rgb, _ShadowStrength);
                half3 litColor = lerp(shadedTint, albedo * mainLight.color, band);

                // Sun-masked crisp cel rim highlight
                half fresnel = pow(1.0h - saturate(dot(normalWS, viewDirWS)), _RimPower);
                half sunMask = smoothstep(0.15h, 0.45h, dot(normalWS, mainLight.direction));
                half rimStep = smoothstep(_RimThreshold - 0.03h, _RimThreshold + 0.03h, fresnel * sunMask);
                litColor += _RimColor.rgb * rimStep * _RimIntensity;

                // Subtle sky ambient lift so shadow sides stay lively
                half3 ambient = SampleSH(normalWS) * albedo * 0.22h;
                half3 finalRgb = litColor + ambient + _EmissionColor.rgb;
                finalRgb = MixFog(finalRgb, IN.fogFactor);

                return half4(finalRgb, 1.0h);
            }
            ENDHLSL
        }

        Pass
        {
            Name "Outline"
            Tags { "LightMode" = "SRPDefaultUnlit" }
            Cull Front
            ZWrite On

            HLSLPROGRAM
            #pragma vertex vertOutline
            #pragma fragment fragOutline
            #pragma multi_compile_fog

            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"

            CBUFFER_START(UnityPerMaterial)
                half4 _BaseColor;
                half4 _ShadowColor;
                half _Bands;
                half _BandSmoothness;
                half _ShadowStrength;
                half4 _RimColor;
                half _RimPower;
                half _RimThreshold;
                half _RimIntensity;
                half4 _EmissionColor;
                half4 _OutlineColor;
                half _OutlineWidth;
            CBUFFER_END

            struct Attributes
            {
                float4 positionOS : POSITION;
                float3 normalOS   : NORMAL;
            };

            struct Varyings
            {
                float4 positionCS : SV_POSITION;
                float  fogFactor  : TEXCOORD0;
            };

            Varyings vertOutline(Attributes IN)
            {
                Varyings OUT;
                float3 extrudedOS = IN.positionOS.xyz + normalize(IN.normalOS) * _OutlineWidth;
                VertexPositionInputs posInputs = GetVertexPositionInputs(extrudedOS);
                OUT.positionCS = posInputs.positionCS;
                OUT.fogFactor = ComputeFogFactor(posInputs.positionCS.z);
                return OUT;
            }

            half4 fragOutline(Varyings IN) : SV_Target
            {
                half3 col = MixFog(_OutlineColor.rgb, IN.fogFactor);
                return half4(col, 1.0h);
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
