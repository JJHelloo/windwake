export interface UpgradeState {
  extraHearts: number; // max +3 (up to 8 hearts)
  galeBlade: boolean;  // +60% sword damage
  swiftSail: boolean;  // +25% sail speed & Surge charge
  heavyCannon: boolean; // 2x cannon damage
}

export interface SaveData {
  gold: number;
  litBeaconIds: string[];
  openedChestIds: string[];
  salvagedIds: string[];
  serpentDefeated: boolean;
  tempestDefeated: boolean;
  upgrades: UpgradeState;
}

const STORAGE_KEY = 'windwake_great_sea_save_v1';

export class ProgressionManager {
  public data: SaveData;

  constructor() {
    this.data = this.createDefault();
  }

  hasExistingSave(): boolean {
    try {
      return localStorage.getItem(STORAGE_KEY) !== null;
    } catch {
      return false;
    }
  }

  load(): boolean {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw) as Partial<SaveData>;
      this.data = {
        ...this.createDefault(),
        ...parsed,
        upgrades: {
          ...this.createDefault().upgrades,
          ...(parsed.upgrades ?? {}),
        },
      };
      return true;
    } catch {
      return false;
    }
  }

  save(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // Ignore storage quota errors
    }
  }

  reset(): void {
    this.data = this.createDefault();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }

  get maxHearts(): number {
    return 5 + this.data.upgrades.extraHearts;
  }

  get swordDamageMultiplier(): number {
    return this.data.upgrades.galeBlade ? 1.65 : 1.0;
  }

  get sailSpeedMultiplier(): number {
    let mul = 1.0;
    if (this.data.upgrades.swiftSail) mul += 0.22;
    if (this.data.serpentDefeated) mul += 0.25;
    return mul;
  }

  get cannonDamage(): number {
    return this.data.upgrades.heavyCannon ? 4 : 2;
  }

  buyHeartContainer(): boolean {
    if (this.data.upgrades.extraHearts >= 3 || this.data.gold < 150) return false;
    this.data.gold -= 150;
    this.data.upgrades.extraHearts++;
    this.save();
    return true;
  }

  buyGaleBlade(): boolean {
    if (this.data.upgrades.galeBlade || this.data.gold < 220) return false;
    this.data.gold -= 220;
    this.data.upgrades.galeBlade = true;
    this.save();
    return true;
  }

  buySwiftSail(): boolean {
    if (this.data.upgrades.swiftSail || this.data.gold < 250) return false;
    this.data.gold -= 250;
    this.data.upgrades.swiftSail = true;
    this.save();
    return true;
  }

  buyHeavyCannon(): boolean {
    if (this.data.upgrades.heavyCannon || this.data.gold < 200) return false;
    this.data.gold -= 200;
    this.data.upgrades.heavyCannon = true;
    this.save();
    return true;
  }

  private createDefault(): SaveData {
    return {
      gold: 0,
      litBeaconIds: [],
      openedChestIds: [],
      salvagedIds: [],
      serpentDefeated: false,
      tempestDefeated: false,
      upgrades: {
        extraHearts: 0,
        galeBlade: false,
        swiftSail: false,
        heavyCannon: false,
      },
    };
  }
}
