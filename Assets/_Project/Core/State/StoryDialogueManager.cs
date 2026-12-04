using System;
using System.Collections.Generic;
using UnityEngine;

namespace WindWake.Core.State
{
    [Serializable]
    public readonly struct StoryDialogueLine
    {
        public readonly string Speaker;
        public readonly string Role;
        public readonly string Text;

        public StoryDialogueLine(string speaker, string role, string text)
        {
            Speaker = speaker;
            Role = role;
            Text = text;
        }
    }

    /// <summary>
    /// Wind-Waker-inspired narrative & companion dialogue queue (Boreas the Talking Boat & Elder Maren).
    /// </summary>
    public sealed class StoryDialogueManager : MonoBehaviour
    {
        private readonly Queue<StoryDialogueLine> _queue = new Queue<StoryDialogueLine>();

        public bool IsDialogueOpen => _queue.Count > 0;
        public StoryDialogueLine CurrentLine => _queue.Count > 0 ? _queue.Peek() : default;

        public event Action<StoryDialogueLine> OnLineShown;
        public event Action OnDialogueClosed;

        public void PlayOpeningBeat()
        {
            EnqueueLines(
                new StoryDialogueLine("BOREAS · SPIRIT OF THE GALES", "Your Talking Boat",
                    "Rise and shine, young mariner! Last night the Tempest Construct shattered the Three Wind Beacons and woke the Sea-Serpent in the northern strait."),
                new StoryDialogueLine("BOREAS · SPIRIT OF THE GALES", "Your Talking Boat",
                    "Speak with Elder Maren here on Outset Pier, climb the ridge to ignite our first Wind Beacon, then hop aboard me [F] and we shall reclaim the sea!"));
        }

        public void PlayElderMarenIntro()
        {
            EnqueueLines(
                new StoryDialogueLine("ELDER MAREN", "Outset Village Elder",
                    "Three ancient Wind Beacons guard our archipelago: Outset Ridge, Sunken Temple Arch to the northwest, and Dragonroost Spire to the northeast."),
                new StoryDialogueLine("ELDER MAREN", "Outset Village Elder",
                    "Take 50 Gold for the Harbor Outfitter nearby. Ignite each Beacon to unlock Fast-Travel melodies [M], slay the Leviathan, and shatter the Tempest Construct!"));
        }

        public void EnqueueLines(params StoryDialogueLine[] lines)
        {
            _queue.Clear();
            for (int i = 0; i < lines.Length; i++) _queue.Enqueue(lines[i]);
            if (_queue.Count > 0) OnLineShown?.Invoke(_queue.Peek());
        }

        public void Advance()
        {
            if (_queue.Count == 0) return;
            _queue.Dequeue();
            if (_queue.Count > 0) OnLineShown?.Invoke(_queue.Peek());
            else OnDialogueClosed?.Invoke();
        }
    }
}
