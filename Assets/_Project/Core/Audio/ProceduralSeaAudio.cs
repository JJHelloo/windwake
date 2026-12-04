using UnityEngine;

namespace WindWake.Core.Audio
{
    /// <summary>
    /// Zero-asset procedural audio synthesizer for Milestone 1.
    /// Generates looping ocean/wind ambience and crisp synthesized SFX (sail snap, wave hop, splash, surge chime).
    /// </summary>
    public sealed class ProceduralSeaAudio : MonoBehaviour
    {
        private const int SampleRate = 44100;

        private AudioSource _oceanLoopSource;
        private AudioSource _windLoopSource;
        private AudioSource _sfxSource;

        private AudioClip _oceanLoopClip;
        private AudioClip _windLoopClip;
        private AudioClip _hopClip;
        private AudioClip _splashClip;
        private AudioClip _surgeClip;
        private AudioClip _sweetSpotChimeClip;

        private float _targetSpeedNormalized;
        private float _targetWindIntensity;
        private bool _isSurging;
        private bool _isAirborne;

        private void Awake()
        {
            _oceanLoopSource = CreateSource("OceanLoop", true, 0.22f);
            _windLoopSource = CreateSource("WindLoop", true, 0.12f);
            _sfxSource = CreateSource("SailingSfx", false, 0.65f);

            _oceanLoopClip = BuildFilteredNoiseLoop("ProcOceanLoop", 4.0f, 0.045f, 0.35f);
            _windLoopClip = BuildFilteredNoiseLoop("ProcWindLoop", 3.5f, 0.015f, 0.55f);
            _hopClip = BuildPitchSweepSfx("ProcWaveHop", 0.22f, 210f, 520f, 0.25f);
            _splashClip = BuildNoiseBurstSfx("ProcSplash", 0.38f, 0.12f);
            _surgeClip = BuildChordSfx("ProcSurgeBurst", 0.65f, new[] { 392.0f, 493.88f, 587.33f, 783.99f });
            _sweetSpotChimeClip = BuildChordSfx("ProcCrosswindChime", 0.30f, new[] { 587.33f, 880.0f });

            _oceanLoopSource.clip = _oceanLoopClip;
            _oceanLoopSource.Play();

            _windLoopSource.clip = _windLoopClip;
            _windLoopSource.Play();
        }

        private void Update()
        {
            float dt = Time.deltaTime;
            float oceanVolTarget = _isAirborne ? 0.08f : Mathf.Lerp(0.18f, 0.42f, _targetSpeedNormalized);
            float oceanPitchTarget = Mathf.Lerp(0.85f, 1.32f, _targetSpeedNormalized);

            float windVolTarget = Mathf.Lerp(0.08f, 0.32f, Mathf.Clamp01(_targetWindIntensity * 0.5f + _targetSpeedNormalized * 0.5f));
            if (_isSurging) windVolTarget += 0.14f;
            float windPitchTarget = Mathf.Lerp(0.8f, 1.45f, _targetSpeedNormalized) + (_isSurging ? 0.22f : 0f);

            _oceanLoopSource.volume = Mathf.Lerp(_oceanLoopSource.volume, oceanVolTarget, dt * 6f);
            _oceanLoopSource.pitch = Mathf.Lerp(_oceanLoopSource.pitch, oceanPitchTarget, dt * 5f);

            _windLoopSource.volume = Mathf.Lerp(_windLoopSource.volume, windVolTarget, dt * 6f);
            _windLoopSource.pitch = Mathf.Lerp(_windLoopSource.pitch, windPitchTarget, dt * 5f);
        }

        public void UpdateSailingTelemetry(float speedNormalized, float windIntensity, bool isSurging, bool isAirborne)
        {
            _targetSpeedNormalized = Mathf.Clamp01(speedNormalized);
            _targetWindIntensity = Mathf.Clamp01(windIntensity);
            _isSurging = isSurging;
            _isAirborne = isAirborne;
        }

        public void PlayWaveHop()
        {
            if (_hopClip != null) _sfxSource.PlayOneShot(_hopClip, 0.7f);
        }

        public void PlayWaterSplash(float intensity = 1f)
        {
            if (_splashClip != null) _sfxSource.PlayOneShot(_splashClip, Mathf.Clamp(intensity, 0.25f, 1f) * 0.8f);
        }

        public void PlaySurgeActivate()
        {
            if (_surgeClip != null) _sfxSource.PlayOneShot(_surgeClip, 0.75f);
        }

        public void PlaySweetSpotChime()
        {
            if (_sweetSpotChimeClip != null) _sfxSource.PlayOneShot(_sweetSpotChimeClip, 0.35f);
        }

