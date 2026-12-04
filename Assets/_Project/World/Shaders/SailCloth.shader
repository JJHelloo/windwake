Shader "WindWake/SailCloth"
{
    Properties
    {
        _MainTex ("Sail Crest Texture", 2D) = "white" {}
        _BaseColor ("Base Color", Color) = (1, 1, 1, 1)
        _ShadowColor ("Shadow Tint", Color) = (0.20, 0.32, 0.54, 1)
        _SurgeGlowColor ("Surge Glow Color", Color) = (1.0, 0.82, 0.28, 1)
        _BillowAmount ("Billow Amount", Range(-0.3, 1.4)) = 0.65
        _FlutterAmount ("Flutter Amount", Range(0, 0.35)) = 0.06
        _FlutterSpeed ("Flutter Speed", Range(1, 20)) = 8.0
        _SurgeGlow ("Surge Glow Intensity", Range(0, 1.5)) = 0.0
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
            Cull Off
            ZWrite On

            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile _ _MAIN_LIGHT_SHADOWS _MAIN_LIGHT_SHADOWS_CASCADE
            #pragma multi_compile_fog

            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Lighting.hlsl"

            TEXTURE2D(_MainTex);
            SAMPLER(sampler_MainTex);

            CBUFFER_START(UnityPerMaterial)
                float4 _MainTex_ST;
                half4 _BaseColor;
                half4 _ShadowColor;
                half4 _SurgeGlowColor;
                float _BillowAmount;
                float _FlutterAmount;
                float _FlutterSpeed;
                half _SurgeGlow;
            CBUFFER_END

            struct Attributes
            {
                float4 positionOS : POSITION;
                float3 normalOS   : NORMAL;
                float2 uv         : TEXCOORD0;
                half4  color      : COLOR;
            };

            struct Varyings
            {
                float4 positionCS : SV_POSITION;
                float3 positionWS : TEXCOORD0;
                float3 normalWS   : TEXCOORD1;
                float2 uv         : TEXCOORD2;
                half4  color      : COLOR;
                float  fogFactor  : TEXCOORD3;
            };

            Varyings vert(Attributes IN)
            {
                Varyings OUT;
                float3 pos = IN.positionOS.xyz;

                // Pin along yardarm (uv.y == 1) and lightly tether bottom corners
                float verticalPin = sin(IN.uv.y * 3.14159265);
                float horizontalPin = lerp(0.55, 1.0, sin(IN.uv.x * 3.14159265));
                float billowMask = verticalPin * horizontalPin;

                // Primary forward belly + harmonic wind ripple
                float flutter = sin(_Time.y * _FlutterSpeed + IN.uv.x * 9.0 + IN.uv.y * 5.0) * _FlutterAmount * (1.0 - IN.uv.y * 0.7);
                float zOffset = billowMask * _BillowAmount + flutter;
                pos.z += zOffset;

                // Subtle lateral pinch as the belly inflates
                pos.x *= 1.0 - abs(zOffset) * 0.045;

                // Approximate displaced normal for clean cel shading on the curved belly
                float3 displacedNormal = normalize(IN.normalOS + float3(
                    (IN.uv.x - 0.5) * _BillowAmount * 0.85,
                    (IN.uv.y - 0.5) * _BillowAmount * 0.95,
                    0.0));

                VertexPositionInputs posInputs = GetVertexPositionInputs(pos);
                VertexNormalInputs normInputs = GetVertexNormalInputs(displacedNormal);

                OUT.positionCS = posInputs.positionCS;
                OUT.positionWS = posInputs.positionWS;
                OUT.normalWS = normInputs.normalWS;
                OUT.uv = IN.uv;
                OUT.color = IN.color;
                OUT.fogFactor = ComputeFogFactor(posInputs.positionCS.z);
                return OUT;
            }

            half4 frag(Varyings IN, bool isFrontFace : SV_IsFrontFace) : SV_Target
            {
                float3 normalWS = normalize(IN.normalWS) * (isFrontFace ? 1.0 : -1.0);
                Light mainLight = GetMainLight();

                // Soft subsurface backlight translucency so sun shines warmly through sail cloth
                half ndotl = dot(normalWS, mainLight.direction);
                half directBand = smoothstep(-0.08h, 0.04h, ndotl);
                half transmit = saturate(-ndotl) * 0.35h;
                half lit = saturate(directBand + transmit);

                half3 texCol = SAMPLE_TEXTURE2D(_MainTex, sampler_MainTex, IN.uv).rgb;
                half3 albedo = texCol * _BaseColor.rgb;
                half3 shadowCol = albedo * lerp(half3(1, 1, 1), _ShadowColor.rgb, 0.55h);
                half3 finalRgb = lerp(shadowCol, albedo * mainLight.color, lit);

                // Crosswind Surge golden border pulse
                half edgeMask = smoothstep(0.32h, 0.49h, max(abs(IN.uv.x - 0.5h), abs(IN.uv.y - 0.5h)));
                half pulse = 0.7h + 0.3h * sin(_Time.y * 10.0h);
                finalRgb += _SurgeGlowColor.rgb * (_SurgeGlow * (0.22h + edgeMask * 0.95h) * pulse);

                finalRgb = MixFog(finalRgb, IN.fogFactor);
                return half4(finalRgb, 1.0h);
            }
            ENDHLSL
        }
    }
}
