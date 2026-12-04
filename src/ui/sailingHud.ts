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
  smallKeys: number;
  beaconsLit: number;
  totalBeacons: number;
  serpentAlive: boolean;
  tempestAlive: boolean;
  bossName: string;
  bossHpRatio: number;
  showBossBar: boolean;
  dayLabel: string;
  activeQuestText: string;
  actionKey: string;
  actionLabel: string;
  actionGold?: boolean;
  isCounterReady: boolean;
  isGliding: boolean;
  isLockedOn: boolean;
  radarBlips: RadarBlip[];
}

export class SailingHud {
  private readonly hudRoot: HTMLElement;
  private readonly compassCanvas: HTMLCanvasElement;
  private readonly compassCtx: CanvasRenderingContext2D;
  private readonly windCaption: HTMLElement;
  private readonly heartsEl: HTMLElement;
  private readonly questTextEl: HTMLElement;
  private readonly keyBadgeEl: HTMLElement;
  private readonly rupeeCountEl: HTMLElement;
  private readonly slimMeterEl: HTMLElement;
  private readonly meterTitleEl: HTMLElement;
  private readonly meterValueEl: HTMLElement;
  private readonly meterFillEl: HTMLElement;
  private readonly actionOrbEl: HTMLElement;
  private readonly actionKeyEl: HTMLElement;
  private readonly actionLabelEl: HTMLElement;
  private readonly toastEl: HTMLElement;
  private readonly bossBarEl: HTMLElement;
  private readonly bossNameEl: HTMLElement;
  private readonly bossFillEl: HTMLElement;
  private readonly mapModal: HTMLElement;
  private readonly chartCanvas: HTMLCanvasElement;
  private readonly warpList: HTMLElement;
  private readonly shopModal: HTMLElement;
  private readonly shopList: HTMLElement;
  private readonly controlsModal: HTMLElement;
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
  public isMapOpen = false;
  public isShopOpen = false;
  public isControlsOpen = false;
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
        <div class="zelda-top-left">
          <div id="hearts-row" class="hearts-row">♥♥♥♥♥</div>
          <div class="quest-line">
            <span class="quest-star">★</span>
            <span id="quest-text">Talk to Elder Maren on Outset Pier</span>
            <span id="dungeon-key-badge" class="dungeon-key-badge">🔑 <span id="key-count">0</span></span>
          </div>
        </div>

        <div class="zelda-top-right">
          <button id="map-toggle" class="hud-icon-btn" type="button">🗺 CHART [M]</button>
          <button id="help-toggle" class="hud-icon-btn" type="button">? [H]</button>
          <button id="audio-toggle" class="hud-icon-btn" type="button">🔊</button>
        </div>
      </div>

      <div class="hud-row hud-row-bottom">
        <div class="zelda-bottom-left">
          <div class="rupee-display">
            <svg class="rupee-icon" viewBox="0 0 24 32" xmlns="http://www.w3.org/2000/svg">
              <polygon points="12,1 22,9 22,23 12,31 2,23 2,9" fill="#2ee86c" stroke="#0e2240" stroke-width="2.5"/>
              <polygon points="12,5 18,11 18,21 12,27 6,21 6,11" fill="#8bffb0" opacity="0.55"/>
            </svg>
            <span id="rupee-count" class="rupee-count">0</span>
          </div>

          <div id="slim-meter" class="slim-meter">
            <div class="slim-meter-label">
              <span id="meter-title">SURGE</span>
              <span id="meter-value">0 KN</span>
            </div>
            <div class="slim-meter-track">
              <div id="meter-fill" class="slim-meter-fill"></div>
            </div>
          </div>
        </div>

        <div class="zelda-bottom-right">
          <div id="action-orb" class="action-orb">
            <span id="action-key" class="action-key">F</span>
            <span id="action-label">Talk</span>
          </div>