        private AudioSource CreateSource(string childName, bool loop, float volume)
        {
            GameObject child = new GameObject(childName);
            child.transform.SetParent(transform, false);
            AudioSource src = child.AddComponent<AudioSource>();
            src.playOnAwake = false;
            src.loop = loop;
            src.spatialBlend = 0f;
            src.volume = volume;
            return src;
        }

        private static AudioClip BuildFilteredNoiseLoop(string clipName, float seconds, float smoothingAlpha, float swellDepth)
        {
            int count = Mathf.Max(1024, Mathf.RoundToInt(SampleRate * seconds));
            float[] data = new float[count];
            System.Random rng = new System.Random(clipName.GetHashCode());

            float filtered = 0f;
            for (int i = 0; i < count; i++)
            {
                float white = (float)(rng.NextDouble() * 2.0 - 1.0);
                filtered += smoothingAlpha * (white - filtered);
                float phase = (float)i / count * Mathf.PI * 2f;
                float swell = 1f - swellDepth * 0.5f + Mathf.Sin(phase * 2f) * (swellDepth * 0.5f);
                data[i] = Mathf.Clamp(filtered * 2.4f * swell, -0.95f, 0.95f);
            }

            // Crossfade loop seam (last 5% blended into start)
            int fadeSamples = count / 20;
            for (int i = 0; i < fadeSamples; i++)
            {
                float t = (float)i / fadeSamples;
                int tailIdx = count - fadeSamples + i;
                data[i] = Mathf.Lerp(data[tailIdx], data[i], t);
            }

            AudioClip clip = AudioClip.Create(clipName, count, 1, SampleRate, false);
            clip.SetData(data, 0);
            return clip;
        }

        private static AudioClip BuildPitchSweepSfx(string clipName, float seconds, float startHz, float endHz, float noiseMix)
        {
            int count = Mathf.RoundToInt(SampleRate * seconds);
            float[] data = new float[count];
            System.Random rng = new System.Random(42);
            float phase = 0f;
            float lpNoise = 0f;

            for (int i = 0; i < count; i++)
            {
                float t = (float)i / count;
                float freq = Mathf.Lerp(startHz, endHz, t * t);
                phase += (2f * Mathf.PI * freq) / SampleRate;
                float env = Mathf.Sin(Mathf.Clamp01(t / 0.15f) * Mathf.PI * 0.5f) * Mathf.Pow(1f - t, 1.4f);

                float white = (float)(rng.NextDouble() * 2.0 - 1.0);
                lpNoise += 0.18f * (white - lpNoise);
                float tone = Mathf.Sin(phase) * (1f - noiseMix) + lpNoise * noiseMix * 2f;
                data[i] = Mathf.Clamp(tone * env * 0.85f, -0.95f, 0.95f);
            }

            AudioClip clip = AudioClip.Create(clipName, count, 1, SampleRate, false);
            clip.SetData(data, 0);
            return clip;
        }

        private static AudioClip BuildNoiseBurstSfx(string clipName, float seconds, float smoothingAlpha)
        {
            int count = Mathf.RoundToInt(SampleRate * seconds);
            float[] data = new float[count];
            System.Random rng = new System.Random(1337);
            float filtered = 0f;

            for (int i = 0; i < count; i++)
            {
                float t = (float)i / count;
                float white = (float)(rng.NextDouble() * 2.0 - 1.0);
                filtered += smoothingAlpha * (white - filtered);
                float attack = Mathf.Clamp01(t / 0.04f);
                float decay = Mathf.Pow(1f - t, 2.2f);
                data[i] = Mathf.Clamp(filtered * 3.2f * attack * decay, -0.95f, 0.95f);
            }

            AudioClip clip = AudioClip.Create(clipName, count, 1, SampleRate, false);
            clip.SetData(data, 0);
            return clip;
        }

        private static AudioClip BuildChordSfx(string clipName, float seconds, float[] frequencies)
        {
            int count = Mathf.RoundToInt(SampleRate * seconds);
            float[] data = new float[count];
            float invNotes = 1f / Mathf.Max(1, frequencies.Length);

            for (int i = 0; i < count; i++)
            {
                float t = (float)i / count;
                float timeSec = (float)i / SampleRate;
                float attack = Mathf.Clamp01(t / 0.03f);
                float decay = Mathf.Pow(1f - t, 1.8f);
                float sum = 0f;

                for (int n = 0; n < frequencies.Length; n++)
                {
                    float f = frequencies[n];
                    sum += Mathf.Sin(2f * Mathf.PI * f * timeSec) * 0.75f
                         + Mathf.Sin(2f * Mathf.PI * f * 2f * timeSec) * 0.25f;
                }

                data[i] = Mathf.Clamp(sum * invNotes * attack * decay * 0.85f, -0.95f, 0.95f);
            }

            AudioClip clip = AudioClip.Create(clipName, count, 1, SampleRate, false);
            clip.SetData(data, 0);
            return clip;
        }
    }
}
