Shader "WindWake/StylizedOcean"
{
    Properties
    {
        _DeepColor ("Deep Water Color", Color) = (0.055, 0.302, 0.573, 1)
        _MidColor ("Mid Water Color", Color) = (0.094, 0.522, 0.780, 1)
        _ShallowColor ("Shallow/Crest Color", Color) = (0.180, 0.827, 0.776, 1)
        _FoamColor ("Cel Foam Color", Color) = (0.957, 0.984, 1.0, 1)
        _CrestFoamThreshold ("Crest Foam Threshold", Range(0.1, 0.95)) = 0.42
        _FoamBandThreshold ("Stylized Pattern Threshold", Range(0.5, 0.95)) = 0.78
        _FoamScale ("Foam Pattern Scale", Range(0.02, 0.4)) = 0.09
        _FoamScrollSpeed ("Foam Scroll Speed", Range(0.05, 2.0)) = 0.38
        _SpecularColor ("Sun Specular Band", Color) = (1.0, 0.97, 0.88, 1)
        _SpecularThreshold ("Specular Cutoff", Range(0.85, 0.998)) = 0.965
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
            #pragma multi_compile _ _MAIN_LIGHT_SHADOWS _MAIN_LIGHT_SHADOWS_CASCADE
            #pragma multi_compile _ _SHADOWS_SOFT
            #pragma multi_compile_fog

            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Lighting.hlsl"

            // Global synchronized 4-octave Gerstner wave uniforms updated by OceanWaveSampler.cs
            float4 _WindWakeWaveA[4]; // (dirX, dirZ, steepness, wavelength)
            float4 _WindWakeWaveB[4]; // (amplitude, speed, 0, 0)
            float  _WindWakeWaveTime;

            CBUFFER_START(UnityPerMaterial)
                half4 _DeepColor;
                half4 _MidColor;
                half4 _ShallowColor;
                half4 _FoamColor;
                half _CrestFoamThreshold;
                half _FoamBandThreshold;
                float _FoamScale;
                float _FoamScrollSpeed;
                half4 _SpecularColor;
                half _SpecularThreshold;
            CBUFFER_END

            struct Attributes
            {
                float4 positionOS : POSITION;
            };

            struct Varyings
            {
                float4 positionCS  : SV_POSITION;
                float3 positionWS  : TEXCOORD0;
                float3 normalWS    : TEXCOORD1;
                half   crestFactor : TEXCOORD2;
                float  fogFactor   : TEXCOORD3;
            };

            // Procedural hash & value noise for crisp Wind-Waker-style cellular water foam loops (zero textures)
            float2 Hash22(float2 p)
            {
                p = float2(dot(p, float2(127.1, 311.7)), dot(p, float2(269.5, 183.3)));
                return frac(sin(p) * 43758.5453123);
            }

            float VoronoiEdge(float2 uv)
            {
                float2 n = floor(uv);
                float2 f = frac(uv);
                float minDist = 8.0;
                float secondDist = 8.0;

                [unroll]
                for (int y = -1; y <= 1; y++)
                {
                    [unroll]
                    for (int x = -1; x <= 1; x++)
                    {
                        float2 g = float2((float)x, (float)y);
                        float2 o = Hash22(n + g);
                        o = 0.5 + 0.42 * sin(_WindWakeWaveTime * 0.9 + 6.2831 * o);
                        float2 r = g + o - f;
                        float d = dot(r, r);
                        if (d < minDist)
                        {
                            secondDist = minDist;
                            minDist = d;
                        }
                        else if (d < secondDist)
                        {
                            secondDist = d;
                        }
                    }
                }

                // Bright stylized webbing along Voronoi cell borders
                return 1.0 - saturate((sqrt(secondDist) - sqrt(minDist)) * 2.2);
            }

            Varyings vert(Attributes IN)
            {
                Varyings OUT;
                float3 baseWS = TransformObjectToWorld(IN.positionOS.xyz);

                float3 disp = float3(0.0, 0.0, 0.0);
                float3 tangent = float3(1.0, 0.0, 0.0);
                float3 binormal = float3(0.0, 0.0, 1.0);
                float crestAccum = 0.0;
                float steepnessSum = 0.0001;

                const float GRAVITY = 9.81;
                const float TWO_PI = 6.28318530718;

                // Fade displacement softly near extreme horizon to keep horizon line clean
                float camDist = length(baseWS.xz - _WorldSpaceCameraPos.xz);
                float horizonFade = 1.0 - smoothstep(260.0, 620.0, camDist);

                [unroll]
                for (int i = 0; i < 4; i++)
                {
                    float2 dir = _WindWakeWaveA[i].xy;
                    float steepness = _WindWakeWaveA[i].z;
                    float wavelength = max(1.0, _WindWakeWaveA[i].w);
                    float amplitude = _WindWakeWaveB[i].x * horizonFade;
                    float speed = max(0.1, _WindWakeWaveB[i].y);

                    float k = TWO_PI / wavelength;
                    float c = sqrt(GRAVITY / k) * speed;
                    float f = k * (dot(dir, baseWS.xz) - c * _WindWakeWaveTime);
                    float cosF = cos(f);
                    float sinF = sin(f);
                    float horiz = amplitude * steepness;
                    float ka = k * amplitude;
                    float kas = ka * steepness;

                    disp.x += dir.x * horiz * cosF;
                    disp.y += amplitude * sinF;
                    disp.z += dir.y * horiz * cosF;

                    tangent.x -= dir.x * dir.x * kas * sinF;
                    tangent.y += dir.x * ka * cosF;
                    tangent.z -= dir.x * dir.y * kas * sinF;

                    binormal.x -= dir.x * dir.y * kas * sinF;
                    binormal.y += dir.y * ka * cosF;
                    binormal.z -= dir.y * dir.y * kas * sinF;

                    crestAccum += max(0.0, sinF) * steepness;
                    steepnessSum += steepness;
                }

                float3 displacedWS = baseWS + disp;
                OUT.positionWS = displacedWS;
                OUT.positionCS = TransformWorldToHClip(displacedWS);
                OUT.normalWS = normalize(cross(binormal, tangent));
                OUT.crestFactor = (half)saturate(crestAccum / steepnessSum);
                OUT.fogFactor = ComputeFogFactor(OUT.positionCS.z);
                return OUT;
            }

            half4 frag(Varyings IN) : SV_Target
            {
                float3 normalWS = normalize(IN.normalWS);
                float3 viewDirWS = normalize(GetWorldSpaceViewDir(IN.positionWS));
                float4 shadowCoord = TransformWorldToShadowCoord(IN.positionWS);
                Light mainLight = GetMainLight(shadowCoord);

                // Stepped 3-band stylized water coloration
                half ndotl = saturate(dot(normalWS, mainLight.direction) * 0.5h + 0.5h) * mainLight.shadowAttenuation;
                half heightSignal = saturate(IN.positionWS.y * 0.45h + 0.48h);
                half fresnel = pow(1.0h - saturate(dot(normalWS, viewDirWS)), 2.5h);

                half colorMetric = saturate(ndotl * 0.55h + heightSignal * 0.45h);
                half bandMid = smoothstep(0.42h, 0.46h, colorMetric);
                half bandShallow = smoothstep(0.72h, 0.76h, colorMetric + fresnel * 0.18h);

                half3 waterCol = lerp(_DeepColor.rgb, _MidColor.rgb, bandMid);
                waterCol = lerp(waterCol, _ShallowColor.rgb, bandShallow);

                // Animated stylized Wind-Waker cellular foam pattern (fades gracefully with distance to avoid aliasing)
                float distToCam = length(IN.positionWS.xz - _WorldSpaceCameraPos.xz);
                float patternFade = 1.0 - smoothstep(120.0, 320.0, distToCam);

                float2 flowUvA = IN.positionWS.xz * _FoamScale + float2(0.4, 0.25) * (_WindWakeWaveTime * _FoamScrollSpeed);
                float2 flowUvB = IN.positionWS.xz * (_FoamScale * 0.52) - float2(0.18, 0.32) * (_WindWakeWaveTime * _FoamScrollSpeed * 0.7);
                float cellsA = VoronoiEdge(flowUvA);
                float cellsB = VoronoiEdge(flowUvB);

                // Crisp graphic surface foam ribbons
                half surfaceLines = smoothstep(_FoamBandThreshold, _FoamBandThreshold + 0.04h, (half)cellsA) * 0.38h * (half)patternFade;

                // Bold whitecap foam on steep wave crests
                half crestNoise = (half)(cellsA * 0.65 + cellsB * 0.35);
                half crestMask = smoothstep(_CrestFoamThreshold, _CrestFoamThreshold + 0.08h, IN.crestFactor + crestNoise * 0.24h);
                half totalFoam = saturate(max(surfaceLines, crestMask * 0.92h));

                waterCol = lerp(waterCol, _FoamColor.rgb, totalFoam);

                // Crisp stepped sun sparkle band
                float3 halfVec = normalize(mainLight.direction + viewDirWS);
                half spec = pow(saturate(dot(normalWS, halfVec)), 48.0h);
                half specBand = smoothstep(_SpecularThreshold, _SpecularThreshold + 0.015h, spec) * mainLight.shadowAttenuation;
                waterCol += _SpecularColor.rgb * specBand * 0.55h;

                half3 finalRgb = MixFog(waterCol, IN.fogFactor);
                return half4(finalRgb, 1.0h);
            }
            ENDHLSL
        }
    }
}
