import * as THREE from 'three';
import type { ProceduralSeaAudio } from '../core/audio';
import type { ProgressionManager } from '../core/progression';
import type { DialogueLine } from '../core/story';
import type { PointOfSail } from '../sailing/windSystem';
import type { IslandDef } from '../world/islands';

export type WorldPopupVariant = 'dmg' | 'crit' | 'parry' | 'rupee' | 'heart';

interface WorldPopupItem {
  el: HTMLElement;
  worldPos: THREE.Vector3;
  age: number;
  maxAge: number;
}

export interface RadarBlip {
  dx: number;
  dz: number;
  color: string;
  size: number;
}

export interface SeaChartContext {
  islands: IslandDef[];
  playerX: number;
  playerZ: number;
  watchtowers: { x: number; z: number }[];
  serpentAlive: boolean;
  serpentX: number;
  serpentZ: number;
  tempestAlive: boolean;
}

export interface HudTelemetry {
  mode: 'Sailing' | 'OnFoot';
  windRelDeg: number;
  boatRelDeg: number;
  camYawRad: number;
  pointOfSail: PointOfSail;
  isSweetSpot: boolean;
  surgeCharge: number;
  canActivateSurge: boolean;
  isSurging: boolean;
  metersPerSec: number;
  canWaveHop: boolean;
  hearts: number;
  maxHearts: number;
  stamina: number;
  gold: number;
  beaconsLit: number;
  totalBeacons: number;
  serpentAlive: boolean;
  tempestAlive: boolean;
  bossName: string;
  bossHpRatio: number;
  showBossBar: boolean;
  dayLabel: string;
  activeQuestText: string;
  actionPrompt: string;
  isCounterReady: boolean;
  isGliding: boolean;
  isLockedOn: boolean;
  radarBlips: RadarBlip[];
}

export class SailingHud {
  private readonly hudRoot: HTMLElement;
  private readonly compassCanvas: HTMLCanvasElement;
  private readonly compassCtx: CanvasRenderingContext2D;
  private readonly windBadge: HTMLElement;
  private readonly centerTitle: HTMLElement;
  private readonly surgeFill: HTMLElement;
  private readonly surgeStatus: HTMLElement;
  private readonly speedValue: HTMLElement;
  private readonly hopPip: HTMLElement;
  private readonly heartsEl: HTMLElement;
  private readonly goldEl: HTMLElement;
  private readonly objectivesEl: HTMLElement;
  private readonly controlsEl: HTMLElement;
  private readonly promptEl: HTMLElement;
  private readonly toastEl: HTMLElement;
  private readonly bossBarEl: HTMLElement;
  private readonly bossNameEl: HTMLElement;
  private readonly bossFillEl: HTMLElement;
  private readonly mapModal: HTMLElement;
  private readonly chartCanvas: HTMLCanvasElement;
  private readonly warpList: HTMLElement;
  private readonly shopModal: HTMLElement;
  private readonly shopList: HTMLElement;
  private readonly titleOverlay: HTMLElement;
  private readonly dialogueBox: HTMLElement;
  private readonly dialogueSpeaker: HTMLElement;
  private readonly dialogueRole: HTMLElement;
  private readonly dialogueText: HTMLElement;
  private readonly letterboxTop: HTMLElement;
  private readonly letterboxBottom: HTMLElement;
  private readonly popupLayer: HTMLElement;
  private readonly popups: WorldPopupItem[] = [];
  private readonly tmpProj = new THREE.Vector3();

  private dialogueQueue: DialogueLine[] = [];
  private toastTimer = 0;
  private lastMode: 'Sailing' | 'OnFoot' | null = null;
  public isMapOpen = false;
  public isShopOpen = false;
  public isTitleVisible = true;

