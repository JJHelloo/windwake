export interface GameInputState {
  moveX: number;
  moveY: number;
  steer: number;
  throttle: number;
  surgePressed: boolean;
  hopPressed: boolean;
  jumpHeld: boolean;
  jumpPressed: boolean;
  dodgePressed: boolean;
  interactPressed: boolean;
  attackPressed: boolean;
  parryPressed: boolean;
  grapplePressed: boolean;
  lockOnPressed: boolean;
  sonarPressed: boolean;
  mapTogglePressed: boolean;
  advanceDialoguePressed: boolean;
  windShift: number;
  camKeyTurn: number;
  orbitDeltaX: number;
  orbitDeltaY: number;
  orbitActive: boolean;
}

/**
 * Cleanly separated input manager:
 * - Left Click / J: Attack or Cannon ONLY (never hijacks camera orbit!)
 * - Right Click Drag: Smooth camera orbit (Quick right-click without drag = Parry!)
 * - Q / E: Rotate camera on foot / Shift wind at sea
 */
export class InputManager {
  private readonly keysDown = new Set<string>();
  private readonly keysPressed = new Set<string>();
  private rightButtonDown = false;
  private rightDragDist = 0;
  private accumMouseX = 0;
  private accumMouseY = 0;
  private leftClickPressed = false;
  private rightClickParryQueued = false;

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
    this.rightButtonDown = false;
  };

  private onPointerDown = (e: PointerEvent): void => {
    if (e.button === 0) {
      this.leftClickPressed = true;
    } else if (e.button === 2) {
      this.rightButtonDown = true;
      this.rightDragDist = 0;
    }
  };

  private onPointerUp = (e: PointerEvent): void => {
    if (e.button === 2) {
      if (this.rightDragDist < 8) {
        this.rightClickParryQueued = true;
      }
      this.rightButtonDown = false;
    }
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (!this.rightButtonDown) return;
    this.rightDragDist += Math.hypot(e.movementX, e.movementY);
    if (this.rightDragDist >= 5) {
      this.accumMouseX += e.movementX * 0.28;
      this.accumMouseY += e.movementY * 0.18;
    }
  };

  sample(): GameInputState {
    let moveX = 0;
    if (this.keysDown.has('KeyA') || this.keysDown.has('ArrowLeft')) moveX -= 1;
    if (this.keysDown.has('KeyD') || this.keysDown.has('ArrowRight')) moveX += 1;

    let moveY = 0;
    if (this.keysDown.has('KeyW') || this.keysDown.has('ArrowUp')) moveY += 1;
    if (this.keysDown.has('KeyS') || this.keysDown.has('ArrowDown')) moveY -= 1;

    let qe = 0;
    if (this.keysDown.has('KeyQ')) qe -= 1;
    if (this.keysDown.has('KeyE')) qe += 1;

    const shiftPressed = this.keysPressed.has('ShiftLeft') || this.keysPressed.has('ShiftRight');
    const spacePressed = this.keysPressed.has('Space');
    const spaceHeld = this.keysDown.has('Space');
    const interactPressed = this.keysPressed.has('KeyF');
    const enterPressed = this.keysPressed.has('Enter');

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
      interactPressed,
      attackPressed: this.leftClickPressed || this.keysPressed.has('KeyJ'),
      parryPressed: this.rightClickParryQueued || this.keysPressed.has('KeyK'),
      grapplePressed: this.keysPressed.has('KeyG'),
      lockOnPressed: this.keysPressed.has('Tab') || this.keysPressed.has('KeyL'),
      sonarPressed: this.keysPressed.has('KeyR'),
      mapTogglePressed: this.keysPressed.has('KeyM'),
      advanceDialoguePressed: interactPressed || spacePressed || enterPressed || this.leftClickPressed,
      windShift: qe,
      camKeyTurn: qe,
      orbitDeltaX: this.accumMouseX,
      orbitDeltaY: this.accumMouseY,
      orbitActive: this.rightButtonDown && this.rightDragDist >= 5,
    };

    this.keysPressed.clear();
    this.leftClickPressed = false;
    this.rightClickParryQueued = false;
    this.accumMouseX = 0;
    this.accumMouseY = 0;
    return state;
  }
}
