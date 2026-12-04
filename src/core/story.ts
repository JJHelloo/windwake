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
      text: 'Sail northwest to conquer the 3-chamber Sunken Sanctum Dungeon, or talk to Pip near the Lighthouse and Captain Brine by the market for village quests!',
    },
  ] as DialogueLine[],

  pipQuestStart: [
    {
      speaker: 'PIP THE LOOKOUT',
      role: 'Outset Village Kid',
      text: "Hey! A skeleton mage chased me off the north ridge behind the Lighthouse, and I dropped Grandpa's Spyglass chest up there!",
    },
    {
      speaker: 'PIP THE LOOKOUT',
      role: 'Outset Village Kid',
      text: 'If you climb behind the Lighthouse and open that golden chest, bring me word — I saved 150 Rupees from smashing clay pots just for you!',
    },
  ] as DialogueLine[],

  pipQuestDone: [
    {
      speaker: 'PIP THE LOOKOUT',
      role: 'Outset Village Kid',
      text: "WHOA, you actually got Grandpa's Spyglass back! Here's my 150 Rupee stash — you're a real Wind Waker hero!",
    },
  ] as DialogueLine[],

  brineQuestStart: [
    {
      speaker: 'CAPTAIN BRINE',
      role: 'Harbor Veteran',
      text: 'See that Pirate Watchtower sitting out in the northern sea channel? Their sentry turret has been shelling fishing skiffs all week!',
    },
    {
      speaker: 'CAPTAIN BRINE',
      role: 'Harbor Veteran',
      text: 'Sail out there, board the Watchtower [F], and raid their Pirate Hoard chest. Come back to me and I will pay a 200 Rupee harbor bounty!',
    },
  ] as DialogueLine[],

  brineQuestDone: [
    {
      speaker: 'CAPTAIN BRINE',
      role: 'Harbor Veteran',
      text: 'Ha! You cleaned out the Pirate Watchtower single-handed! Take this 200 Rupee bounty — spend it wisely at Mina’s Pavilion right beside me!',
    },
  ] as DialogueLine[],

  tessaLore: [
    {
      speaker: 'SCHOLAR TESSA',
      role: 'Windfall Archaeologist',
      text: 'I have been translating the carvings on our fountain! They speak of the Sunken Sanctum on the northwest island.',
    },
    {
      speaker: 'SCHOLAR TESSA',
      role: 'Windfall Archaeologist',
      text: 'To lower the Gate of Tides inside Chamber 1, push the heavy Rune Block onto the Floor Pressure Plate AND strike the Wind-Vane Crystal with your sword!',
    },
  ] as DialogueLine[],

  ottoTip: [
    {
      speaker: 'FISHERMAN OTTO',
      role: 'Harbor Angler',
      text: 'Quiet tip, kid — follow the western hillside past the town arch and you will find the old Smuggler’s Grotto! Watch for skeletons, though.',
    },
    {
      speaker: 'FISHERMAN OTTO',
      role: 'Harbor Angler',
      text: 'And when you are out sailing Boreas, hit [R] to send a Sonar Ping — sunken treasure chests glow golden right through the waves!',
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