  constructor(
    container: HTMLElement,
    audio: ProceduralSeaAudio,
    hasSave: boolean,
    private readonly onStartVoyage: (continueSave: boolean) => void,
    private readonly onWarpIsland: (island: IslandDef) => void,
    private readonly onPurchase: (item: 'heart' | 'blade' | 'sail' | 'cannon') => void,
  ) {
    const hud = document.createElement('div');
    hud.className = 'hud-root hidden';
    hud.innerHTML = `
      <div class="hud-row">
        <div class="hud-card status-card">
          <div class="status-top">
            <span id="hearts-row" class="hearts-row">♥♥♥♥♥</span>
            <span id="gold-counter" class="gold-counter">0 G</span>
          </div>
          <div id="objective-list" class="objective-list"></div>
          <div class="top-actions">
            <button id="audio-toggle" class="hud-btn" type="button">🔊 SFX</button>
            <button id="map-toggle" class="hud-btn" type="button">🗺 SEA CHART [M]</button>
          </div>
        </div>

        <div class="hud-card compass-card">
          <div class="compass-title">SEA RADAR &amp; WIND</div>
          <canvas id="wind-compass" class="compass-canvas" width="272" height="272"></canvas>
          <div id="wind-state-badge" class="wind-badge">CROSSWIND ★</div>
        </div>
      </div>

      <div class="hud-row hud-row-bottom">
        <div id="controls-card" class="hud-card controls-card"></div>

        <div class="hud-card center-panel">
          <div class="surge-header">
            <span id="center-title" class="surge-title">CROSSWIND SURGE</span>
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

    const prompt = document.createElement('div');
    prompt.className = 'action-prompt';
    prompt.id = 'action-prompt';

    const toast = document.createElement('div');
    toast.className = 'toast-banner';
    toast.id = 'hud-toast';

    const bossBar = document.createElement('div');
    bossBar.className = 'boss-bar';
    bossBar.innerHTML = `
      <div id="boss-name" class="boss-name">LEVIATHAN OF THE WAKE</div>
      <div class="boss-track"><div id="boss-fill" class="boss-fill"></div></div>
    `;

    // Sea Chart & Fast-Travel Warp Modal
    const mapModal = document.createElement('div');
    mapModal.className = 'map-modal';
    mapModal.id = 'map-modal';
    mapModal.innerHTML = `
      <div class="map-box" style="max-height:90vh;overflow:auto;">
        <div class="map-title">GREAT SEA CHART · WARP MELODY</div>
        <div class="map-sub">3 Handcrafted Islands · Ignite any summit Wind Beacon to unlock instant fast-travel.</div>
        <canvas id="sea-chart-canvas" class="sea-chart-canvas" width="840" height="480"></canvas>
        <div id="warp-list" class="warp-list"></div>
        <button id="map-close" class="hud-btn" type="button">CLOSE [M]</button>
      </div>
    `;

    // Harbor Upgrade Shop Modal
    const shopModal = document.createElement('div');
    shopModal.className = 'map-modal';
    shopModal.id = 'shop-modal';
    shopModal.innerHTML = `
      <div class="map-box">
        <div class="map-title">HARBOR OUTFITTER · UPGRADES</div>
        <div class="map-sub">Spend salvaged &amp; battle Gold to upgrade your Hero and Ship.</div>
        <div id="shop-list" class="warp-list"></div>
        <button id="shop-close" class="hud-btn" type="button">LEAVE SHOP</button>
      </div>
    `;

    // Live Cinematic Title Overlay
    const titleOverlay = document.createElement('div');
    titleOverlay.className = 'title-overlay';
    titleOverlay.id = 'title-overlay';
    titleOverlay.innerHTML = `
      <div class="title-logo">WINDWAKE</div>
      <div class="title-tagline">THE SONG OF THE THREE WINDS</div>
      <div class="title-buttons">
        ${hasSave ? '<button id="btn-continue" class="title-cta" type="button">CONTINUE VOYAGE</button>' : ''}
        <button id="btn-start" class="title-cta ${hasSave ? 'secondary' : ''}" type="button">${hasSave ? 'NEW VOYAGE' : 'BEGIN VOYAGE'}</button>
      </div>
      <div class="title-features">
        Explore Outset Cove, Dragonroost Spire &amp; Sunken Temple Arch · Talk with Boreas &amp; Elder Maren · Paraglide, Grapple, Parry &amp; Conquer the Sea-Serpent and Tempest Construct
      </div>
    `;

    // Wind-Waker-style Story Dialogue Box
    const dialogueBox = document.createElement('div');
    dialogueBox.className = 'dialogue-box';
    dialogueBox.id = 'dialogue-box';
    dialogueBox.innerHTML = `
      <div class="dialogue-header">
        <span id="dlg-speaker" class="dialogue-speaker"></span>
        <span id="dlg-role" class="dialogue-role"></span>
      </div>
      <div id="dlg-text" class="dialogue-text"></div>
      <div class="dialogue-hint">[SPACE / F / CLICK] CONTINUE ▸</div>
    `;

    const letterboxTop = document.createElement('div');
    letterboxTop.className = 'letterbox-bar top';
    letterboxTop.id = 'z-letterbox-top';

    const letterboxBottom = document.createElement('div');
    letterboxBottom.className = 'letterbox-bar bottom';
    letterboxBottom.id = 'z-letterbox-bottom';

    const popupLayer = document.createElement('div');
    popupLayer.className = 'world-popup-layer';
    popupLayer.id = 'world-popup-layer';

    container.append(letterboxTop, letterboxBottom, popupLayer, hud, prompt, toast, bossBar, mapModal, shopModal, dialogueBox, titleOverlay);

    this.hudRoot = hud;
    this.compassCanvas = hud.querySelector('#wind-compass') as HTMLCanvasElement;
    this.compassCtx = this.compassCanvas.getContext('2d')!;
    this.windBadge = hud.querySelector('#wind-state-badge') as HTMLElement;
    this.centerTitle = hud.querySelector('#center-title') as HTMLElement;
    this.surgeFill = hud.querySelector('#surge-fill') as HTMLElement;
    this.surgeStatus = hud.querySelector('#surge-status') as HTMLElement;
    this.speedValue = hud.querySelector('#speed-value') as HTMLElement;
    this.hopPip = hud.querySelector('#hop-pip') as HTMLElement;
    this.heartsEl = hud.querySelector('#hearts-row') as HTMLElement;
    this.goldEl = hud.querySelector('#gold-counter') as HTMLElement;
    this.objectivesEl = hud.querySelector('#objective-list') as HTMLElement;
    this.controlsEl = hud.querySelector('#controls-card') as HTMLElement;
    this.promptEl = prompt;
    this.toastEl = toast;
    this.bossBarEl = bossBar;
    this.bossNameEl = bossBar.querySelector('#boss-name') as HTMLElement;
    this.bossFillEl = bossBar.querySelector('#boss-fill') as HTMLElement;
    this.mapModal = mapModal;
    this.chartCanvas = mapModal.querySelector('#sea-chart-canvas') as HTMLCanvasElement;
    this.warpList = mapModal.querySelector('#warp-list') as HTMLElement;
    this.shopModal = shopModal;
    this.shopList = shopModal.querySelector('#shop-list') as HTMLElement;
    this.titleOverlay = titleOverlay;
    this.dialogueBox = dialogueBox;
    this.dialogueSpeaker = dialogueBox.querySelector('#dlg-speaker') as HTMLElement;
    this.dialogueRole = dialogueBox.querySelector('#dlg-role') as HTMLElement;
    this.dialogueText = dialogueBox.querySelector('#dlg-text') as HTMLElement;
    this.letterboxTop = letterboxTop;
    this.letterboxBottom = letterboxBottom;
    this.popupLayer = popupLayer;

    dialogueBox.addEventListener('click', () => {
      audio.playCrosswindChime();
      this.advanceDialogue();
    });

    const audioBtn = hud.querySelector('#audio-toggle') as HTMLButtonElement;
    audioBtn.addEventListener('click', () => {
      audio.unlock();
      audio.setMuted(!audio.isMuted);
      audioBtn.textContent = audio.isMuted ? '🔇 MUTED' : '🔊 SFX';
    });

    (mapModal.querySelector('#map-close') as HTMLButtonElement).addEventListener('click', () => this.closeMap());
    (shopModal.querySelector('#shop-close') as HTMLButtonElement).addEventListener('click', () => this.closeShop());

    titleOverlay.querySelector('#btn-continue')?.addEventListener('click', () => {
      audio.unlock();
      this.hideTitle();
      this.onStartVoyage(true);
    });
    titleOverlay.querySelector('#btn-start')?.addEventListener('click', () => {
      audio.unlock();
      this.hideTitle();
      this.onStartVoyage(false);
    });
  }

  get isDialogueOpen(): boolean {
    return this.dialogueQueue.length > 0;
  }

  startDialogue(lines: readonly DialogueLine[]): void {
    if (lines.length === 0) return;
    this.dialogueQueue = [...lines];
    this.hudRoot.classList.add('hidden');
    this.promptEl.classList.remove('visible');
    this.renderCurrentDialogue();
  }

  advanceDialogue(): void {
    if (this.dialogueQueue.length === 0) return;
    this.dialogueQueue.shift();
    if (this.dialogueQueue.length === 0) {
      this.dialogueBox.classList.remove('visible');
      if (!this.isTitleVisible) this.hudRoot.classList.remove('hidden');
    } else {
      this.renderCurrentDialogue();
    }
  }

  private renderCurrentDialogue(): void {
    const cur = this.dialogueQueue[0];
    this.dialogueSpeaker.textContent = cur.speaker;
    this.dialogueRole.textContent = cur.role;
    this.dialogueText.textContent = cur.text;
    this.dialogueBox.classList.add('visible');
  }

  hideTitle(): void {
    this.isTitleVisible = false;
    this.titleOverlay.classList.add('hidden');
    this.hudRoot.classList.remove('hidden');
  }

  toggleMap(ctx: SeaChartContext): void {
    if (this.isMapOpen) this.closeMap();
    else this.openMap(ctx);
  }

  openMap(ctx: SeaChartContext): void {
    this.closeShop();
    this.isMapOpen = true;
    this.mapModal.classList.add('open');
    this.drawSeaChart(ctx);
    this.warpList.innerHTML = '';

    for (const isl of ctx.islands) {
      const row = document.createElement('div');
      row.className = 'warp-item';
      row.innerHTML = `
        <div>
          <div style="font-weight:800;font-size:12.5px">${isl.name} <span style="opacity:0.65;font-weight:500">· ${isl.subtitle}</span></div>
          <div style="font-size:11px;color:${isl.warpUnlocked ? '#2ED3C6' : 'rgba(235,246,255,0.6)'}">
            ${isl.warpUnlocked ? '★ Wind Beacon Lit — Warp Ready' : 'Unlit — Ignite summit Wind Beacon'}
          </div>
        </div>
      `;
      const btn = document.createElement('button');
      btn.className = 'warp-btn';
      btn.textContent = isl.warpUnlocked ? 'WARP' : 'LOCKED';
      btn.disabled = !isl.warpUnlocked;
      btn.addEventListener('click', () => {
        this.closeMap();
        this.onWarpIsland(isl);
      });
      row.appendChild(btn);
      this.warpList.appendChild(row);
    }
  }

  closeMap(): void {
    this.isMapOpen = false;
    this.mapModal.classList.remove('open');
  }

  openShop(prog: ProgressionManager): void {
    this.closeMap();
    this.isShopOpen = true;
    this.shopModal.classList.add('open');
    this.renderShopItems(prog);
  }

  renderShopItems(prog: ProgressionManager): void {
    this.shopList.innerHTML = '';
    const d = prog.data;
    const entries: { id: 'heart' | 'blade' | 'sail' | 'cannon'; name: string; desc: string; cost: number; owned: boolean }[] = [
      { id: 'heart', name: `Heart Container (${d.upgrades.extraHearts}/3)`, desc: '+1 Max Heart & Full Heal', cost: 150, owned: d.upgrades.extraHearts >= 3 },
      { id: 'blade', name: 'Gale-Forged Blade', desc: '+65% Sword Combo & Counter Damage', cost: 220, owned: d.upgrades.galeBlade },
      { id: 'sail', name: 'Swift Sail', desc: '+22% Sailing Speed & Crosswind Charge', cost: 250, owned: d.upgrades.swiftSail },
      { id: 'cannon', name: 'Heavy Brass Cannon', desc: '2x Boat Cannon Damage vs Bosses', cost: 200, owned: d.upgrades.heavyCannon },
    ];

    for (const item of entries) {
      const row = document.createElement('div');
      row.className = 'warp-item';
      row.innerHTML = `
        <div>
          <div style="font-weight:800;font-size:13px">${item.name}</div>
          <div style="font-size:11px;color:rgba(235,246,255,0.72)">${item.desc}</div>
        </div>
      `;
      const btn = document.createElement('button');
      btn.className = 'warp-btn';
      btn.textContent = item.owned ? 'OWNED' : `${item.cost} G`;
      btn.disabled = item.owned || d.gold < item.cost;
      btn.addEventListener('click', () => {
        this.onPurchase(item.id);
        this.renderShopItems(prog);
      });
      row.appendChild(btn);
      this.shopList.appendChild(row);
    }
  }

  closeShop(): void {
    this.isShopOpen = false;
    this.shopModal.classList.remove('open');
  }

  showToast(message: string, durationSec = 1.4): void {
    this.toastEl.textContent = message;
    this.toastEl.classList.add('visible');
    this.toastTimer = durationSec;
  }

  spawnWorldPopup(worldPos: THREE.Vector3, text: string, variant: WorldPopupVariant = 'dmg'): void {
    const el = document.createElement('div');
    el.className = `world-popup ${variant}`;
    el.textContent = text;
    this.popupLayer.appendChild(el);
    this.popups.push({
      el,
      worldPos: worldPos.clone(),
      age: 0,
      maxAge: variant === 'parry' || variant === 'crit' ? 1.0 : 0.8,
    });
  }

  updateWorldPopups(camera: THREE.Camera, dt: number): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const p = this.popups[i];
      p.age += dt;
      if (p.age >= p.maxAge) {
        p.el.remove();
        this.popups.splice(i, 1);
        continue;
      }
      p.worldPos.y += dt * 1.65;
      this.tmpProj.copy(p.worldPos).project(camera);
      if (this.tmpProj.z > 1) {
        p.el.style.opacity = '0';
        continue;
      }
      const sx = (this.tmpProj.x * 0.5 + 0.5) * w;
      const sy = (-this.tmpProj.y * 0.5 + 0.5) * h;
      const t = p.age / p.maxAge;
      const scale = t < 0.16 ? 0.75 + (t / 0.16) * 0.4 : 1.15 - (t - 0.16) * 0.25;
      p.el.style.left = `${sx.toFixed(1)}px`;
      p.el.style.top = `${sy.toFixed(1)}px`;
      p.el.style.opacity = `${Math.max(0, 1 - Math.pow(t, 1.8)).toFixed(2)}`;
      p.el.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(2)})`;
    }
  }

  update(t: HudTelemetry, dt: number): void {
    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) this.toastEl.classList.remove('visible');
    }

    const showZBars = t.mode === 'OnFoot' && t.isLockedOn && !this.isDialogueOpen && !this.isTitleVisible;
    this.letterboxTop.classList.toggle('active', showZBars);
    this.letterboxBottom.classList.toggle('active', showZBars);

    this.heartsEl.textContent = '♥'.repeat(t.hearts) + '♡'.repeat(Math.max(0, t.maxHearts - t.hearts));
    this.goldEl.innerHTML = `${t.gold} G <span class="day-badge">${t.dayLabel}</span>`;

    const beaconsDone = t.beaconsLit >= t.totalBeacons;
    this.objectivesEl.innerHTML = `
      <div style="color:#FFD147;font-weight:800;margin-bottom:3px">★ ${t.activeQuestText}</div>
      <div class="${beaconsDone ? 'done' : ''}">• Wind Beacons: ${t.beaconsLit} / ${t.totalBeacons}</div>
      <div class="${!t.serpentAlive ? 'done' : ''}">• Sea-Serpent: ${!t.serpentAlive ? 'SLAIN ★' : 'North Strait'}</div>
      <div class="${!t.tempestAlive ? 'done' : ''}">• Tempest Boss: ${!t.tempestAlive ? 'DEFEATED ★' : 'Dragonroost Summit'}</div>
    `;

    if (this.lastMode !== t.mode) {
      this.lastMode = t.mode;
      if (t.mode === 'Sailing') {
        this.controlsEl.innerHTML = `
          <div><b>W / S</b> Sail / Brake · <b>A/D</b> Steer</div>
          <div><b class="gold">SHIFT</b> Surge · <b class="teal">SPACE</b> Wave Hop</div>
          <div><b>LMB</b> Cannon · <b>R</b> Sonar · <b>Q/E</b> Wind</div>
          <div><b>F</b> Disembark/Salvage · <b>M</b> Chart</div>
        `;
      } else {
        this.controlsEl.innerHTML = `
          <div><b>WASD</b> Run · <b>Q/E</b> Camera · <b>SPACE</b> Jump/Glide</div>
          <div><b class="gold">LMB/J</b> Sword Combo · <b class="teal">RMB/K</b> Parry</div>
          <div><b>SHIFT</b> Dodge Roll · <b>G</b> Grapple · <b>TAB</b> Lock-On</div>
          <div><b>F</b> Talk / Interact / Board Boreas</div>
        `;
      }
    }

    this.bossBarEl.classList.toggle('visible', t.showBossBar);
    this.bossNameEl.textContent = t.bossName;
    this.bossFillEl.style.width = `${Math.max(0, Math.min(100, t.bossHpRatio * 100)).toFixed(1)}%`;

    if (t.actionPrompt) {
      this.promptEl.textContent = t.actionPrompt;
      this.promptEl.classList.add('visible');
    } else {
      this.promptEl.classList.remove('visible');
    }

    if (t.mode === 'Sailing') {
      this.centerTitle.textContent = 'CROSSWIND SURGE';
      const pct = Math.max(0, Math.min(100, t.surgeCharge * 100));
      this.surgeFill.style.width = `${pct.toFixed(1)}%`;
      this.surgeFill.classList.toggle('ready', t.isSurging || t.canActivateSurge);
      this.surgeStatus.textContent = t.isSurging ? 'SURGING!' : t.canActivateSurge ? 'SHIFT TO SURGE!' : t.isSweetSpot ? 'CHARGING...' : 'CATCH CROSSWIND';
      this.speedValue.textContent = `${(t.metersPerSec * 1.94384).toFixed(1)} KN`;
      this.hopPip.textContent = t.canWaveHop ? 'WAVE HOP READY' : 'HOP RECOVERING';
      this.hopPip.classList.toggle('cooling', !t.canWaveHop);
    } else {
      this.centerTitle.textContent = 'STAMINA · ON FOOT';
      this.surgeFill.style.width = `${(t.stamina * 100).toFixed(1)}%`;
      this.surgeFill.classList.toggle('ready', t.isCounterReady);
      this.surgeStatus.textContent = t.isCounterReady ? '⚡ COUNTER WINDOW!' : t.isGliding ? 'PARAGLIDING' : 'EXPLORING';
      this.speedValue.textContent = `${t.metersPerSec.toFixed(1)} M/S`;
      this.hopPip.textContent = t.isCounterReady ? 'PRESS ATTACK!' : 'PARRY READY [RMB]';
      this.hopPip.classList.toggle('cooling', false);
    }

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

    this.drawCompassAndRadar(t);
  }

  private drawSeaChart(c: SeaChartContext): void {
    const ctx = this.chartCanvas.getContext('2d');
    if (!ctx) return;
    const w = this.chartCanvas.width;
    const h = this.chartCanvas.height;

    ctx.fillStyle = '#0D274D';
    ctx.fillRect(0, 0, w, h);

    // Classic Wind-Waker-style Sea Chart grid lines
    ctx.strokeStyle = 'rgba(181, 235, 253, 0.14)';
    ctx.lineWidth = 1.5;
    for (let gx = 1; gx < 6; gx++) {
      ctx.beginPath(); ctx.moveTo((w / 6) * gx, 0); ctx.lineTo((w / 6) * gx, h); ctx.stroke();
    }
    for (let gy = 1; gy < 4; gy++) {
      ctx.beginPath(); ctx.moveTo(0, (h / 4) * gy); ctx.lineTo(w, (h / 4) * gy); ctx.stroke();
    }

    const toX = (wx: number) => w * 0.5 + (wx / 380) * (w * 0.44);
    const toY = (wz: number) => h * 0.55 - ((wz - 70) / 420) * (h * 0.46);

    // Pirate Watchtowers
    for (const wt of c.watchtowers) {
      ctx.fillStyle = '#E53D3D';
      ctx.fillRect(toX(wt.x) - 5, toY(wt.z) - 5, 10, 10);
    }

    // Sea-Serpent Boss patrol icon
    if (c.serpentAlive) {
      ctx.beginPath();
      ctx.arc(toX(c.serpentX), toY(c.serpentZ), 13, 0, Math.PI * 2);
      ctx.strokeStyle = '#FF8B2E';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#FF8B2E';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText('🐍 LEVIATHAN', toX(c.serpentX) + 16, toY(c.serpentZ) + 5);
    }

    // All 7 Islands
    for (const isl of c.islands) {
      const ix = toX(isl.center.x);
      const iy = toY(isl.center.z);
      ctx.beginPath();
      ctx.arc(ix, iy, 15, 0, Math.PI * 2);
      ctx.fillStyle = isl.style === 'basalt' ? '#C95A3A' : isl.warpUnlocked ? '#2ED3C6' : '#47BD61';
      ctx.fill();
      ctx.strokeStyle = isl.warpUnlocked ? '#FFD147' : '#FFF5E1';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = '#FFF5E1';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText(isl.name, ix + 19, iy + 5);
    }

    // Live Player Position Marker
    const px = toX(c.playerX);
    const py = toY(c.playerZ);
    ctx.beginPath();
    ctx.arc(px, py, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#FFD147';
    ctx.fill();
    ctx.strokeStyle = '#102442';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  private drawCompassAndRadar(t: HudTelemetry): void {
    const ctx = this.compassCtx;
    const w = this.compassCanvas.width;
    const h = this.compassCanvas.height;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    const degToRad = Math.PI / 180;

    ctx.clearRect(0, 0, w, h);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(11, 28, 54, 0.92)';
    ctx.fill();

    const windRad = (t.windRelDeg - 90) * degToRad;
    ctx.strokeStyle = t.isSurging ? '#FFD147' : t.isSweetSpot ? 'rgba(255, 209, 71, 0.92)' : 'rgba(46, 211, 198, 0.42)';
    ctx.lineWidth = 10;
    ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.arc(cx, cy, r - 7, windRad + 50 * degToRad, windRad + 115 * degToRad); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, r - 7, windRad - 115 * degToRad, windRad - 50 * degToRad); ctx.stroke();

    const radarRange = 420;
    const cosCam = Math.cos(t.camYawRad);
    const sinCam = Math.sin(t.camYawRad);
    for (const blip of t.radarBlips) {
      const fwdProj = blip.dx * sinCam + blip.dz * cosCam;
      const rightProj = -blip.dx * cosCam + blip.dz * sinCam;
      let nx = rightProj / radarRange;
      let ny = -fwdProj / radarRange;
      const dist = Math.hypot(nx, ny);
      if (dist > 0.84) { nx = (nx / dist) * 0.84; ny = (ny / dist) * 0.84; }
      ctx.beginPath();
      ctx.arc(cx + nx * r, cy + ny * r, blip.size, 0, Math.PI * 2);
      ctx.fillStyle = blip.color;
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = t.isSweetSpot ? '#FFD147' : 'rgba(181, 235, 253, 0.62)';
    ctx.lineWidth = 4;
    ctx.stroke();

    const wRad = t.windRelDeg * degToRad;
    const wFx = Math.sin(wRad), wFy = -Math.cos(wRad);
    const wRx = Math.cos(wRad), wRy = Math.sin(wRad);
    const tipX = cx + wFx * (r * 0.68), tipY = cy + wFy * (r * 0.68);
    const tailX = cx - wFx * (r * 0.34), tailY = cy - wFy * (r * 0.34);
    const baseX = tipX - wFx * 22, baseY = tipY - wFy * 22;
    const arrowCol = t.isSurging ? '#FFD147' : '#E53D3D';

    ctx.strokeStyle = arrowCol;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(tailX, tailY); ctx.lineTo(baseX, baseY); ctx.stroke();

    ctx.fillStyle = arrowCol;
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(baseX + wRx * 12, baseY + wRy * 12);
    ctx.lineTo(baseX - wRx * 12, baseY - wRy * 12);
    ctx.closePath();
    ctx.fill();

    const bRad = t.boatRelDeg * degToRad;
    const bFx = Math.sin(bRad), bFy = -Math.cos(bRad);
    const bRx = Math.cos(bRad), bRy = Math.sin(bRad);
    const bTipX = cx + bFx * 18, bTipY = cy + bFy * 18;
    ctx.strokeStyle = '#FFF5E1';
    ctx.lineWidth = 4.5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(bTipX - bFx * 18 - bRx * 11, bTipY - bFy * 18 - bRy * 11);
    ctx.lineTo(bTipX, bTipY);
    ctx.lineTo(bTipX - bFx * 18 + bRx * 11, bTipY - bFy * 18 + bRy * 11);
    ctx.stroke();
  }
}
