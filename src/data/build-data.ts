export const BASE_BUILD_POINTS = 20;
export const RECOMMENDED_MAX_POINTS = 30;

export interface StatDeltas {
  strength?: number;
  agility?: number;
  defense?: number;
  output?: number;
  reserves?: number;
  barrier?: number;
}

export interface PathOption {
  id: string;
  name: string;
  cost: number;
  usesCursedEnergy: boolean;
  allowsTechnique: boolean;
  summary: string;
  highlights: string[];
}

export interface ClanOption {
  id: string;
  name: string;
  tier: 'Big Three' | 'Standard' | 'Origin';
  cost: number;
  stats: StatDeltas;
  discounts: Record<string, number>; // techniqueId -> discountedCost
  passive: string;
  bestWith: string[];
}

export interface TechniqueOption {
  id: string;
  name: string;
  rarity: 'Mythic' | 'Legendary' | 'Rare' | 'Uncommon' | 'Common' | 'None';
  tier: 'S' | 'A' | 'B' | 'C' | 'D' | '—';
  cost: number;
  pvpGrade: 'S+' | 'S' | 'A' | 'B' | 'C' | '—';
  pveGrade: 'S+' | 'S' | 'A' | 'B' | 'C' | '—';
  summary: string;
  discountNote?: string;
}

export interface PerkOption {
  id: string;
  name: string;
  cost: number;
  requiresCE?: boolean;
  verified: boolean;
  effect: string;
  recommendation: string;
}

export interface FlawOption {
  id: string;
  name: string;
  refund: number;
  requiresCE?: boolean;
  incompatibleWith?: string[];
  verified: boolean;
  risk: 'Low' | 'Medium' | 'High';
  effect: string;
  recommendation: string;
}

export interface BuildPreset {
  id: string;
  name: string;
  tag: string;
  description: string;
  pathId: string;
  clanId: string;
  techniqueId: string;
  perkIds: string[];
  flawIds: string[];
}

export const PATHS: PathOption[] = [
  {
    id: 'standard-sorcerer',
    name: 'Standard Cursed Energy (Sorcerer / Curse User)',
    cost: 0,
    usesCursedEnergy: true,
    allowsTechnique: true,
    summary: 'Default jujutsu path with full access to Cursed Techniques, Black Flashes, Veils, and Domain Expansion.',
    highlights: ['0 extra build points', 'Full Cursed Technique access', 'Can align Sorcerer or Curse User'],
  },
  {
    id: 'hr-barely-ce',
    name: 'Heavenly Restriction: Barely Any CE',
    cost: 4,
    usesCursedEnergy: true,
    allowsTechnique: false,
    summary: 'Lighter physical restriction trading technique reliance for superior melee mobility while keeping a faint energy footprint.',
    highlights: ['Costs 4 points', 'Budget physical option', 'Leaves room for Clans & Perks'],
  },
  {
    id: 'hr-overwhelming-ce',
    name: 'Heavenly Restriction: Overwhelming CE',
    cost: 6,
    usesCursedEnergy: true,
    allowsTechnique: true,
    summary: 'Specialized restriction path that lets you keep a Cursed Technique while leaning into amplified restriction scaling.',
    highlights: ['Costs 6 points', 'Retains Cursed Technique slot', 'Requires Flaws for Mythic techniques'],
  },
  {
    id: 'hr-no-ce',
    name: 'Heavenly Restriction: No Cursed Energy',
    cost: 11,
    usesCursedEnergy: false,
    allowsTechnique: false,
    summary: 'Pure Toji-style physical powerhouse: zero Cursed Energy, drastically boosted Cursed Tool damage, and immunity to sure-hit Domains & Veils.',
    highlights: ['Costs 11 points', 'Immune to Domain sure-hits & Veils', 'Massive Cursed Tool & natural heal boost'],
  },
];

