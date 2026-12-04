using UnityEngine;
using UnityEngine.UIElements;
using WindWake.Core.Config;
using WindWake.Sailing.Boat;
using WindWake.Sailing.Wind;

namespace WindWake.UI.HUD
{
    /// <summary>
    /// Binds live sailing telemetry (wind direction, point of sail, Crosswind Surge bar, speed in knots,
    /// and Wave Hop readiness) to the UI Toolkit HUD. Works both with SailingHud.uxml/uss and via
    /// zero-setup runtime PanelSettings bootstrap.
    /// </summary>
    [RequireComponent(typeof(UIDocument))]
    public sealed class SailingHudController : MonoBehaviour
    {
        [SerializeField] private BoatController boat;
        [SerializeField] private WindSystem windSystem;
        [SerializeField] private Transform referenceCamera;

        private UIDocument _uiDocument;
        private WindCompassVisual _compassVisual;
        private Label _windStateBadge;
        private VisualElement _surgeFill;
        private Label _surgeStatus;
        private Label _speedValue;
        private Label _hopPip;
        private bool _built;

        public void Initialize(BoatController targetBoat, WindSystem wind, Transform camTransform)
        {
            boat = targetBoat;
            windSystem = wind;
            referenceCamera = camTransform;
            EnsureUiBuilt();
        }

        private void OnEnable()
        {
            EnsureUiBuilt();
        }

        private void EnsureUiBuilt()
        {
            if (_built) return;

            _uiDocument = GetComponent<UIDocument>();
            if (_uiDocument.panelSettings == null)
            {
                PanelSettings ps = ScriptableObject.CreateInstance<PanelSettings>();
                ps.scaleMode = PanelScaleMode.ScaleWithScreenSize;
                ps.referenceResolution = new Vector2Int(1920, 1080);
                ps.screenMatchMode = PanelScreenMatchMode.MatchWidthOrHeight;
                ps.match = 0.5f;
                _uiDocument.panelSettings = ps;
            }

            VisualElement root = _uiDocument.rootVisualElement;
            if (root == null) return;

            // Check if UXML already populated the tree; otherwise construct matching semantic layout cleanly in code
            VisualElement compassHost = root.Q<VisualElement>("compass-host");
            if (compassHost != null)
            {
                _compassVisual = new WindCompassVisual();
                compassHost.Add(_compassVisual);
                _windStateBadge = root.Q<Label>("wind-state-badge");
                _surgeFill = root.Q<VisualElement>("surge-fill");
                _surgeStatus = root.Q<Label>("surge-status");
                _speedValue = root.Q<Label>("speed-value");
                _hopPip = root.Q<Label>("hop-pip");
            }
            else
            {
                BuildFallbackHudTree(root);
            }

            _built = true;
        }

        private void Update()
        {
            if (!_built)
            {
                EnsureUiBuilt();
                if (!_built) return;
            }

            if (boat == null || windSystem == null) return;

            Transform cam = referenceCamera != null ? referenceCamera : (Camera.main != null ? Camera.main.transform : null);
            float camYaw = cam != null ? cam.eulerAngles.y : 0f;

            // Express wind & boat angles relative to active camera forward so "Up" on compass == screen forward
            float windWorldYaw = Mathf.Atan2(windSystem.WindDirection.x, windSystem.WindDirection.z) * Mathf.Rad2Deg;
            float boatWorldYaw = boat.transform.eulerAngles.y;

            float windRelDeg = Mathf.DeltaAngle(camYaw, windWorldYaw);
            float boatRelDeg = Mathf.DeltaAngle(camYaw, boatWorldYaw);

            SailWindEvaluation eval = boat.LastWindEvaluation;
            ApplyTelemetry(
                windRelDeg,
                boatRelDeg,
                eval.PointOfSail,
                eval.IsCrosswindSweetSpot,
                boat.SurgeCharge,
                boat.CanActivateSurge,
                boat.IsSurging,
                boat.HorizontalSpeed,
                boat.CanWaveHop);
        }

