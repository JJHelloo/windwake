import type { ProceduralSeaAudio } from '../core/audio';
import type { PointOfSail } from '../sailing/windSystem';

export interface HudTelemetry {
  windRelDeg: number;
  boatRelDeg: number;
  pointOfSail: PointOfSail;
  isSweetSpot: boolean;
  surgeCharge: number;
  canActivateSurge: boolean;
  isSurging: boolean;
  metersPerSec: number;
  canWaveHop: boolean;
}

export class SailingHud {
  private readonly compassCanvas: HTMLCanvasElement;
  private readonly compassCtx: CanvasRenderingContext2D;
  private readonly windBadge: HTMLElement;
  private readonly surgeFill: HTMLElement;
  private readonly surgeStatus: HTMLElement;
  private readonly speedValue: HTMLElement;
  private readonly hopPip: HTMLElement;
  private readonly toastEl: HTMLElement;
  private toastTimer = 0;

  constructor(container: HTMLElement, audio: ProceduralSeaAudio) {
    const hud = document.createElement('div');
    hud.className = 'hud-root';
    hud.innerHTML = `
      <div class="hud-row">
        <div class="hud-card">
          <div class="title-row">
            <div>
              <div class="brand-title">WINDWAKE</div>
              <div class="brand-sub">MILESTONE 1 · OCEAN &amp; SAILING TOY</div>
            </div>
            <button id="audio-toggle" class="audio-btn" type="button">🔊 SFX</button>
          </div>
        </div>

        <div class="hud-card compass-card">
          <div class="compass-title">WIND COMPASS</div>
          <canvas id="wind-compass" class="compass-canvas" width="264" height="264"></canvas>
          <div id="wind-state-badge" class="wind-badge">CROSSWIND ★</div>
        </div>
      </div>

      <div class="hud-row hud-row-bottom">
        <div class="hud-card controls-card">
          <div><b>A / D</b> Rudder Steer</div>
          <div><b>W / S</b> Sail Trim / Brake</div>
          <div><b class="gold">SHIFT</b> Crosswind Surge</div>
          <div><b class="teal">SPACE</b> Wave Hop</div>
          <div><b>Q / E</b> Shift Wind · Drag Orbit</div>
        </div>

        <div class="hud-card surge-panel">
          <div class="surge-header">
            <span class="surge-title">CROSSWIND SURGE</span>
            <span id="surge-status" class="surge-status">CHARGING...</span>
          </div>
          <div class="surge-track">
            <div id="surge-fill" class="surge-fill"></div>
          </div>
          <div class="telemetry-row">
            <span id="speed-value" class="speed-value">0.0 KN</span>
            <span id="hop-pip" class="hop-pip">WAVE HOP READY</span>
          </div>
        </div>

        <div class="balance-spacer"></div>
      </div>
    `;

    const toast = document.createElement('div');
    toast.className = 'toast-banner';
    toast.id = 'hud-toast';

    container.appendChild(hud);
    container.appendChild(toast);

    this.compassCanvas = hud.querySelector('#wind-compass') as HTMLCanvasElement;
    this.compassCtx = this.compassCanvas.getContext('2d')!;
    this.windBadge = hud.querySelector('#wind-state-badge') as HTMLElement;
    this.surgeFill = hud.querySelector('#surge-fill') as HTMLElement;
    this.surgeStatus = hud.querySelector('#surge-status') as HTMLElement;
    this.speedValue = hud.querySelector('#speed-value') as HTMLElement;
    this.hopPip = hud.querySelector('#hop-pip') as HTMLElement;
    this.toastEl = toast;

    const audioBtn = hud.querySelector('#audio-toggle') as HTMLButtonElement;
    audioBtn.addEventListener('click', () => {
      audio.unlock();
      audio.setMuted(!audio.isMuted);
      audioBtn.textContent = audio.isMuted ? '🔇 MUTED' : '🔊 SFX';
    });
  }

  showToast(message: string, durationSec = 1.35): void {
    this.toastEl.textContent = message;
    this.toastEl.classList.add('visible');
    this.toastTimer = durationSec;
  }

