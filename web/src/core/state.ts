export type GameMode = 'Sailing' | 'OnFoot' | 'Dungeon' | 'Paused';

type ModeListener = (prev: GameMode, next: GameMode) => void;

export class GameState {
  private current: GameMode = 'Sailing';
  private readonly listeners = new Set<ModeListener>();

  get mode(): GameMode {
    return this.current;
  }

  setMode(next: GameMode): void {
    if (this.current === next) return;
    const prev = this.current;
    this.current = next;
    this.listeners.forEach((fn) => fn(prev, next));
  }

  subscribe(fn: ModeListener): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
}
