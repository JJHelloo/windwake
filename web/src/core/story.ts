export interface DialogueLine {
  speaker: string;
  role: string;
  text: string;
}

export const STORY_SCRIPTS = {
  opening: [
    {
      speaker: 'BOREAS · SPIRIT OF THE GALES',
      role: 'Your Talking Boat',
      text: 'Rise and shine, young mariner! Last night the Tempest Construct shattered the Three Wind Beacons and woke the Sea-Serpent in the northern strait.',
    },
    {
      speaker: 'BOREAS · SPIRIT OF THE GALES',
      role: 'Your Talking Boat',
      text: 'Speak with Elder Maren here on Outset Pier, climb the ridge to ignite our first Wind Beacon, then hop aboard me [F] and we shall reclaim the sea!',
    },
  ] as DialogueLine[],

  elderMarenFirst: [
    {
      speaker: 'ELDER MAREN',
      role: 'Outset Village Elder',
      text: 'Thank the winds you are awake! Three ancient Wind Beacons guard our archipelago: Outset Ridge, Sunken Temple Arch to the northwest, and Dragonroost Spire to the northeast.',
    },
    {
      speaker: 'ELDER MAREN',
      role: 'Outset Village Elder',
      text: 'Take this 50 Gold pouch for the Harbor Outfitter stall nearby. Ignite each summit Beacon to unlock Fast-Travel melodies [M], slay the Leviathan, and shatter the Tempest Construct!',
    },
  ] as DialogueLine[],

  elderMarenRepeat: [
    {
      speaker: 'ELDER MAREN',
      role: 'Outset Village Elder',
      text: 'Remember: press [G] near golden rings to Grapple up steep cliffs, hold [Space] mid-air to Paraglide on turquoise updrafts, and Parry [Right-Click / K] enemy strikes to trigger slow-mo Counter-Slashes!',
    },
  ] as DialogueLine[],

  firstBoardBoreas: [
    {
      speaker: 'BOREAS · SPIRIT OF THE GALES',
      role: 'Your Talking Boat',
      text: 'At the helm at last! Hold [W] to fill my sail, [S] to brake cleanly for docking, and [A/D] to carve the waves. Ride crosswinds to charge a Golden Surge [Shift], hop waves with [Space], and fire our cannon with [Left-Click]!',
    },
  ] as DialogueLine[],

  firstBeaconLit: [
    {
      speaker: 'BOREAS · SPIRIT OF THE GALES',
      role: 'Your Talking Boat',
      text: 'Magnificent! That skyward Wind Beam has restored our Warp Melody for this harbor. Press [M] anytime to open the Sea Chart and warp straight back!',
    },
  ] as DialogueLine[],

  victoryEpilogue: [
    {
      speaker: 'BOREAS · SPIRIT OF THE GALES',
      role: 'Your Talking Boat',
      text: 'All Three Wind Beacons burn bright, the Leviathan sleeps, and the Tempest Construct is shattered! The skies over the Great Sea belong to the wind once more!',
    },
    {
      speaker: 'ELDER MAREN',
      role: 'Outset Village Elder',
      text: 'You have become a true Hero of the Winds! Feel free to keep sailing, hunting sunken treasure, and exploring the archipelago.',
    },
  ] as DialogueLine[],
} as const;