  update(t: HudTelemetry, dt: number): void {
    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) {
        this.toastEl.classList.remove('visible');
      }
    }

    // Wind state badge
    this.windBadge.classList.remove('sweet', 'irons');
    if (t.pointOfSail === 'CrosswindSweetSpot') {
      this.windBadge.textContent = 'CROSSWIND ★';
      this.windBadge.classList.add('sweet');
    } else if (t.pointOfSail === 'Downwind') {
      this.windBadge.textContent = 'DOWNWIND';
    } else if (t.pointOfSail === 'CloseHauled') {
      this.windBadge.textContent = 'CLOSE-HAULED';
    } else {
      this.windBadge.textContent = 'HEADWIND';
      this.windBadge.classList.add('irons');
    }

    // Surge gauge
    const pct = Math.max(0, Math.min(100, t.surgeCharge * 100));
    this.surgeFill.style.width = `${pct.toFixed(1)}%`;
    this.surgeFill.classList.toggle('ready', t.isSurging || t.canActivateSurge);

    if (t.isSurging) this.surgeStatus.textContent = 'SURGING!';
    else if (t.canActivateSurge) this.surgeStatus.textContent = 'SHIFT TO SURGE!';
    else if (t.isSweetSpot) this.surgeStatus.textContent = 'CHARGING...';
    else this.surgeStatus.textContent = 'CATCH CROSSWIND';

    // Speed & Wave Hop
    const knots = t.metersPerSec * 1.94384;
    this.speedValue.textContent = `${knots.toFixed(1)} KN`;

    this.hopPip.textContent = t.canWaveHop ? 'WAVE HOP READY' : 'HOP RECOVERING';
    this.hopPip.classList.toggle('cooling', !t.canWaveHop);

    this.drawCompass(t.windRelDeg, t.boatRelDeg, t.isSweetSpot, t.isSurging);
  }

  private drawCompass(windDeg: number, boatDeg: number, isSweet: boolean, isSurging: boolean): void {
    const ctx = this.compassCtx;
    const w = this.compassCanvas.width;
    const h = this.compassCanvas.height;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;

    ctx.clearRect(0, 0, w, h);

    // Dial background
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(11, 28, 54, 0.92)';
    ctx.fill();

    // Crosswind sweet-spot arcs (50..115 deg off wind on both sides)
    const windRad = ((windDeg - 90) * Math.PI) / 180;
    const degToRad = Math.PI / 180;
    ctx.strokeStyle = isSurging
      ? '#FFD147'
      : isSweet
        ? 'rgba(255, 209, 71, 0.92)'
        : 'rgba(46, 211, 198, 0.45)';
    ctx.lineWidth = 12;
    ctx.lineCap = 'butt';

    ctx.beginPath();
    ctx.arc(cx, cy, r - 9, windRad + 50 * degToRad, windRad + 115 * degToRad);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, r - 9, windRad - 115 * degToRad, windRad - 50 * degToRad);
    ctx.stroke();

    // Outer bezel
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = isSweet ? '#FFD147' : 'rgba(181, 235, 253, 0.65)';
    ctx.lineWidth = isSweet ? 5 : 3.5;
    ctx.stroke();

    // Compass ticks
    ctx.strokeStyle = 'rgba(255, 245, 225, 0.42)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const a = i * 45 * degToRad;
      const dx = Math.sin(a);
      const dy = -Math.cos(a);
      const inner = i % 2 === 0 ? r - 20 : r - 12;
      ctx.beginPath();
      ctx.moveTo(cx + dx * inner, cy + dy * inner);
      ctx.lineTo(cx + dx * (r - 3), cy + dy * (r - 3));
      ctx.stroke();
    }

    // Wind arrow
    const wRad = windDeg * degToRad;
    const wFx = Math.sin(wRad);
    const wFy = -Math.cos(wRad);
    const wRx = Math.cos(wRad);
    const wRy = Math.sin(wRad);
    const tipX = cx + wFx * (r * 0.72);
    const tipY = cy + wFy * (r * 0.72);
    const tailX = cx - wFx * (r * 0.44);
    const tailY = cy - wFy * (r * 0.44);
    const baseX = tipX - wFx * 26;
    const baseY = tipY - wFy * 26;

    const arrowCol = isSurging ? '#FFD147' : '#E53D3D';
    ctx.strokeStyle = arrowCol;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(baseX, baseY);
    ctx.stroke();

    ctx.fillStyle = arrowCol;
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(baseX + wRx * 15, baseY + wRy * 15);
    ctx.lineTo(baseX - wRx * 15, baseY - wRy * 15);
    ctx.closePath();
    ctx.fill();

    // Boat heading chevron
    const bRad = boatDeg * degToRad;
    const bFx = Math.sin(bRad);
    const bFy = -Math.cos(bRad);
    const bRx = Math.cos(bRad);
    const bRy = Math.sin(bRad);
    const bTipX = cx + bFx * (r * 0.56);
    const bTipY = cy + bFy * (r * 0.56);

    ctx.strokeStyle = '#FFF5E1';
    ctx.lineWidth = 5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(bTipX - bFx * 24 - bRx * 14, bTipY - bFy * 24 - bRy * 14);
    ctx.lineTo(bTipX, bTipY);
    ctx.lineTo(bTipX - bFx * 24 + bRx * 14, bTipY - bFy * 24 + bRy * 14);
    ctx.stroke();

    // Brass center pin
    ctx.beginPath();
    ctx.arc(cx, cy, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = '#FFD147';
    ctx.fill();
  }
}