export const CLANS: ClanOption[] = [
  {
    id: 'none',
    name: 'No Lineage (None)',
    tier: 'Origin',
    cost: 0,
    stats: {},
    discounts: {},
    passive: '+10% EXP gain across quests, raids, and combat with zero stat penalties.',
    bestWith: ['Shrine', 'Budget Fast-Leveling', 'Copy'],
  },
  {
    id: 'gojo',
    name: 'Gojo',
    tier: 'Big Three',
    cost: 6,
    stats: { output: 12, reserves: 8, strength: -10, defense: -6 },
    discounts: { limitless: 10 },
    passive: 'Heavy Cursed Energy Output & Reserves scaling; discounts Limitless during character creation.',
    bestWith: ['Limitless', 'Rika', 'Cursed Spirit Manipulation'],
  },
  {
    id: 'zenin',
    name: "Zen'in",
    tier: 'Big Three',
    cost: 6,
    stats: { strength: 12, agility: 8, reserves: -10, barrier: -6 },
    discounts: { 'ten-shadows': 12, 'projection-sorcery': 7 },
    passive: 'Premier physical & speed clan; cuts Ten Shadows from 16 → 12 pts and Projection Sorcery from 10 → 7 pts.',
    bestWith: ['Ten Shadows', 'Projection Sorcery', 'Heavenly Restriction'],
  },
  {
    id: 'kamo',
    name: 'Kamo',
    tier: 'Big Three',
    cost: 6,
    stats: { output: 12, defense: 8, agility: -10, reserves: -6 },
    discounts: { 'blood-manipulation': 7 },
    passive: 'Durable Output-focused lineage; reduces the build point cost of Blood Manipulation.',
    bestWith: ['Blood Manipulation', 'Disaster Flames'],
  },
  {
    id: 'fushiguro',
    name: 'Fushiguro',
    tier: 'Standard',
    cost: 2,
    stats: {},
    discounts: {},
    passive: 'Low-cost canon lineage that preserves your 20-point budget for high-tier techniques and perks.',
    bestWith: ['Ten Shadows', 'Heavenly Restriction'],
  },
  {
    id: 'okkotsu',
    name: 'Okkotsu',
    tier: 'Standard',
    cost: 2,
    stats: {},
    discounts: {},
    passive: '2-point lineage suited for high-reserve Copy or Rika progression builds.',
    bestWith: ['Rika', 'Copy'],
  },
  {
    id: 'itadori',
    name: 'Itadori',
    tier: 'Standard',
    cost: 2,
    stats: {},
    discounts: {},
    passive: '2-point melee-friendly lineage ideal for Shrine Vessel or aggressive brawler builds.',
    bestWith: ['Shrine', 'Boogie Woogie', 'Late Punch builds'],
  },
  {
    id: 'kugisaki',
    name: 'Kugisaki',
    tier: 'Standard',
    cost: 2,
    stats: {},
    discounts: {},
    passive: '2-point lineage leaving generous room for Perks and mid-cost Cursed Techniques.',
    bestWith: ['Blood Manipulation', 'Cursed Energy Discharge'],
  },
  {
    id: 'fujiwara',
    name: 'Fujiwara',
    tier: 'Standard',
    cost: 2,
    stats: {},
    discounts: {},
    passive: '2-point Heian-era lineage for balanced sorcerer builds without Big Three stat penalties.',
    bestWith: ['Shrine', 'Cursed Technique Extinguishment'],
  },
  {
    id: 'sugawara',
    name: 'Sugawara',
    tier: 'Standard',
    cost: 2,
    stats: {},
    discounts: {},
    passive: '2-point ancient sorcerer lineage compatible with expensive Mythic/Legendary techniques.',
    bestWith: ['Limitless', 'Rika', 'Copy'],
  },
];

