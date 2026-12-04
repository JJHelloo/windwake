/**
 * Zero-asset procedural Web Audio synthesizer for ocean waves, wind gusts,
 * sail chimes, wave hops, splashes, and Crosswind Surge bursts.
 */
export class ProceduralSeaAudio {
  private ctx: AudioContext | null = null;
  private oceanGain: GainNode | null = null;
  private oceanFilter: BiquadFilterNode | null = null;
  private windGain: GainNode | null = null;
  private windFilter: BiquadFilterNode | null = null;
  private muted = false;
  private unlocked = false;

  unlock(): void {
    if (this.unlocked) {
      if (this.ctx?.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      this.ctx = new AudioCtx();
      this.unlocked = true;

      // Looping pink-ish noise buffer
      const length = this.ctx.sampleRate * 3;
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = Math.max(-0.95, Math.min(0.95, (b0 + b1 + b2 + white * 0.015) * 1.4));
      }

      // Ocean hull-wash loop
      const oceanSrc = this.ctx.createBufferSource();
      oceanSrc.buffer = buffer;
      oceanSrc.loop = true;
      this.oceanFilter = this.ctx.createBiquadFilter();
      this.oceanFilter.type = 'lowpass';
      this.oceanFilter.frequency.value = 340;
      this.oceanGain = this.ctx.createGain();
      this.oceanGain.gain.value = 0.08;
      oceanSrc.connect(this.oceanFilter).connect(this.oceanGain).connect(this.ctx.destination);
      oceanSrc.start();

      // Wind whistle loop
      const windSrc = this.ctx.createBufferSource();
      windSrc.buffer = buffer;
      windSrc.loop = true;
      this.windFilter = this.ctx.createBiquadFilter();
      this.windFilter.type = 'bandpass';
      this.windFilter.frequency.value = 520;
      this.windFilter.Q.value = 2.4;
      this.windGain = this.ctx.createGain();
      this.windGain.gain.value = 0.04;
      windSrc.connect(this.windFilter).connect(this.windGain).connect(this.ctx.destination);
      windSrc.start();
    } catch {
      // Ignore if browser blocks audio before interaction
    }
  }

  setMuted(next: boolean): void {
    this.muted = next;
    if (this.muted && this.oceanGain && this.windGain && this.ctx) {
      this.oceanGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      this.windGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
    }
  }

  get isMuted(): boolean {
    return this.muted;
  }

  updateTelemetry(speedNorm: number, windIntensity: number, isSurging: boolean, isAirborne: boolean): void {
    if (!this.ctx || !this.oceanGain || !this.oceanFilter || !this.windGain || !this.windFilter) return;
    if (this.muted) return;

    const now = this.ctx.currentTime;
    const oceanVol = isAirborne ? 0.025 : 0.07 + speedNorm * 0.14;
    const oceanFreq = 260 + speedNorm * 580 + (isSurging ? 220 : 0);

    const windVol = 0.03 + (windIntensity * 0.4 + speedNorm * 0.6) * 0.09 + (isSurging ? 0.06 : 0);
    const windFreq = 420 + speedNorm * 560 + (isSurging ? 280 : 0);

    this.oceanGain.gain.setTargetAtTime(oceanVol, now, 0.08);
    this.oceanFilter.frequency.setTargetAtTime(oceanFreq, now, 0.08);
    this.windGain.gain.setTargetAtTime(windVol, now, 0.08);
    this.windFilter.frequency.setTargetAtTime(windFreq, now, 0.08);
  }

  playWaveHop(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(560, now + 0.19);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  playSplash(intensity = 0.8): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const len = Math.floor(this.ctx.sampleRate * 0.34);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.2);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, now);
    filter.frequency.exponentialRampToValueAtTime(220, now + 0.32);
    const gain = this.ctx.createGain();
    gain.gain.value = 0.24 * Math.max(0.3, Math.min(1, intensity));
    src.connect(filter).connect(gain).connect(this.ctx.destination);
    src.start(now);
  }

  playSurgeActivate(): void {
    if (!this.ctx || this.muted) return;
    const notes = [392.0, 493.88, 587.33, 783.99];
    const now = this.ctx.currentTime;
    notes.forEach((freq, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.035);
      gain.gain.setValueAtTime(0.001, now + i * 0.035);
      gain.gain.linearRampToValueAtTime(0.085, now + i * 0.035 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.035 + 0.55);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(now + i * 0.035);
      osc.stop(now + i * 0.035 + 0.58);
    });
  }

  playCrosswindChime(): void {
    if (!this.ctx || this.muted) return;
    const notes = [587.33, 880.0];
    const now = this.ctx.currentTime;
    notes.forEach((freq, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.055);
      gain.gain.setValueAtTime(0.001, now + i * 0.055);
      gain.gain.linearRampToValueAtTime(0.055, now + i * 0.055 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.28);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.3);
    });
  }
}
