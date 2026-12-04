using UnityEngine;
using WindWake.Core.Audio;
using WindWake.Core.Config;

namespace WindWake.World.Encounters
{
    /// <summary>
    /// 3-Chamber Sunken Sanctum Mini-Dungeon controller for Unity:
    /// - Chamber 1: Pushable Rune Block onto Pressure Plate + Sword-struck Wind-Vane Switch -> lowers Gate of Tides
    /// - Chamber 2: Trial Arena -> unlocks Golden Small Key Chest
    /// - Chamber 3: Locked Sanctum Door -> Heart Container Vault & Tide Wind Beacon
    /// </summary>
    public sealed class SunkenSanctumDungeon : MonoBehaviour
    {
        public bool BlockOnPlate { get; private set; }
        public bool WindVaneLit { get; private set; }
        public bool Gate1Open { get; private set; }
        public bool SmallKeyClaimed { get; private set; }
        public bool InnerVaultUnlocked { get; private set; }
        public bool HeartRelicClaimed { get; private set; }

        private Transform _pushBlock;
        private Transform _gate1;
        private Transform _door2;
        private Transform _vaneRotor;
        private Vector3 _plateLocalPos = new Vector3(-6f, 0.1f, -9.5f);
        private float _gate1T;
        private float _door2T;

        public void BuildSanctum(Material stoneMat)
        {
            CreateBox("SanctumFloor", new Vector3(0f, -0.35f, 2f), new Vector3(28f, 0.7f, 46f), ArtPalette.RuinStone, stoneMat, true);
            CreateBox("WallWest", new Vector3(-13.5f, 2.6f, 2f), new Vector3(1.8f, 5.2f, 44f), ArtPalette.RuinStone, stoneMat, true);
            CreateBox("WallEast", new Vector3(13.5f, 2.6f, 2f), new Vector3(1.8f, 5.2f, 44f), ArtPalette.RuinStone, stoneMat, true);
            CreateBox("WallNorth", new Vector3(0f, 2.9f, 24.2f), new Vector3(28f, 5.8f, 1.8f), ArtPalette.RuinStone, stoneMat, true);

            CreateBox("Partition1Left", new Vector3(-8.5f, 2.6f, -3f), new Vector3(10f, 5.2f, 1.6f), ArtPalette.RuinStone, stoneMat, true);
            CreateBox("Partition1Right", new Vector3(8.5f, 2.6f, -3f), new Vector3(10f, 5.2f, 1.6f), ArtPalette.RuinStone, stoneMat, true);
            CreateBox("Partition2Left", new Vector3(-8.5f, 2.6f, 12f), new Vector3(10f, 5.2f, 1.6f), ArtPalette.RuinStone, stoneMat, true);
            CreateBox("Partition2Right", new Vector3(8.5f, 2.6f, 12f), new Vector3(10f, 5.2f, 1.6f), ArtPalette.RuinStone, stoneMat, true);

            _pushBlock = CreateBox("RunePushBlock", new Vector3(-6f, 1.1f, -14.8f), new Vector3(2.2f, 2.2f, 2.2f), ArtPalette.OceanMid, stoneMat, true).transform;
            CreateBox("PressurePlate", _plateLocalPos, new Vector3(3.2f, 0.16f, 3.2f), ArtPalette.FoamAqua, stoneMat, false);

            _vaneRotor = CreateBox("WindVaneCrystal", new Vector3(6.5f, 2.4f, -10.5f), new Vector3(2.2f, 0.4f, 0.4f), ArtPalette.SurgeGold, stoneMat, false).transform;
            _gate1 = CreateBox("GateOfTides", new Vector3(0f, 2.4f, -3f), new Vector3(6.6f, 4.8f, 0.9f), ArtPalette.OceanDeep, stoneMat, true).transform;
            _door2 = CreateBox("SanctumVaultDoor", new Vector3(0f, 2.5f, 12f), new Vector3(6.6f, 5.0f, 1.0f), ArtPalette.SurgeGold, stoneMat, true).transform;
        }

        public void PushBlockForward(float distance, ProceduralSeaAudio audio)
        {
            if (BlockOnPlate || _pushBlock == null) return;
            Vector3 p = _pushBlock.localPosition;
            p.z = Mathf.Min(_plateLocalPos.z, p.z + distance);
            _pushBlock.localPosition = p;
            if (Mathf.Abs(p.z - _plateLocalPos.z) < 0.35f)
            {
                BlockOnPlate = true;
                if (audio != null) audio.PlayCrosswindChime();
                TryOpenGate1(audio);
            }
        }

        public void ActivateWindVane(ProceduralSeaAudio audio)
        {
            if (WindVaneLit) return;
            WindVaneLit = true;
            if (audio != null) audio.PlayCrosswindChime();
            TryOpenGate1(audio);
        }

        public void ClaimSmallKey()
        {
            SmallKeyClaimed = true;
        }

        public bool TryUnlockInnerVault(ProceduralSeaAudio audio)
        {
            if (!SmallKeyClaimed || InnerVaultUnlocked) return false;
            InnerVaultUnlocked = true;
            if (audio != null) audio.PlaySurgeActivate();
            return true;
        }

        public bool ClaimHeartRelic()
        {
            if (!InnerVaultUnlocked || HeartRelicClaimed) return false;
            HeartRelicClaimed = true;
            return true;
        }

        private void TryOpenGate1(ProceduralSeaAudio audio)
        {
            if (BlockOnPlate && WindVaneLit && !Gate1Open)
            {
                Gate1Open = true;
                if (audio != null) audio.PlaySurgeActivate();
            }
        }

        private void Update()
        {
            if (_vaneRotor != null)
            {
                _vaneRotor.Rotate(Vector3.up, (WindVaneLit ? 420f : 40f) * Time.deltaTime, Space.Self);
            }
            if (Gate1Open && _gate1 != null && _gate1T < 1f)
            {
                _gate1T = Mathf.Min(1f, _gate1T + Time.deltaTime * 1.1f);
                Vector3 p = _gate1.localPosition;
                p.y = Mathf.Lerp(2.4f, -2.6f, _gate1T);
                _gate1.localPosition = p;
                if (_gate1T >= 0.9f && _gate1.TryGetComponent(out Collider c)) c.enabled = false;
            }
            if (InnerVaultUnlocked && _door2 != null && _door2T < 1f)
            {
                _door2T = Mathf.Min(1f, _door2T + Time.deltaTime * 1.1f);
                Vector3 p = _door2.localPosition;
                p.y = Mathf.Lerp(2.5f, -2.7f, _door2T);
                _door2.localPosition = p;
                if (_door2T >= 0.9f && _door2.TryGetComponent(out Collider c)) c.enabled = false;
            }
        }

        private GameObject CreateBox(string objName, Vector3 localPos, Vector3 scale, Color color, Material mat, bool solid)
        {
            GameObject go = GameObject.CreatePrimitive(PrimitiveType.Cube);
            go.name = objName;
            go.transform.SetParent(transform, false);
            go.transform.localPosition = localPos;
            go.transform.localScale = scale;
            if (!solid && go.TryGetComponent(out Collider col)) Destroy(col);

            MeshFilter mf = go.GetComponent<MeshFilter>();
            Mesh meshCopy = Instantiate(mf.sharedMesh);
            Color[] colors = new Color[meshCopy.vertexCount];
            for (int i = 0; i < colors.Length; i++) colors[i] = color;
            meshCopy.colors = colors;
            mf.sharedMesh = meshCopy;

            if (mat != null) go.GetComponent<MeshRenderer>().sharedMaterial = mat;
            return go;
        }
    }
}