        /// <summary>
        /// Public state-driver method so automated tests or demo controllers can push HUD states directly.
        /// </summary>
        public void ApplyTelemetry(
            float windRelDeg,
            float boatRelDeg,
            PointOfSail pointOfSail,
            bool isSweetSpot,
            float surgeCharge,
            bool canActivateSurge,
            bool isSurging,
            float metersPerSecond,
            bool canWaveHop)
        {
            _compassVisual?.SetAngles(windRelDeg, boatRelDeg, isSweetSpot, isSurging);

            if (_windStateBadge != null)
            {
                _windStateBadge.text = pointOfSail switch
                {
                    PointOfSail.CrosswindSweetSpot => "CROSSWIND ★",
                    PointOfSail.Downwind => "DOWNWIND",
                    PointOfSail.CloseHauled => "CLOSE-HAULED",
                    _ => "HEADWIND"
                };

                _windStateBadge.style.backgroundColor = isSweetSpot
                    ? new StyleColor(ArtPalette.SurgeGold)
                    : (pointOfSail == PointOfSail.InIrons
                        ? new StyleColor(new Color(0.898f, 0.239f, 0.239f, 0.78f))
                        : new StyleColor(new Color(0.180f, 0.827f, 0.776f, 0.25f)));
                _windStateBadge.style.color = isSweetSpot
                    ? new StyleColor(ArtPalette.OutlineInk)
                    : new StyleColor(ArtPalette.SailCream);
            }

            if (_surgeFill != null)
            {
                _surgeFill.style.width = Length.Percent(Mathf.Clamp01(surgeCharge) * 100f);
                _surgeFill.style.backgroundColor = (isSurging || canActivateSurge)
                    ? new StyleColor(ArtPalette.SurgeGold)
                    : new StyleColor(ArtPalette.OceanShallow);
            }

            if (_surgeStatus != null)
            {
                if (isSurging) _surgeStatus.text = "SURGING!";
                else if (canActivateSurge) _surgeStatus.text = "SHIFT TO SURGE!";
                else if (isSweetSpot) _surgeStatus.text = "CHARGING...";
                else _surgeStatus.text = "CATCH CROSSWIND";
            }

            if (_speedValue != null)
            {
                float knots = metersPerSecond * 1.94384f;
                _speedValue.text = $"{knots:0.0} KN";
            }

            if (_hopPip != null)
            {
                _hopPip.text = canWaveHop ? "WAVE HOP READY" : "HOP RECOVERING";
                _hopPip.style.color = canWaveHop
                    ? new StyleColor(ArtPalette.OceanShallow)
                    : new StyleColor(new Color(0.92f, 0.96f, 1f, 0.45f));
            }
        }

