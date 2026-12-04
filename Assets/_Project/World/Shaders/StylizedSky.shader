Shader "WindWake/StylizedSky"
{
    Properties
    {
        _ZenithColor ("Zenith Color", Color) = (0.145, 0.518, 0.945, 1)
        _HorizonColor ("Horizon Color", Color) = (0.710, 0.922, 0.992, 1)
        _GroundColor ("Below Horizon Color", Color) = (0.102, 0.341, 0.565, 1)
        _SunColor ("Sun Disc Color", Color) = (1.0, 0.96, 0.82, 1)
        _SunSize ("Sun Disc Radius", Range(0.01, 0.15)) = 0.045
        _CloudColor ("Cloud Color", Color) = (0.98, 0.99, 1.0, 1)
    }

    SubShader
    {
        Tags
        {
            "Queue" = "Background"
            "RenderType" = "Background"
            "PreviewType" = "Skybox"
            "RenderPipeline" = "UniversalPipeline"
        }

        Cull Off
        ZWrite Off

        Pass
        {
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag

            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Lighting.hlsl"

            CBUFFER_START(UnityPerMaterial)
                half4 _ZenithColor;
                half4 _HorizonColor;
                half4 _GroundColor;
                half4 _SunColor;
                half _SunSize;
                half4 _CloudColor;
            CBUFFER_END

            struct Attributes
            {
                float4 positionOS : POSITION;
            };

            struct Varyings
            {
                float4 positionCS : SV_POSITION;
                float3 dirWS      : TEXCOORD0;
            };

            Varyings vert(Attributes IN)
            {
                Varyings OUT;
                OUT.positionCS = TransformObjectToHClip(IN.positionOS.xyz);
                OUT.dirWS = IN.positionOS.xyz;
                return OUT;
            }

            half4 frag(Varyings IN) : SV_Target
            {
                float3 dir = normalize(IN.dirWS);
                half up = saturate(dir.y);
                half down = saturate(-dir.y);

                // Crisp stylized horizon-to-zenith gradient
                half skyGrad = pow(up, 0.58h);
                half3 sky = lerp(_HorizonColor.rgb, _ZenithColor.rgb, skyGrad);
                sky = lerp(sky, _GroundColor.rgb, smoothstep(0.0h, 0.25h, down));

                // Drifting stylized cloud bands along the mid-horizon
                float azimuth = atan2(dir.z, dir.x);
                float drift = _Time.y * 0.015;
                float cloudWave = sin(azimuth * 5.0 + drift * 2.0) * 0.5 + sin(azimuth * 11.0 - drift * 1.4) * 0.35 + cos(azimuth * 19.0 + drift) * 0.15;
                half cloudBelt = smoothstep(0.06h, 0.11h, (half)dir.y) * (1.0h - smoothstep(0.24h, 0.36h, (half)dir.y + (half)cloudWave * 0.05h));
                half cloudShape = smoothstep(0.22h, 0.28h, (half)(cloudWave * 0.5 + 0.5)) * cloudBelt;
                sky = lerp(sky, _CloudColor.rgb, cloudShape * 0.72h);

                // Cel-shaded sun disc + warm halo synced with Main Directional Light
                float3 sunDir = normalize(_MainLightPosition.xyz);
                half sunDot = dot(dir, sunDir);
                half sunDisc = smoothstep(1.0h - _SunSize * 0.08h, 1.0h - _SunSize * 0.05h, sunDot);
                half sunHalo = smoothstep(1.0h - _SunSize * 1.1h, 1.0h - _SunSize * 0.2h, sunDot) * 0.25h;
                sky = lerp(sky, _SunColor.rgb, saturate(sunDisc + sunHalo));

                return half4(sky, 1.0h);
            }
            ENDHLSL
        }
    }
}
