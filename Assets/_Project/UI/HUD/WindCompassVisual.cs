using UnityEngine;
using UnityEngine.UIElements;
using WindWake.Core.Config;

namespace WindWake.UI.HUD
{
    /// <summary>
    /// Resolution-independent vector wind compass rendered via UI Toolkit Painter2D (zero PNG assets).
    /// Displays:
    /// - Outer nautical dial ring + cardinal ticks
    /// - Highlighted Crosswind Sweet-Spot arcs (port & starboard 50-115 deg off wind)
    /// - Bold crimson/gold Wind Direction Arrow (camera-relative so "up" matches forward screen view)
    /// - Crisp white Boat Heading chevron
    /// </summary>
    public sealed class WindCompassVisual : VisualElement
    {
        private float _windAngleDeg;
        private float _boatAngleDeg;
        private bool _isSweetSpot;
        private bool _isSurging;

        public WindCompassVisual()
        {
            style.width = 132;
            style.height = 132;
            pickingMode = PickingMode.Ignore;
            generateVisualContent += OnGenerateVisualContent;
        }

        public void SetAngles(float windAngleDeg, float boatAngleDeg, bool isSweetSpot, bool isSurging)
        {
            _windAngleDeg = windAngleDeg;
            _boatAngleDeg = boatAngleDeg;
            _isSweetSpot = isSweetSpot;
            _isSurging = isSurging;
            MarkDirtyRepaint();
        }

        private void OnGenerateVisualContent(MeshGenerationContext ctx)
        {
            Painter2D painter = ctx.painter2D;
            Rect rect = contentRect;
            if (rect.width < 10f || rect.height < 10f) return;

            Vector2 center = rect.center;
            float radius = Mathf.Min(rect.width, rect.height) * 0.46f;

            // 1. Dark ocean dial backing disc
            painter.fillColor = new Color(0.05f, 0.13f, 0.25f, 0.92f);
            painter.BeginPath();
            painter.Arc(center, radius, Angle.Degrees(0f), Angle.Degrees(360f));
            painter.ClosePath();
            painter.Fill();

            // 2. Highlighted Crosswind Sweet-Spot arcs relative to wind travel direction
            // In Painter2D, 0 deg is +X (right) and angles increase clockwise; screen "up" is -90 deg.
            float windPainterDeg = _windAngleDeg - 90f;
            Color arcCol = _isSurging
                ? ArtPalette.SurgeGold
                : (_isSweetSpot ? new Color(1f, 0.85f, 0.28f, 0.9f) : new Color(0.18f, 0.83f, 0.78f, 0.45f));

            DrawSweetSpotArc(painter, center, radius - 5f, windPainterDeg + 50f, windPainterDeg + 115f, arcCol);
            DrawSweetSpotArc(painter, center, radius - 5f, windPainterDeg - 115f, windPainterDeg - 50f, arcCol);

            // 3. Outer compass bezel ring
            painter.strokeColor = _isSweetSpot ? ArtPalette.SurgeGold : new Color(0.71f, 0.92f, 0.99f, 0.65f);
            painter.lineWidth = _isSweetSpot ? 3.2f : 2.2f;
            painter.BeginPath();
            painter.Arc(center, radius, Angle.Degrees(0f), Angle.Degrees(360f));
            painter.Stroke();

            // 4. Eight compass tick marks
            painter.strokeColor = new Color(1f, 0.96f, 0.88f, 0.42f);
            painter.lineWidth = 1.6f;
            for (int i = 0; i < 8; i++)
            {
                float a = i * 45f * Mathf.Deg2Rad;
                Vector2 dir = new Vector2(Mathf.Sin(a), -Mathf.Cos(a));
                float inner = (i % 2 == 0) ? radius - 10f : radius - 6f;
                painter.BeginPath();
                painter.MoveTo(center + dir * inner);
                painter.LineTo(center + dir * (radius - 2f));
                painter.Stroke();
            }

            // 5. Bold Wind Travel Arrow (points in the direction the wind blows)
            DrawArrow(
                painter,
                center,
                _windAngleDeg,
                radius * 0.72f,
                radius * 0.44f,
                11f,
                _isSurging ? ArtPalette.SurgeGold : ArtPalette.SailCrimson);

            // 6. Boat Heading Chevron (crisp cream pointer showing current prow heading)
            DrawBoatChevron(painter, center, _boatAngleDeg, radius * 0.56f, ArtPalette.SailCream);

            // 7. Center brass rivet dot
            painter.fillColor = ArtPalette.SurgeGold;
            painter.BeginPath();
            painter.Arc(center, 4.2f, Angle.Degrees(0f), Angle.Degrees(360f));
            painter.ClosePath();
            painter.Fill();
        }

        private static void DrawSweetSpotArc(Painter2D painter, Vector2 center, float radius, float startDeg, float endDeg, Color col)
        {
            painter.strokeColor = col;
            painter.lineWidth = 6.5f;
            painter.lineCap = LineCap.Butt;
            painter.BeginPath();
            painter.Arc(center, radius, Angle.Degrees(startDeg), Angle.Degrees(endDeg), ArcDirection.Clockwise);
            painter.Stroke();
        }

        private static void DrawArrow(Painter2D painter, Vector2 center, float angleDeg, float tipLen, float tailLen, float headWidth, Color color)
        {
            float rad = angleDeg * Mathf.Deg2Rad;
            Vector2 fwd = new Vector2(Mathf.Sin(rad), -Mathf.Cos(rad));
            Vector2 right = new Vector2(Mathf.Cos(rad), Mathf.Sin(rad));

            Vector2 tip = center + fwd * tipLen;
            Vector2 tail = center - fwd * tailLen;
            Vector2 baseHead = tip - fwd * 14f;

            // Shaft
            painter.strokeColor = color;
            painter.lineWidth = 4.2f;
            painter.BeginPath();
            painter.MoveTo(tail);
            painter.LineTo(baseHead);
            painter.Stroke();

            // Arrowhead triangle
            painter.fillColor = color;
            painter.BeginPath();
            painter.MoveTo(tip);
            painter.LineTo(baseHead + right * (headWidth * 0.65f));
            painter.LineTo(baseHead - right * (headWidth * 0.65f));
            painter.ClosePath();
            painter.Fill();
        }

        private static void DrawBoatChevron(Painter2D painter, Vector2 center, float angleDeg, float len, Color color)
        {
            float rad = angleDeg * Mathf.Deg2Rad;
            Vector2 fwd = new Vector2(Mathf.Sin(rad), -Mathf.Cos(rad));
            Vector2 right = new Vector2(Mathf.Cos(rad), Mathf.Sin(rad));

            Vector2 tip = center + fwd * len;
            Vector2 leftWing = center + fwd * (len - 13f) - right * 7f;
            Vector2 rightWing = center + fwd * (len - 13f) + right * 7f;

            painter.strokeColor = color;
            painter.lineWidth = 2.6f;
            painter.BeginPath();
            painter.MoveTo(leftWing);
            painter.LineTo(tip);
            painter.LineTo(rightWing);
            painter.Stroke();
        }
    }
}