          <div class="wind-dial-wrap">
            <canvas id="wind-compass" class="compass-canvas" width="208" height="208"></canvas>
            <div id="wind-caption" class="wind-caption">WIND</div>
          </div>
        </div>
      </div>
    `;

    const toast = document.createElement('div');
    toast.className = 'toast-banner';
    toast.id = 'hud-toast';

    const bossBar = document.createElement('div');
    bossBar.className = 'boss-bar';
    bossBar.innerHTML = `
      <div id="boss-name" class="boss-name">LEVIATHAN OF THE WAKE</div>
      <div class="boss-track"><div id="boss-fill" class="boss-fill"></div></div>
    `;

    const mapModal = document.createElement('div');
    mapModal.className = 'map-modal';
    mapModal.id = 'map-modal';
    mapModal.innerHTML = `
      <div class="map-box">
        <div class="map-title">GREAT SEA CHART · WARP MELODY</div>
        <div class="map-sub">Ignite any island Wind Beacon to unlock instant Fast-Travel.</div>
        <canvas id="sea-chart-canvas" class="sea-chart-canvas" width="840" height="480"></canvas>
        <div id="warp-list" class="warp-list"></div>
        <button id="map-close" class="hud-icon-btn" type="button">CLOSE [M]</button>
      </div>
    `;

    const shopModal = document.createElement('div');
    shopModal.className = 'map-modal';
    shopModal.id = 'shop-modal';
    shopModal.innerHTML = `
      <div class="map-box">
        <div class="map-title">MINA'S HARBOR OUTFITTER</div>
        <div class="map-sub">Spend Rupees to strengthen your Hero &amp; Ship.</div>
        <div id="shop-list" class="warp-list"></div>
        <button id="shop-close" class="hud-icon-btn" type="button">LEAVE SHOP</button>
      </div>
    `;

    const controlsModal = document.createElement('div');
    controlsModal.className = 'map-modal';
    controlsModal.id = 'controls-modal';
    controlsModal.innerHTML = `
      <div class="map-box">
        <div class="map-title">CONTROLS</div>
        <div class="controls-grid">
          <div class="controls-col">
            <h4>ON FOOT &amp; DUNGEON</h4>
            <div><b>WASD</b> Run / Push Blocks</div>
            <div><b>SPACE</b> Jump · Hold to Paraglide</div>
            <div><b>LMB / J</b> 3-Hit Sword &amp; Smash Pots</div>
            <div><b>RMB / K</b> Shield Parry (Slow-Mo Counter!)</div>
            <div><b>TAB</b> Z-Targeting Lock-On</div>
            <div><b>SHIFT</b> Dodge Roll / Side-Hop</div>
            <div><b>G</b> Grapple Ring · <b>F</b> Interact</div>
          </div>
          <div class="controls-col">
            <h4>SAILING BOREAS</h4>
            <div><b>W / S</b> Unfurl Sail / Brake</div>
            <div><b>A / D</b> Steer Rudder</div>
            <div><b>Q / E</b> Shift Wind Direction</div>
            <div><b>SHIFT</b> Crosswind Surge Boost</div>
            <div><b>SPACE</b> Wave Hop</div>
            <div><b>LMB</b> Fire Cannon · <b>R</b> Sonar Ping</div>
            <div><b>F</b> Disembark / Salvage · <b>M</b> Sea Chart</div>
          </div>
        </div>
        <button id="controls-close" class="hud-icon-btn" type="button">CLOSE [H]</button>
      </div>
    `;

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
    `;

