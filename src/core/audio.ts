/**
 * Zero-asset Web Audio procedural synthesizer for sailing, combat, grapple,
 * parry chime, sonar ping, cannon blast, and beacon/warp melodies.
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
      if (this.ctx?.state === 'suspended') void this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      this.ctx = new AudioCtx();
      this.unlocked = true;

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

      const oceanSrc = this.ctx.createBufferSource();
      oceanSrc.buffer = buffer;
      oceanSrc.loop = true;
      this.oceanFilter = this.ctx.createBiquadFilter();
      this.oceanFilter.type = 'lowpass';
      this.oceanFilter.frequency.value = 340;
      this.oceanGain = this.ctx.createGain();
      this.oceanGain.gain.value = 0.06;
      oceanSrc.connect(this.oceanFilter).connect(this.oceanGain).connect(this.ctx.destination);
      oceanSrc.start();

      const windSrc = this.ctx.createBufferSource();
      windSrc.buffer = buffer;
      windSrc.loop = true;
      this.windFilter = this.ctx.createBiquadFilter();
      this.windFilter.type = 'bandpass';
      this.windFilter.frequency.value = 520;
      this.windFilter.Q.value = 2.4;
      this.windGain = this.ctx.createGain();
      this.windGain.gain.value = 0.03;
      windSrc.connect(this.windFilter).connect(this.windGain).connect(this.ctx.destination);
      windSrc.start();
    } catch {
      // Blocked until gesture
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

  updateTelemetry(speedNorm: number, windIntensity: number, isSurging: boolean, isAirborne: boolean, onFoot = false): void {
    if (!this.ctx || !this.oceanGain || !this.oceanFilter || !this.windGain || !this.windFilter || this.muted) return;

    const now = this.ctx.currentTime;
    const oceanVol = onFoot ? 0.035 : isAirborne ? 0.025 : 0.07 + speedNorm * 0.13;
    const oceanFreq = onFoot ? 260 : 260 + speedNorm * 560 + (isSurging ? 200 : 0);
    const windVol = onFoot ? 0.03 + (isAirborne ? 0.06 : 0) : 0.03 + (windIntensity * 0.4 + speedNorm * 0.6) * 0.09 + (isSurging ? 0.06 : 0);
    const windFreq = onFoot ? (isAirborne ? 760 : 420) : 420 + speedNorm * 540 + (isSurging ? 280 : 0);

    this.oceanGain.gain.setTargetAtTime(oceanVol, now, 0.08);
    this.oceanFilter.frequency.setTargetAtTime(oceanFreq, now, 0.08);
    this.windGain.gain.setTargetAtTime(windVol, now, 0.08);
    this.windFilter.frequency.setTargetAtTime(windFreq, now, 0.08);
  }

  private playTone(freqStart: number, freqEnd: number, dur: number, vol: number, type: OscillatorType = 'triangle', delay = 0): void {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t + dur);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(vol, t + Math.min(0.02, dur * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  private playNoise(dur: number, freqStart: number, freqEnd: number, vol: number): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const len = Math.max(256, Math.floor(this.ctx.sampleRate * dur));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.9);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freqStart, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(80, freqEnd), now + dur);
    const gain = this.ctx.createGain();
    gain.gain.value = vol;
    src.connect(filter).connect(gain).connect(this.ctx.destination);
    src.start(now);
  }

  playWaveHop(): void { this.playTone(210, 560, 0.21, 0.15, 'triangle'); }
  playSplash(intensity = 0.8): void { this.playNoise(0.32, 950, 220, 0.22 * Math.max(0.3, Math.min(1, intensity))); }
  playSurgeActivate(): void { [392, 493.88, 587.33, 783.99].forEach((f, i) => this.playTone(f, f * 1.03, 0.48, 0.08, 'sine', i * 0.035)); }
  playCrosswindChime(): void { [587.33, 880].forEach((f, i) => this.playTone(f, f, 0.26, 0.05, 'sine', i * 0.055)); }
  playSwordSwing(step: number): void {
    const pitch = 320 + step * 75;
    this.playNoise(0.13, pitch * 3, 240, 0.14);
    this.playTone(pitch, pitch * 0.45, 0.11, 0.07, 'sawtooth');
  }
  playHitImpact(heavy = false): void {
    this.playNoise(heavy ? 0.2 : 0.12, heavy ? 700 : 1100, 120, heavy ? 0.26 : 0.18);
    this.playTone(heavy ? 140 : 210, 55, heavy ? 0.18 : 0.11, 0.18, 'square');
  }
  playParryClang(): void {
    [1046.5, 1318.5, 1568].forEach((f, i) => this.playTone(f, f * 0.98, 0.42, 0.11, 'triangle', i * 0.015));
    this.playNoise(0.12, 3200, 900, 0.14);
  }
  playGrappleZip(): void { this.playTone(300, 920, 0.28, 0.11, 'sawtooth'); }
  playCannonFire(): void {
    this.playNoise(0.36, 480, 90, 0.30);
    this.playTone(135, 38, 0.32, 0.24, 'triangle');
  }
  playSonarPing(): void { this.playTone(987.77, 987.77, 0.72, 0.12, 'sine'); this.playTone(1479.98, 1479.98, 0.55, 0.06, 'sine', 0.08); }
  playWarpMelody(): void {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => this.playTone(f, f, 0.42, 0.10, 'triangle', i * 0.09));
  }
  playTreasureFanfare(): void {
    [587.33, 739.99, 880, 1174.66].forEach((f, i) => this.playTone(f, f, 0.45, 0.11, 'triangle', i * 0.07));
  }
  playPlayerHurt(): void { this.playTone(180, 75, 0.22, 0.20, 'sawtooth'); }
}
