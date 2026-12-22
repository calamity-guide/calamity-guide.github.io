export interface WeaponItem {
  id: string;
  name: string;
  category: 'Cursed Tool' | 'Standard Weapon';
  grade: 'Special Grade' | 'Grade 1' | 'Standard';
  factionAccess: 'Both' | 'Sorcerer Shop' | 'Curse User Black Market' | 'Boss / Raid / Crafting';
  bestFor: string;
  howToGetSummary: string;
  statusNote: string;
  guideSlug?: string;
}

export const WEAPONS: WeaponItem[] = [
  {
    id: 'playful-cloud',
    name: 'Playful Cloud',
    category: 'Cursed Tool',
    grade: 'Special Grade',
    factionAccess: 'Boss / Raid / Crafting',
    bestFor: 'Heavenly Restriction (No CE) & high-Strength melee builds',
    howToGetSummary:
      'Pure physical three-section staff added in December updates. Monitor Black Market restocks, Curse User Hideout crafting benches, and high-grade boss/raid drops.',
    statusNote: 'Dedicated guide available with current Early Access tracking & patch checks.',
    guideSlug: 'how-to-get-playful-cloud',
  },
  {
    id: 'soul-split-katana',
    name: 'Soul Split Katana',
    category: 'Cursed Tool',
    grade: 'Special Grade',
    factionAccess: 'Boss / Raid / Crafting',
    bestFor: 'Maxed Heavenly Restriction & Zen’in physical builds',
    howToGetSummary:
      'Endgame Special Grade katana tied to high-level open-world progression, rare raid/boss drops, and crafting materials.',
    statusNote: 'Signature Toji/Maki weapon; exact drop percentages shift across Early Access hotfixes.',
  },
  {
    id: 'inverted-spear-of-heaven',
    name: 'Inverted Spear of Heaven',
    category: 'Cursed Tool',
    grade: 'Special Grade',
    factionAccess: 'Boss / Raid / Crafting',
    bestFor: 'Anti-technique PvP & Heavenly Restriction',
    howToGetSummary:
      'Defensive-bypass Special Grade cursed tool earned through endgame boss fights, raids, and high-tier material crafting.',
    statusNote: 'Top PvP counter against Limitless and barrier-heavy sorcerers.',
  },
  {
    id: 'kamutoke',
    name: 'Kamutoke',
    category: 'Cursed Tool',
    grade: 'Special Grade',
    factionAccess: 'Boss / Raid / Crafting',
    bestFor: 'Shrine / Heian-era themed hybrid builds',
    howToGetSummary:
      'Lightning-themed Special Grade cursed tool showcased in December Early Access updates; check official Trello/Discord for current boss drop tables.',
    statusNote: 'Early Access — exact crafting/drop table under ongoing tuning.',
  },
  {
    id: 'sukunas-dagger',
    name: "Sukuna's Dagger",
    category: 'Cursed Tool',
    grade: 'Special Grade',
    factionAccess: 'Curse User Black Market',
    bestFor: 'Fast rushdown Curse Users & Shrine builds',
    howToGetSummary:
      'Heian-era dagger teased in December weapon updates; check Underground Hideout Black Market rotations and endgame crafting.',
    statusNote: 'Early Access — exact unlock path subject to patch updates.',
  },
  {
    id: 'katana',
    name: 'Katana',
    category: 'Standard Weapon',
    grade: 'Standard',
    factionAccess: 'Both',
    bestFor: 'All early-to-mid game builds (balanced range & M1 speed)',
    howToGetSummary: 'Bought with Yen at the rotating Town Weapon Shop (Sorcerers) or Black Market (Curse Users).',
    statusNote: 'Verified Early Access staple.',
  },
  {
    id: 'dagger',
    name: 'Dagger',
    category: 'Standard Weapon',
    grade: 'Standard',
    factionAccess: 'Both',
    bestFor: 'Fast-combo Agility builds & PvP pressure',
    howToGetSummary: 'Purchased with Yen from standard town weapon vendors or Black Market stock.',
    statusNote: 'Verified Early Access staple.',
  },
  {
    id: 'tanto',
    name: 'Tanto',
    category: 'Standard Weapon',
    grade: 'Standard',
    factionAccess: 'Both',
    bestFor: 'Quick secondary weapon (remember you can carry up to 2 weapons)',
    howToGetSummary: 'Available in rotating weapon shops for Yen.',
    statusNote: 'Verified Early Access staple.',
  },
  {
    id: 'dual-pistols',
    name: 'Dual Pistols',
    category: 'Standard Weapon',
    grade: 'Standard',
    factionAccess: 'Both',
    bestFor: 'Ranged poke while Technique cooldowns reset',
    howToGetSummary: 'Rotating Town Weapon Shop / Black Market purchase.',
    statusNote: 'Verified Early Access staple.',
  },
  {
    id: 'bow',
    name: 'Bow',
    category: 'Standard Weapon',
    grade: 'Standard',
    factionAccess: 'Both',
    bestFor: 'Long-range PvE kiting in Veil & Raid waves',
    howToGetSummary: 'Available from rotating Weapon Shops with Yen.',
    statusNote: 'Verified Early Access staple.',
  },
];