    const dialogueBox = document.createElement('div');
    dialogueBox.className = 'dialogue-box';
    dialogueBox.id = 'dialogue-box';
    dialogueBox.innerHTML = `
      <div class="dialogue-header">
        <span id="dlg-speaker" class="dialogue-speaker"></span>
        <span id="dlg-role" class="dialogue-role"></span>
      </div>
      <div id="dlg-text" class="dialogue-text"></div>
      <div class="dialogue-hint">[SPACE / F / CLICK] ▸</div>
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

    container.append(
      letterboxTop,
      letterboxBottom,
      popupLayer,
      hud,
      toast,
      bossBar,
      mapModal,
      shopModal,
      controlsModal,
      dialogueBox,
      titleOverlay,
    );

    this.hudRoot = hud;
    this.compassCanvas = hud.querySelector('#wind-compass') as HTMLCanvasElement;
    this.compassCtx = this.compassCanvas.getContext('2d')!;
    this.windCaption = hud.querySelector('#wind-caption') as HTMLElement;
    this.heartsEl = hud.querySelector('#hearts-row') as HTMLElement;
    this.questTextEl = hud.querySelector('#quest-text') as HTMLElement;
    this.keyBadgeEl = hud.querySelector('#dungeon-key-badge') as HTMLElement;
    this.rupeeCountEl = hud.querySelector('#rupee-count') as HTMLElement;
    this.slimMeterEl = hud.querySelector('#slim-meter') as HTMLElement;
    this.meterTitleEl = hud.querySelector('#meter-title') as HTMLElement;
    this.meterValueEl = hud.querySelector('#meter-value') as HTMLElement;
    this.meterFillEl = hud.querySelector('#meter-fill') as HTMLElement;
    this.actionOrbEl = hud.querySelector('#action-orb') as HTMLElement;
    this.actionKeyEl = hud.querySelector('#action-key') as HTMLElement;
    this.actionLabelEl = hud.querySelector('#action-label') as HTMLElement;
    this.toastEl = toast;
    this.bossBarEl = bossBar;
    this.bossNameEl = bossBar.querySelector('#boss-name') as HTMLElement;
    this.bossFillEl = bossBar.querySelector('#boss-fill') as HTMLElement;
    this.mapModal = mapModal;
    this.chartCanvas = mapModal.querySelector('#sea-chart-canvas') as HTMLCanvasElement;
    this.warpList = mapModal.querySelector('#warp-list') as HTMLElement;
    this.shopModal = shopModal;
    this.shopList = shopModal.querySelector('#shop-list') as HTMLElement;
    this.controlsModal = controlsModal;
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
      audioBtn.textContent = audio.isMuted ? '🔇' : '🔊';
    });

    hud.querySelector('#help-toggle')?.addEventListener('click', () => this.toggleControls());
    controlsModal.querySelector('#controls-close')?.addEventListener('click', () => this.closeControls());
    mapModal.querySelector('#map-close')?.addEventListener('click', () => this.closeMap());
    shopModal.querySelector('#shop-close')?.addEventListener('click', () => this.closeShop());

    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyH' && !this.isTitleVisible && !this.isDialogueOpen) {
        this.toggleControls();
      }
    });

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

  get isAnyModalOpen(): boolean {
    return this.isMapOpen || this.isShopOpen || this.isControlsOpen;
  }

  startDialogue(lines: readonly DialogueLine[]): void {
    if (lines.length === 0) return;
    this.dialogueQueue = [...lines];
    this.hudRoot.classList.add('hidden');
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

  toggleControls(): void {
    if (this.isControlsOpen) this.closeControls();
    else {
      this.closeMap();
      this.closeShop();
      this.isControlsOpen = true;
      this.controlsModal.classList.add('open');
    }
  }

  closeControls(): void {
    this.isControlsOpen = false;
    this.controlsModal.classList.remove('open');
  }

  toggleMap(ctx: SeaChartContext): void {
    if (this.isMapOpen) this.closeMap();
    else this.openMap(ctx);
  }

  openMap(ctx: SeaChartContext): void {
    this.closeShop();
    this.closeControls();
    this.isMapOpen = true;
    this.mapModal.classList.add('open');
    this.drawSeaChart(ctx);
    this.warpList.innerHTML = '';

    for (const isl of ctx.islands) {
      const row = document.createElement('div');
      row.className = 'warp-item';
      row.innerHTML = `
        <div>
          <div style="font-weight:800;font-size:13px">${isl.name} <span style="opacity:0.65;font-weight:500">· ${isl.subtitle}</span></div>
          <div style="font-size:11px;color:${isl.warpUnlocked ? '#2EE6D6' : 'rgba(255,248,231,0.62)'}">
            ${isl.warpUnlocked ? '★ Wind Beacon Lit — Warp Ready' : 'Unlit — Ignite Wind Beacon'}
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
    this.closeControls();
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
          <div style="font-size:11px;color:rgba(255,248,231,0.74)">${item.desc}</div>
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