export const TECHNIQUES: TechniqueOption[] = [
  {
    id: 'none',
    name: 'No Cursed Technique (Pure Physical / Tool)',
    rarity: 'None',
    tier: '—',
    cost: 0,
    pvpGrade: '—',
    pveGrade: '—',
    summary: 'Required for No Cursed Energy Heavenly Restriction or pure weapon builds.',
  },
  {
    id: 'shrine',
    name: 'Shrine',
    rarity: 'Mythic',
    tier: 'S',
    cost: 18,
    pvpGrade: 'S+',
    pveGrade: 'S+',
    summary: 'Highest raw burst damage and pressure in Early Access; scales into a dominant Sukuna-style slash and flame kit.',
  },
  {
    id: 'limitless',
    name: 'Limitless',
    rarity: 'Mythic',
    tier: 'S',
    cost: 14,
    pvpGrade: 'S+',
    pveGrade: 'S',
    summary: 'Unmatched spatial control, defensive utility, and punishing long-range finishers for both PvP and PvE.',
    discountNote: 'Discounted with Gojo Clan (estimated 10 pts in-game; verify on character screen).',
  },
  {
    id: 'ten-shadows',
    name: 'Ten Shadows',
    rarity: 'Legendary',
    tier: 'S',
    cost: 16,
    pvpGrade: 'S',
    pveGrade: 'S+',
    summary: 'Top versatility via shikigami summons, zoning, and multi-target raid clearing.',
    discountNote: "Zen'in Clan reduces cost from 16 → 12 pts.",
  },
  {
    id: 'rika',
    name: 'Rika',
    rarity: 'Legendary',
    tier: 'A',
    cost: 15,
    pvpGrade: 'S',
    pveGrade: 'A',
    summary: 'Manifestation companion granting aggressive combo extensions, pressure, and defensive backup.',
  },
  {
    id: 'csm',
    name: 'Cursed Spirit Manipulation',
    rarity: 'Legendary',
    tier: 'A',
    cost: 15,
    pvpGrade: 'A',
    pveGrade: 'S',
    summary: 'Summon and manage cursed spirits for overwhelming crowd control in raids and group fights.',
  },
  {
    id: 'copy',
    name: 'Copy',
    rarity: 'Legendary',
    tier: 'A',
    cost: 16,
    pvpGrade: 'A',
    pveGrade: 'A',
    summary: 'High skill ceiling and matchup unpredictability for veteran PvP players.',
  },
  {
    id: 'extinguishment',
    name: 'Cursed Technique Extinguishment',
    rarity: 'Legendary',
    tier: 'B',
    cost: 13,
    pvpGrade: 'A',
    pveGrade: 'B',
    summary: 'Dedicated anti-meta counter that shuts down opposing technique-heavy builds in PvP.',
  },
  {
    id: 'projection-sorcery',
    name: 'Projection Sorcery',
    rarity: 'Rare',
    tier: 'B',
    cost: 10,
    pvpGrade: 'A',
    pveGrade: 'B',
    summary: 'High-speed frame-based movement and rushdown; rewards tight timing and spacing.',
    discountNote: "Zen'in Clan reduces cost from 10 → 7 pts.",
  },
  {
    id: 'blood-manipulation',
    name: 'Blood Manipulation',
    rarity: 'Rare',
    tier: 'B',
    cost: 10,
    pvpGrade: 'B',
    pveGrade: 'A',
    summary: 'Well-rounded mid-cost toolkit with dependable range, sustain, and combo reliability.',
    discountNote: 'Discounted with Kamo Clan (verify exact Early Access discount in-game).',
  },
  {
    id: 'disaster-flames',
    name: 'Disaster Flames',
    rarity: 'Uncommon',
    tier: 'C',
    cost: 7,
    pvpGrade: 'B',
    pveGrade: 'A',
    summary: 'Strong budget AoE fire option that leaves plenty of build points for Clans and Perks.',
  },
  {
    id: 'boogie-woogie',
    name: 'Boogie Woogie',
    rarity: 'Uncommon',
    tier: 'C',
    cost: 6,
    pvpGrade: 'B',
    pveGrade: 'C',
    summary: 'Low-cost positional swap disrupter—fun in 2v2s and team skirmishes.',
  },
  {
    id: 'ce-discharge',
    name: 'Cursed Energy Discharge',
    rarity: 'Common',
    tier: 'D',
    cost: 5,
    pvpGrade: 'C',
    pveGrade: 'B',
    summary: 'Straightforward ranged blasts at a cheap 5-point cost for perk-heavy builds.',
  },
  {
    id: 'inverse',
    name: 'Inverse',
    rarity: 'Common',
    tier: 'D',
    cost: 3,
    pvpGrade: 'C',
    pveGrade: 'C',
    summary: 'Cheapest Cursed Technique (3 pts); niche defensive gimmick that frees maximum points for stats and perks.',
  },
];

export const PERKS: PerkOption[] = [
  {
    id: 'someones-watching',
    name: "Someone's Watching",
    cost: 1,
    verified: true,
    effect: 'Highlights any hostile player or NPC through walls for 4 seconds the instant they initiate combat with you.',
    recommendation: 'Top 1-point filler perk—prevents ambushes during open-world farming and Veil raids.',
  },
  {
    id: 'eats-anything',
    name: 'Eats Anything',
    cost: 1,
    verified: true,
    effect: 'Reduces hunger drain by 50% and adds minor bonus utility when consuming food items.',
    recommendation: 'Great QoL pick if you have 1 leftover point and spend long sessions grinding raids.',
  },
  {
    id: 'late-punch',
    name: 'Late Punch',
    cost: 5,
    requiresCE: true,
    verified: true,
    effect: 'Cursed energy lingers behind your strikes; every 4th M1 hit lands a second time 0.5s later for +50% damage.',
    recommendation: 'High-impact PvP/PvE melee perk for M1-heavy sorcerers (Itadori/Shrine/Boogie Woogie). Not usable on No-CE Heavenly Restriction.',
  },
];

