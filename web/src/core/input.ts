export interface SailingInputState {
  steer: number;
  throttle: number;
  surgePressed: boolean;
  hopPressed: boolean;
  windShift: number;
  orbitDeltaX: number;
  orbitDeltaY: number;
  orbitActive: boolean;
}

export class InputManager {
  private readonly keysDown = new Set<string>();
  private readonly keysPressed = new Set<string>();
  private pointerOrbitDown = false;
  private accumMouseX = 0;
  private accumMouseY = 0;
  private prevPadSurge = false;
  private prevPadHop = false;

  constructor(private readonly targetElement: HTMLElement) {
    window.addEventListener('keydown', this.onKeyDown, { passive: false });
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);

    this.targetElement.addEventListener('contextmenu', (e) => e.preventDefault());
    this.targetElement.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointerup', this.onPointerUp);
    window.addEventListener('pointermove', this.onPointerMove);
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      e.preventDefault();
    }
    if (!this.keysDown.has(e.code)) {
      this.keysPressed.add(e.code);
    }
    this.keysDown.add(e.code);
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keysDown.delete(e.code);
  };

  private onBlur = (): void => {
    this.keysDown.clear();
    this.keysPressed.clear();
    this.pointerOrbitDown = false;
  };

  private onPointerDown = (e: PointerEvent): void => {
    if (e.button === 2 || e.button === 0) {
      this.pointerOrbitDown = true;
    }
  };

  private onPointerUp = (): void => {
    this.pointerOrbitDown = false;
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (!this.pointerOrbitDown) return;
    this.accumMouseX += e.movementX * 0.22;
    this.accumMouseY += e.movementY * 0.16;
  };

  sample(dt: number): SailingInputState {
    let steer = 0;
    if (this.keysDown.has('KeyA') || this.keysDown.has('ArrowLeft')) steer -= 1;
    if (this.keysDown.has('KeyD') || this.keysDown.has('ArrowRight')) steer += 1;

    let throttle = 0;
    if (this.keysDown.has('KeyW') || this.keysDown.has('ArrowUp')) throttle += 1;
    if (this.keysDown.has('KeyS') || this.keysDown.has('ArrowDown')) throttle -= 1;

    let windShift = 0;
    if (this.keysDown.has('KeyQ')) windShift -= 1;
    if (this.keysDown.has('KeyE')) windShift += 1;

    let surgePressed =
      this.keysPressed.has('ShiftLeft') || this.keysPressed.has('ShiftRight');
    let hopPressed = this.keysPressed.has('Space');

    let orbitDeltaX = this.accumMouseX;
    let orbitDeltaY = this.accumMouseY;
    let orbitActive = this.pointerOrbitDown;

    // Optional Gamepad polling
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads[0];
    if (pad) {
      if (Math.abs(pad.axes[0]) > 0.15) steer = Math.max(-1, Math.min(1, steer + pad.axes[0]));
      if (Math.abs(pad.axes[1]) > 0.15) throttle = Math.max(-1, Math.min(1, throttle - pad.axes[1]));

      const rx = Math.abs(pad.axes[2]) > 0.15 ? pad.axes[2] : 0;
      const ry = Math.abs(pad.axes[3]) > 0.15 ? pad.axes[3] : 0;
      if (rx !== 0 || ry !== 0) {
        orbitActive = true;
        orbitDeltaX += rx * 140 * dt;
        orbitDeltaY += ry * 90 * dt;
      }

      const padSurge = (pad.buttons[1]?.pressed ?? false) || (pad.buttons[7]?.value ?? 0) > 0.45;
      const padHop = pad.buttons[0]?.pressed ?? false;
      if (padSurge && !this.prevPadSurge) surgePressed = true;
      if (padHop && !this.prevPadHop) hopPressed = true;
      this.prevPadSurge = padSurge;
      this.prevPadHop = padHop;
    }

    this.keysPressed.clear();
    this.accumMouseX = 0;
    this.accumMouseY = 0;

    return {
      steer,
      throttle,
      surgePressed,
      hopPressed,
      windShift,
      orbitDeltaX,
      orbitDeltaY,
      orbitActive,
    };
  }
}