  showToast(message: string, durationSec = 1.5): void {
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
    this.questTextEl.textContent = t.activeQuestText;
    this.rupeeCountEl.textContent = `${t.gold}`;

    this.keyBadgeEl.classList.toggle('visible', t.smallKeys > 0);
    const keyCountEl = this.keyBadgeEl.querySelector('#key-count');
    if (keyCountEl) keyCountEl.textContent = `${t.smallKeys}`;

    this.bossBarEl.classList.toggle('visible', t.showBossBar);
    this.bossNameEl.textContent = t.bossName;
    this.bossFillEl.style.width = `${Math.max(0, Math.min(100, t.bossHpRatio * 100)).toFixed(1)}%`;

    // Classic Nintendo diegetic Action Orb (only visible when an action is available!)
    if (t.actionLabel) {
      this.actionKeyEl.textContent = t.actionKey;
      this.actionLabelEl.textContent = t.actionLabel;
      this.actionOrbEl.classList.toggle('gold', !!t.actionGold);
      this.actionOrbEl.classList.add('visible');
    } else {
      this.actionOrbEl.classList.remove('visible');
    }

    // Slim contextual meter: only visible while Sailing or while Gliding/Stamina < 98% or Counter Ready!
    if (t.mode === 'Sailing') {
      this.slimMeterEl.classList.add('active');
      this.meterTitleEl.textContent = t.isSurging ? 'SURGING!' : t.canActivateSurge ? 'SHIFT · SURGE' : 'SURGE';
      this.meterValueEl.textContent = `${(t.metersPerSec * 1.94384).toFixed(0)} KN`;
      this.meterFillEl.style.width = `${Math.max(0, Math.min(100, t.surgeCharge * 100)).toFixed(1)}%`;
      this.meterFillEl.classList.toggle('ready', t.isSurging || t.canActivateSurge);
    } else {
      const showStamina = t.isGliding || t.stamina < 0.98 || t.isCounterReady;
      this.slimMeterEl.classList.toggle('active', showStamina);
      this.meterTitleEl.textContent = t.isCounterReady ? 'COUNTER!' : 'STAMINA';
      this.meterValueEl.textContent = t.isGliding ? 'GLIDE' : '';
      this.meterFillEl.style.width = `${(t.stamina * 100).toFixed(1)}%`;
      this.meterFillEl.classList.toggle('ready', t.isCounterReady);
    }

    this.windCaption.classList.toggle('sweet', t.mode === 'Sailing' && t.isSweetSpot);
    this.windCaption.textContent =
      t.mode === 'Sailing'
        ? t.isSweetSpot
          ? 'CROSSWIND ★'
          : t.pointOfSail === 'InIrons'
            ? 'HEADWIND'
            : 'SAIL WIND'
        : t.dayLabel;

    this.drawCompassAndRadar(t);
  }

