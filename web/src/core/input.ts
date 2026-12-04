export interface GameInputState {
  // Movement / steering
  moveX: number; // A/D (-1..1)
  moveY: number; // W/S (1 forward, -1 backward)
  steer: number;
  throttle: number;

  // Sailing & Shared actions
  surgePressed: boolean;
  hopPressed: boolean;
  jumpHeld: boolean;
  jumpPressed: boolean;
  dodgePressed: boolean;
  interactPressed: boolean; // F (Disembark/Board, Shrine, Chest, Salvage)
  attackPressed: boolean;   // Left Click or J (Sword combo / Boat Cannon)
  parryPressed: boolean;    // Right Click or K (Directional Parry)
  grapplePressed: boolean;  // G (Grappling Hook)
  lockOnPressed: boolean;   // Tab or L (Lock-On Target)
  sonarPressed: boolean;    // R (Sonar Ping)
  mapTogglePressed: boolean; // M (Sea Chart / Warp Melody)
  windShift: number;        // Q/E

  // Camera orbit
  orbitDeltaX: number;
  orbitDeltaY: number;
  orbitActive: boolean;
}

export class InputManager {
  private readonly keysDown = new Set<string>();
  private readonly keysPressed = new Set<string>();
  private pointerDragButton = -1;
  private pointerMovedDist = 0;
  private accumMouseX = 0;
  private accumMouseY = 0;
  private leftClickPressed = false;
  private rightClickPressed = false;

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
    if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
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
    this.pointerDragButton = -1;
  };

  private onPointerDown = (e: PointerEvent): void => {
    this.pointerDragButton = e.button;
    this.pointerMovedDist = 0;
    if (e.button === 0) {
      this.leftClickPressed = true;
    } else if (e.button === 2) {
      this.rightClickPressed = true;
    }
  };

  private onPointerUp = (): void => {
    this.pointerDragButton = -1;
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (this.pointerDragButton === -1) return;
    this.pointerMovedDist += Math.hypot(e.movementX, e.movementY);
    if (this.pointerDragButton === 2 || this.pointerMovedDist > 6) {
      this.accumMouseX += e.movementX * 0.24;
      this.accumMouseY += e.movementY * 0.16;
    }
  };

  sample(): GameInputState {
    let moveX = 0;
    if (this.keysDown.has('KeyA') || this.keysDown.has('ArrowLeft')) moveX -= 1;
    if (this.keysDown.has('KeyD') || this.keysDown.has('ArrowRight')) moveX += 1;

    let moveY = 0;
    if (this.keysDown.has('KeyW') || this.keysDown.has('ArrowUp')) moveY += 1;
    if (this.keysDown.has('KeyS') || this.keysDown.has('ArrowDown')) moveY -= 1;

    let windShift = 0;
    if (this.keysDown.has('KeyQ')) windShift -= 1;
    if (this.keysDown.has('KeyE')) windShift += 1;

    const shiftPressed = this.keysPressed.has('ShiftLeft') || this.keysPressed.has('ShiftRight');
    const spacePressed = this.keysPressed.has('Space');
    const spaceHeld = this.keysDown.has('Space');

    const state: GameInputState = {
      moveX,
      moveY,
      steer: moveX,
      throttle: moveY,
      surgePressed: shiftPressed,
      dodgePressed: shiftPressed,
      hopPressed: spacePressed,
      jumpPressed: spacePressed,
      jumpHeld: spaceHeld,
      interactPressed: this.keysPressed.has('KeyF'),
      attackPressed: this.leftClickPressed || this.keysPressed.has('KeyJ'),
      parryPressed: this.rightClickPressed || this.keysPressed.has('KeyK'),
      grapplePressed: this.keysPressed.has('KeyG'),
      lockOnPressed: this.keysPressed.has('Tab') || this.keysPressed.has('KeyL'),
      sonarPressed: this.keysPressed.has('KeyR'),
      mapTogglePressed: this.keysPressed.has('KeyM'),
      windShift,
      orbitDeltaX: this.accumMouseX,
      orbitDeltaY: this.accumMouseY,
      orbitActive: this.pointerDragButton !== -1 && (Math.abs(this.accumMouseX) > 0.01 || Math.abs(this.accumMouseY) > 0.01),
    };

    this.keysPressed.clear();
    this.leftClickPressed = false;
    this.rightClickPressed = false;
    this.accumMouseX = 0;
    this.accumMouseY = 0;
    return state;
  }
}
