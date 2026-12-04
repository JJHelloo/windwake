using UnityEngine;
#if ENABLE_INPUT_SYSTEM
using UnityEngine.InputSystem;
#endif

namespace WindWake.Core.Input
{
    /// <summary>
    /// Reads sailing and camera controls using the Unity Input System (with legacy Input fallback).
    /// Controls:
    /// - A/D or Left Stick X: Rudder steering
    /// - W/S or Left Stick Y: Sail trim / forward-reverse assist
    /// - Left Shift or Right Trigger / East button: Crosswind Surge boost
    /// - Space or South button: Wave Hop
    /// - Q/E or D-Pad Left/Right: Shift wind direction (toy sandbox testing)
    /// - Right-click drag (Mouse) or Right Stick: Orbit camera
    /// </summary>
    public sealed class SailingInputReader : MonoBehaviour
    {
        public float Steer { get; private set; }
        public float Throttle { get; private set; }
        public bool SurgePressedThisFrame { get; private set; }
        public bool SurgeHeld { get; private set; }
        public bool HopPressedThisFrame { get; private set; }
        public float WindShiftDelta { get; private set; }
        public Vector2 CameraOrbitDelta { get; private set; }
        public bool IsCameraOrbitActive { get; private set; }

        private void Update()
        {
            float steer = 0f;
            float throttle = 0f;
            bool surgePressed = false;
            bool surgeHeld = false;
            bool hopPressed = false;
            float windShift = 0f;
            Vector2 orbitDelta = Vector2.zero;
            bool orbitActive = false;

#if ENABLE_INPUT_SYSTEM
            Keyboard kb = Keyboard.current;
            if (kb != null)
            {
                if (kb.aKey.isPressed || kb.leftArrowKey.isPressed) steer -= 1f;
                if (kb.dKey.isPressed || kb.rightArrowKey.isPressed) steer += 1f;
                if (kb.wKey.isPressed || kb.upArrowKey.isPressed) throttle += 1f;
                if (kb.sKey.isPressed || kb.downArrowKey.isPressed) throttle -= 1f;

                surgePressed |= kb.leftShiftKey.wasPressedThisFrame || kb.rightShiftKey.wasPressedThisFrame;
                surgeHeld |= kb.leftShiftKey.isPressed || kb.rightShiftKey.isPressed;
                hopPressed |= kb.spaceKey.wasPressedThisFrame;

                if (kb.qKey.isPressed) windShift -= 1f;
                if (kb.eKey.isPressed) windShift += 1f;
            }

            Mouse mouse = Mouse.current;
            if (mouse != null && mouse.rightButton.isPressed)
            {
                orbitActive = true;
                orbitDelta += mouse.delta.ReadValue() * 0.18f;
            }

            Gamepad pad = Gamepad.current;
            if (pad != null)
            {
                Vector2 leftStick = pad.leftStick.ReadValue();
                if (Mathf.Abs(leftStick.x) > 0.12f) steer = Mathf.Clamp(steer + leftStick.x, -1f, 1f);
                if (Mathf.Abs(leftStick.y) > 0.12f) throttle = Mathf.Clamp(throttle + leftStick.y, -1f, 1f);

                surgePressed |= pad.buttonEast.wasPressedThisFrame || pad.rightTrigger.wasPressedThisFrame;
                surgeHeld |= pad.buttonEast.isPressed || pad.rightTrigger.ReadValue() > 0.4f;
                hopPressed |= pad.buttonSouth.wasPressedThisFrame;

                float dpadX = pad.dpad.ReadValue().x;
                if (Mathf.Abs(dpadX) > 0.2f) windShift = Mathf.Clamp(windShift + dpadX, -1f, 1f);

                Vector2 rightStick = pad.rightStick.ReadValue();
                if (rightStick.sqrMagnitude > 0.02f)
                {
                    orbitActive = true;
                    orbitDelta += rightStick * (140f * Time.deltaTime);
                }
            }
#else
            steer = UnityEngine.Input.GetAxisRaw("Horizontal");
            throttle = UnityEngine.Input.GetAxisRaw("Vertical");
            surgePressed = UnityEngine.Input.GetKeyDown(KeyCode.LeftShift) || UnityEngine.Input.GetKeyDown(KeyCode.RightShift);
            surgeHeld = UnityEngine.Input.GetKey(KeyCode.LeftShift) || UnityEngine.Input.GetKey(KeyCode.RightShift);
            hopPressed = UnityEngine.Input.GetKeyDown(KeyCode.Space);

            if (UnityEngine.Input.GetKey(KeyCode.Q)) windShift -= 1f;
            if (UnityEngine.Input.GetKey(KeyCode.E)) windShift += 1f;

            if (UnityEngine.Input.GetMouseButton(1))
            {
                orbitActive = true;
                orbitDelta = new Vector2(
                    UnityEngine.Input.GetAxis("Mouse X") * 3.5f,
                    UnityEngine.Input.GetAxis("Mouse Y") * 3.5f);
            }
#endif

            Steer = Mathf.Clamp(steer, -1f, 1f);
            Throttle = Mathf.Clamp(throttle, -1f, 1f);
            SurgePressedThisFrame = surgePressed;
            SurgeHeld = surgeHeld;
            HopPressedThisFrame = hopPressed;
            WindShiftDelta = Mathf.Clamp(windShift, -1f, 1f);
            CameraOrbitDelta = orbitDelta;
            IsCameraOrbitActive = orbitActive;
        }
    }
}