  private drawSeaChart(c: SeaChartContext): void {
    const ctx = this.chartCanvas.getContext('2d');
    if (!ctx) return;
    const w = this.chartCanvas.width;
    const h = this.chartCanvas.height;

    ctx.fillStyle = '#0D274D';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(181, 235, 253, 0.14)';
    ctx.lineWidth = 1.5;
    for (let gx = 1; gx < 6; gx++) {
      ctx.beginPath(); ctx.moveTo((w / 6) * gx, 0); ctx.lineTo((w / 6) * gx, h); ctx.stroke();
    }
    for (let gy = 1; gy < 4; gy++) {
      ctx.beginPath(); ctx.moveTo(0, (h / 4) * gy); ctx.lineTo(w, (h / 4) * gy); ctx.stroke();
    }

    const toX = (wx: number) => w * 0.5 + (wx / 460) * (w * 0.44);
    const toY = (wz: number) => h * 0.62 - ((wz - 110) / 480) * (h * 0.48);

    for (const wt of c.watchtowers) {
      ctx.fillStyle = '#E53D3D';
      ctx.fillRect(toX(wt.x) - 5, toY(wt.z) - 5, 10, 10);
    }

    if (c.serpentAlive) {
      ctx.beginPath();
      ctx.arc(toX(c.serpentX), toY(c.serpentZ), 13, 0, Math.PI * 2);
      ctx.strokeStyle = '#FF8B2E';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#FF8B2E';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText('LEVIATHAN', toX(c.serpentX) + 16, toY(c.serpentZ) + 5);
    }

    for (const isl of c.islands) {
      const ix = toX(isl.center.x);
      const iy = toY(isl.center.z);
      ctx.beginPath();
      ctx.arc(ix, iy, 16, 0, Math.PI * 2);
      ctx.fillStyle = isl.style === 'basalt' ? '#C95A3A' : isl.warpUnlocked ? '#2ED3C6' : '#47BD61';
      ctx.fill();
      ctx.strokeStyle = isl.warpUnlocked ? '#FFD147' : '#FFF5E1';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = '#FFF5E1';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText(isl.name, ix + 20, iy + 5);
    }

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
    const r = w * 0.43;
    const degToRad = Math.PI / 180;

    ctx.clearRect(0, 0, w, h);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(12, 30, 58, 0.56)';
    ctx.fill();

    const windRad = (t.windRelDeg - 90) * degToRad;
    ctx.strokeStyle = t.isSurging ? '#FFD147' : t.isSweetSpot ? 'rgba(255, 212, 77, 0.92)' : 'rgba(46, 230, 214, 0.42)';
    ctx.lineWidth = 8;
    ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.arc(cx, cy, r - 6, windRad + 50 * degToRad, windRad + 115 * degToRad); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, r - 6, windRad - 115 * degToRad, windRad - 50 * degToRad); ctx.stroke();

    const radarRange = 540;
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
      ctx.arc(cx + nx * r, cy + ny * r, blip.size * 0.82, 0, Math.PI * 2);
      ctx.fillStyle = blip.color;
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = t.isSweetSpot ? '#FFD44D' : 'rgba(255, 248, 231, 0.78)';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    const wRad = t.windRelDeg * degToRad;
    const wFx = Math.sin(wRad), wFy = -Math.cos(wRad);
    const wRx = Math.cos(wRad), wRy = Math.sin(wRad);
    const tipX = cx + wFx * (r * 0.68), tipY = cy + wFy * (r * 0.68);
    const tailX = cx - wFx * (r * 0.34), tailY = cy - wFy * (r * 0.34);
    const baseX = tipX - wFx * 18, baseY = tipY - wFy * 18;
    const arrowCol = t.isSurging ? '#FFD147' : '#FF4757';

    ctx.strokeStyle = arrowCol;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(tailX, tailY); ctx.lineTo(baseX, baseY); ctx.stroke();

    ctx.fillStyle = arrowCol;
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(baseX + wRx * 10, baseY + wRy * 10);
    ctx.lineTo(baseX - wRx * 10, baseY - wRy * 10);
    ctx.closePath();
    ctx.fill();

    const bRad = t.boatRelDeg * degToRad;
    const bFx = Math.sin(bRad), bFy = -Math.cos(bRad);
    const bRx = Math.cos(bRad), bRy = Math.sin(bRad);
    const bTipX = cx + bFx * 15, bTipY = cy + bFy * 15;
    ctx.strokeStyle = '#FFF8E7';
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(bTipX - bFx * 15 - bRx * 9, bTipY - bFy * 15 - bRy * 9);
    ctx.lineTo(bTipX, bTipY);
    ctx.lineTo(bTipX - bFx * 15 + bRx * 9, bTipY - bFy * 15 + bRy * 9);
    ctx.stroke();
  }
}