export const FLAWS: FlawOption[] = [
  {
    id: 'bored-by-weaklings',
    name: 'Bored by Weaklings',
    refund: 1,
    incompatibleWith: ['learns-the-hard-way'],
    verified: true,
    risk: 'Low',
    effect: 'Enemies below your grade grant only 1/3 EXP; all other sources grant 10% less EXP.',
    recommendation: 'Safest +1 point refund for endgame builds—once you farm Cursed Warehouse Raids and high-tier Veils, low-grade mobs barely matter.',
  },
  {
    id: 'learns-the-hard-way',
    name: 'Learns the Hard Way',
    refund: 2,
    incompatibleWith: ['bored-by-weaklings'],
    verified: true,
    risk: 'Medium',
    effect: 'Alters progression pacing (mutually exclusive with Bored by Weaklings in character creation).',
    recommendation: 'Pick only when you need an extra +2 points and plan to group-grind Raids with friends.',
  },
  {
    id: 'sparkless',
    name: 'Sparkless',
    refund: 4,
    requiresCE: true,
    verified: true,
    risk: 'Medium',
    effect: 'You can never trigger a Black Flash.',
    recommendation: 'Huge +4 point refund for ranged/summon builds (Ten Shadows, CSM, Limitless zoning) that rely less on M1 Black Flash RNG.',
  },
  {
    id: 'glass-jaw',
    name: 'Glass Jaw',
    refund: 4,
    verified: true,
    risk: 'High',
    effect: 'Significantly increases headshot/heavy-impact stagger damage received.',
    recommendation: 'Largest general +4 point refund. Worth taking on high-mobility or ranged builds (Limitless, Projection Sorcery, Heavenly Restriction) if you parry well.',
  },
];

export const BUILD_PRESETS: BuildPreset[] = [
  {
    id: 'sukuna-shrine',
    name: 'Shrine Vessel (Fast Grind)',
    tag: 'S+ PvE & PvP',
    description: 'Uses No Lineage (+10% EXP) + Shrine (18 pts) + Itadori-free budget to stay clean at 20 points with Late Punch unlocked via Flaws.',
    pathId: 'standard-sorcerer',
    clanId: 'none',
    techniqueId: 'shrine',
    perkIds: ['someones-watching', 'eats-anything'],
    flawIds: [],
  },
  {
    id: 'zenin-ten-shadows',
    name: "Zen'in Ten Shadows",
    tag: 'S+ Raids & Versatility',
    description: "Leverages Zen'in clan's 4-point discount on Ten Shadows (16 → 12 pts) + Sparkless (+4 pts) for effortless raid clears.",
    pathId: 'standard-sorcerer',
    clanId: 'zenin',
    techniqueId: 'ten-shadows',
    perkIds: ['someones-watching'],
    flawIds: ['sparkless'],
  },
  {
    id: 'gojo-limitless',
    name: 'Gojo Limitless Control',
    tag: 'S+ PvP Meta',
    description: 'Pairs Gojo Clan Output/Reserves (+12/+8) with Limitless discount and Late Punch funded by Sparkless + Bored by Weaklings.',
    pathId: 'standard-sorcerer',
    clanId: 'gojo',
    techniqueId: 'limitless',
    perkIds: ['late-punch'],
    flawIds: ['sparkless', 'bored-by-weaklings'],
  },
  {
    id: 'toji-hr',
    name: 'Toji Heavenly Restriction',
    tag: 'Anti-Domain Assassin',
    description: "No Cursed Energy (11 pts) + Zen'in (+12 Strength, +8 Agility) + Playful Cloud / Soul Split Katana weapon mastery.",
    pathId: 'hr-no-ce',
    clanId: 'zenin',
    techniqueId: 'none',
    perkIds: ['someones-watching', 'eats-anything'],
    flawIds: [],
  },
];

export function getTechniqueEffectiveCost(techId: string, clanId: string): number {
  const tech = TECHNIQUES.find((t) => t.id === techId);
  if (!tech) return 0;
  const clan = CLANS.find((c) => c.id === clanId);
  if (clan && typeof clan.discounts[techId] === 'number') {
    return clan.discounts[techId];
  }
  return tech.cost;
}