        private void BuildFallbackHudTree(VisualElement root)
        {
            root.Clear();
            root.pickingMode = PickingMode.Ignore;
            root.style.position = Position.Absolute;
            root.style.left = 0;
            root.style.right = 0;
            root.style.top = 0;
            root.style.bottom = 0;
            root.style.paddingLeft = 28;
            root.style.paddingRight = 28;
            root.style.paddingTop = 24;
            root.style.paddingBottom = 24;
            root.style.justifyContent = Justify.SpaceBetween;

            // Top Row
            VisualElement topRow = new VisualElement { pickingMode = PickingMode.Ignore };
            topRow.style.flexDirection = FlexDirection.Row;
            topRow.style.justifyContent = Justify.SpaceBetween;
            topRow.style.alignItems = Align.FlexStart;
            root.Add(topRow);

            VisualElement titleCard = CreateStyledCard();
            titleCard.Add(CreateLabel("WINDWAKE", 15, ArtPalette.SailCream, FontStyle.Bold));
            titleCard.Add(CreateLabel("MILESTONE 1 · OCEAN & SAILING TOY", 11, new Color(0.85f, 0.94f, 1f, 0.72f), FontStyle.Normal));
            topRow.Add(titleCard);

            VisualElement compassCard = CreateStyledCard();
            compassCard.style.alignItems = Align.Center;
            compassCard.style.minWidth = 176;
            compassCard.Add(CreateLabel("WIND COMPASS", 11, new Color(0.85f, 0.94f, 1f, 0.75f), FontStyle.Bold));

            _compassVisual = new WindCompassVisual();
            _compassVisual.style.marginTop = 6;
            _compassVisual.style.marginBottom = 6;
            compassCard.Add(_compassVisual);

            _windStateBadge = CreateLabel("DOWNWIND", 12, ArtPalette.SailCream, FontStyle.Bold);
            _windStateBadge.style.paddingLeft = 10;
            _windStateBadge.style.paddingRight = 10;
            _windStateBadge.style.paddingTop = 3;
            _windStateBadge.style.paddingBottom = 3;
            _windStateBadge.style.borderTopLeftRadius = 10;
            _windStateBadge.style.borderTopRightRadius = 10;
            _windStateBadge.style.borderBottomLeftRadius = 10;
            _windStateBadge.style.borderBottomRightRadius = 10;
            compassCard.Add(_windStateBadge);
            topRow.Add(compassCard);

            // Bottom Row
            VisualElement bottomRow = new VisualElement { pickingMode = PickingMode.Ignore };
            bottomRow.style.flexDirection = FlexDirection.Row;
            bottomRow.style.justifyContent = Justify.SpaceBetween;
            bottomRow.style.alignItems = Align.FlexEnd;
            root.Add(bottomRow);

            VisualElement controlsCard = CreateStyledCard();
            controlsCard.style.minWidth = 235;
            Color muted = new Color(0.86f, 0.94f, 1f, 0.78f);
            controlsCard.Add(CreateLabel("A / D  Rudder Steer", 12, muted, FontStyle.Normal));
            controlsCard.Add(CreateLabel("W / S  Sail Trim / Brake", 12, muted, FontStyle.Normal));
            controlsCard.Add(CreateLabel("SHIFT  Crosswind Surge", 12, ArtPalette.SurgeGold, FontStyle.Bold));
            controlsCard.Add(CreateLabel("SPACE  Wave Hop", 12, ArtPalette.OceanShallow, FontStyle.Bold));
            controlsCard.Add(CreateLabel("Q / E  Shift Wind · RMB Orbit", 12, muted, FontStyle.Normal));
            bottomRow.Add(controlsCard);

            VisualElement surgeCard = CreateStyledCard();
            surgeCard.style.minWidth = 340;

            VisualElement surgeHeader = new VisualElement { pickingMode = PickingMode.Ignore };
            surgeHeader.style.flexDirection = FlexDirection.Row;
            surgeHeader.style.justifyContent = Justify.SpaceBetween;
            surgeHeader.style.marginBottom = 6;
            surgeHeader.Add(CreateLabel("CROSSWIND SURGE", 13, ArtPalette.SailCream, FontStyle.Bold));
            _surgeStatus = CreateLabel("CATCH CROSSWIND", 12, ArtPalette.SurgeGold, FontStyle.Bold);
            surgeHeader.Add(_surgeStatus);
            surgeCard.Add(surgeHeader);

            VisualElement track = new VisualElement { pickingMode = PickingMode.Ignore };
            track.style.height = 16;
            track.style.backgroundColor = new StyleColor(new Color(0.03f, 0.08f, 0.15f, 0.9f));
            track.style.borderTopLeftRadius = 8;
            track.style.borderTopRightRadius = 8;
            track.style.borderBottomLeftRadius = 8;
            track.style.borderBottomRightRadius = 8;
            track.style.overflow = Overflow.Hidden;
            track.style.marginBottom = 8;

            _surgeFill = new VisualElement { pickingMode = PickingMode.Ignore };
            _surgeFill.style.height = Length.Percent(100);
            _surgeFill.style.width = Length.Percent(0);
            _surgeFill.style.backgroundColor = new StyleColor(ArtPalette.OceanShallow);
            track.Add(_surgeFill);
            surgeCard.Add(track);

            VisualElement telemetry = new VisualElement { pickingMode = PickingMode.Ignore };
            telemetry.style.flexDirection = FlexDirection.Row;
            telemetry.style.justifyContent = Justify.SpaceBetween;
            telemetry.style.alignItems = Align.Center;
            _speedValue = CreateLabel("0.0 KN", 18, ArtPalette.SailCream, FontStyle.Bold);
            _hopPip = CreateLabel("WAVE HOP READY", 12, ArtPalette.OceanShallow, FontStyle.Bold);
            telemetry.Add(_speedValue);
            telemetry.Add(_hopPip);
            surgeCard.Add(telemetry);

            bottomRow.Add(surgeCard);

            // Right balance spacer
            VisualElement spacer = new VisualElement { pickingMode = PickingMode.Ignore };
            spacer.style.width = 235;
            bottomRow.Add(spacer);
        }

        private static VisualElement CreateStyledCard()
        {
            VisualElement card = new VisualElement { pickingMode = PickingMode.Ignore };
            card.style.backgroundColor = new StyleColor(new Color(0.063f, 0.141f, 0.259f, 0.84f));
            card.style.borderTopColor = new StyleColor(new Color(0.71f, 0.92f, 0.99f, 0.42f));
            card.style.borderBottomColor = new StyleColor(new Color(0.71f, 0.92f, 0.99f, 0.42f));
            card.style.borderLeftColor = new StyleColor(new Color(0.71f, 0.92f, 0.99f, 0.42f));
            card.style.borderRightColor = new StyleColor(new Color(0.71f, 0.92f, 0.99f, 0.42f));
            card.style.borderTopWidth = 2;
            card.style.borderBottomWidth = 2;
            card.style.borderLeftWidth = 2;
            card.style.borderRightWidth = 2;
            card.style.borderTopLeftRadius = 14;
            card.style.borderTopRightRadius = 14;
            card.style.borderBottomLeftRadius = 14;
            card.style.borderBottomRightRadius = 14;
            card.style.paddingLeft = 16;
            card.style.paddingRight = 16;
            card.style.paddingTop = 12;
            card.style.paddingBottom = 12;
            return card;
        }

        private static Label CreateLabel(string text, int fontSize, Color color, FontStyle style)
        {
            Label lbl = new Label(text) { pickingMode = PickingMode.Ignore };
            lbl.style.fontSize = fontSize;
            lbl.style.color = new StyleColor(color);
            lbl.style.unityFontStyleAndWeight = style;
            lbl.style.marginBottom = 2;
            return lbl;
        }
    }
}
