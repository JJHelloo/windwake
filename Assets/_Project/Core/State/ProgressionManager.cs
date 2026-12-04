using System;
using System.Collections.Generic;
using UnityEngine;

namespace WindWake.Core.State
{
    [Serializable]
    public sealed class GreatSeaSaveData
    {
        public int Gold;
        public int ExtraHearts;
        public bool GaleBladeOwned;
        public bool SwiftSailOwned;
        public bool HeavyCannonOwned;
        public bool SerpentDefeated;
        public bool TempestBossDefeated;
        public List<string> LitBeaconIds = new List<string>();
        public List<string> OpenedChestIds = new List<string>();
        public List<string> SalvagedSiteIds = new List<string>();
    }

    /// <summary>
    /// Persistent RPG progression, Harbor Upgrade Shop economy, and Fast-Travel unlock authority.
    /// </summary>
    public sealed class ProgressionManager : MonoBehaviour
    {
        private const string SaveKey = "WindWake_GreatSea_Save_V1";

        public GreatSeaSaveData Data { get; private set; } = new GreatSeaSaveData();
        public event Action OnProgressionChanged;

        public int MaxHearts => 5 + Data.ExtraHearts;
        public float SwordDamageMultiplier => Data.GaleBladeOwned ? 1.65f : 1.0f;
        public float SailSpeedMultiplier => 1.0f + (Data.SwiftSailOwned ? 0.22f : 0f) + (Data.SerpentDefeated ? 0.25f : 0f);
        public int CannonDamage => Data.HeavyCannonOwned ? 4 : 2;

        private void Awake()
        {
            Load();
        }

        public void AddGold(int amount)
        {
            if (amount <= 0) return;
            Data.Gold += amount;
            SaveAndNotify();
        }

        public bool MarkBeaconLit(string islandId, int bonusGold = 150)
        {
            if (Data.LitBeaconIds.Contains(islandId)) return false;
            Data.LitBeaconIds.Add(islandId);
            Data.Gold += bonusGold;
            SaveAndNotify();
            return true;
        }

        public bool BuyHeartContainer()
        {
            if (Data.ExtraHearts >= 3 || Data.Gold < 150) return false;
            Data.Gold -= 150;
            Data.ExtraHearts++;
            SaveAndNotify();
            return true;
        }

        public bool BuyGaleBlade()
        {
            if (Data.GaleBladeOwned || Data.Gold < 220) return false;
            Data.Gold -= 220;
            Data.GaleBladeOwned = true;
            SaveAndNotify();
            return true;
        }

        public bool BuySwiftSail()
        {
            if (Data.SwiftSailOwned || Data.Gold < 250) return false;
            Data.Gold -= 250;
            Data.SwiftSailOwned = true;
            SaveAndNotify();
            return true;
        }

        public bool BuyHeavyCannon()
        {
            if (Data.HeavyCannonOwned || Data.Gold < 200) return false;
            Data.Gold -= 200;
            Data.HeavyCannonOwned = true;
            SaveAndNotify();
            return true;
        }

        public void MarkSerpentDefeated()
        {
            if (Data.SerpentDefeated) return;
            Data.SerpentDefeated = true;
            Data.Gold += 500;
            SaveAndNotify();
        }

        public void MarkTempestBossDefeated()
        {
            if (Data.TempestBossDefeated) return;
            Data.TempestBossDefeated = true;
            Data.Gold += 1000;
            SaveAndNotify();
        }

        public void Save()
        {
            PlayerPrefs.SetString(SaveKey, JsonUtility.ToJson(Data));
            PlayerPrefs.Save();
        }

        public void Load()
        {
            if (!PlayerPrefs.HasKey(SaveKey))
            {
                Data = new GreatSeaSaveData();
                return;
            }

            string json = PlayerPrefs.GetString(SaveKey, string.Empty);
            if (!string.IsNullOrEmpty(json))
            {
                Data = JsonUtility.FromJson<GreatSeaSaveData>(json) ?? new GreatSeaSaveData();
            }
        }

        public void ResetSave()
        {
            Data = new GreatSeaSaveData();
            PlayerPrefs.DeleteKey(SaveKey);
            OnProgressionChanged?.Invoke();
        }

        private void SaveAndNotify()
        {
            Save();
            OnProgressionChanged?.Invoke();
        }
    }
}
