export const SITE = {
  name: 'CALAMITY Wiki',
  titleSuffix: 'CALAMITY Roblox Wiki',
  domain: 'calamity-guide.github.io',
  url: 'https://calamity-guide.github.io',
  tagline: 'Interactive 20-Point Build Calculator, Cursed Techniques, Weapons & Verified Guides for CALAMITY on Roblox.',
  description:
    'Unofficial CALAMITY Roblox wiki by players: interactive 20-point Build Calculator, Playful Cloud & Cursed Tools guide, Clans, Cursed Techniques tier list, Grade progression, and live Codes tracker for Sushi Deluxe Studios’ JJK RPG.',
  contactEmail: 'contact@calamity.click',
  gameName: 'CALAMITY',
  developer: 'Sushi Deluxe Studios',
  earlyAccessDate: '2026-12-16',
  lastUpdatedIso: '2026-12-23',
  lastUpdatedHuman: 'December 23, 2026',
  officialLinks: {
    robloxSearch: 'https://www.roblox.com/discover/?Keyword=CALAMITY',
    discordInvite: 'https://discord.gg/calamitygame',
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Overview', href: '/' },
  { label: 'Build Calculator', href: '/tools/build-calculator/' },
  { label: 'Guides', href: '/guides/' },
  { label: 'Tier List', href: '/guides/tier-list/' },
  { label: 'Weapons', href: '/guides/weapons-and-cursed-tools/' },
  { label: 'Codes', href: '/codes/' },
];

export const SITE_IMAGES = {
  hero: {
    src: '/images/guides/beginner-guide.jpg',
    alt: 'Midnight Japanese cursed shrine and lone jujutsu sorcerer under an obsidian sky',
  },
  buildCalculator: {
    src: '/images/guides/build-calculator.jpg',
    alt: 'Dark obsidian ritual planning table with crimson cursed sigil threads',
  },
  codes: {
    src: '/images/guides/codes.jpg',
    alt: 'Dark parchment jujutsu scrolls bound with crimson silk cord and wax seal',
  },
  playfulCloud: {
    src: '/images/guides/how-to-get-playful-cloud.jpg',
    alt: 'Three-section crimson cursed staff linked by dark iron rings on wet obsidian stone',
  },
  weapons: {
    src: '/images/guides/weapons-and-cursed-tools.jpg',
    alt: 'Dimly lit dojo armory rack displaying cursed spears, katanas, and ritual daggers',
  },
  cursedTechniques: {
    src: '/images/guides/cursed-techniques.jpg',
    alt: 'Ancient dark Torii shrine enveloped in night mist with razor-thin crimson slashes',
  },
  tierList: {
    src: '/images/guides/tier-list.jpg',
    alt: 'Three tiered basalt monolith pedestals crowned with crimson cursed energy filaments',
  },
  bestBuilds: {
    src: '/images/guides/best-builds.jpg',
    alt: 'Three cloaked jujutsu sorcerers standing atop rain-slicked midnight Tokyo rooftops',
  },
  characterCreation: {
    src: '/images/guides/character-creation-perks-flaws.jpg',
    alt: 'Forged iron balance scale weighing obsidian shards and crimson-bound talisman seals',
  },
  clans: {
    src: '/images/guides/clans.jpg',
    alt: 'Shadowy courtyard of an ancient Japanese clan estate lit by a single crimson lantern',
  },
  heavenlyRestriction: {
    src: '/images/guides/heavenly-restriction.jpg',
    alt: 'Dark-clad martial warrior mid-dash shattering stone pillars with a crimson blade arc',
  },
  bindingVows: {
    src: '/images/guides/binding-vows.jpg',
    alt: 'Weathered forest shrine wrapped in heavy hemp rope and glowing crimson talismans',
  },
  controlsCombat: {
    src: '/images/guides/controls-and-combat.jpg',
    alt: 'Dark katana parrying a strike with sharp crimson sparks in a rain-drenched alley',
  },
  gradeProgression: {
    src: '/images/guides/grade-progression-and-vouches.jpg',
    alt: 'Traditional midnight sparring dojo hall lined with wooden rank plaques and a crimson seal',
  },
  howToLevelUp: {
    src: '/images/guides/how-to-level-up.jpg',
    alt: 'Abandoned dark cursed warehouse district with a distant crimson barrier veil',
  },
  mapBosses: {
    src: '/images/guides/map-and-bosses.jpg',
    alt: 'Towering cursed spirit emerging from a snowy mountain pass beside a ruined bridge',
  },
  curseUser: {
    src: '/images/guides/curse-user-guide.jpg',
    alt: 'Underground concrete hideout filled with contraband cursed relics under a dim red bulb',
  },
  trelloDiscord: {
    src: '/images/guides/trello-and-discord.jpg',
    alt: 'Tactical wooden briefing board pinned with dark parchment maps and crimson silk threads',
  },
  tenShadowsMahoraga: {
    src: '/images/guides/ten-shadows-and-mahoraga.webp',
    alt: 'Ten Shadows Mahoraga summoning ritual circle glowing crimson in CALAMITY on Roblox',
  },
  shrineSukuna: {
    src: '/images/guides/shrine-and-sukuna-vessel.webp',
    alt: 'Shrine Cursed Technique slash storm and crimson Domain Expansion in CALAMITY',
  },
  domainBlackFlash: {
    src: '/images/guides/domain-expansion-and-black-flash.webp',
    alt: 'Full outdoor Domain Expansion and cleave barrage in CALAMITY on Roblox',
  },
  accessoriesArmor: {
    src: '/images/guides/accessories-and-armor.webp',
    alt: 'CALAMITY in-game inventory showing Accessory, Shirt, Pants, and item equipment slots',
  },
  specialTraits: {
    src: '/images/guides/special-traits.webp',
    alt: 'CALAMITY character creation Special Traits roll menu displaying Mythic, Legendary, and Rare odds',
  },
  craftingMaterials: {
    src: '/images/guides/crafting-and-materials.webp',
    alt: 'Shimonuma Frozen North snow biome leading toward The Old Mine and Black Market in CALAMITY',
  },
  skillTreeStats: {
    src: '/images/guides/skill-tree-and-stats.webp',
    alt: 'CALAMITY Skill Tree UI displaying Strength, Defense, Curse, Technique, and New Shadow Style branches',
  },
  factionsKagemura: {
    src: '/images/guides/factions-contractor-and-sorcerer-killer.webp',
    alt: 'Contractor and Black Market camp area in CALAMITY on Roblox',
  },
  limitlessGuide: {
    src: '/images/guides/limitless-guide.webp',
    alt: 'Limitless Cursed Technique selection screen in CALAMITY character creation',
  },
  guildsBase: {
    src: '/images/guides/guilds-and-guild-base.webp',
    alt: 'Jujutsu High shrine courtyard and guild gathering area in CALAMITY on Roblox',
  },
  sskIsoh: {
    src: '/images/guides/how-to-get-ssk-and-isoh.webp',
    alt: 'Heavenly Restriction fighter wielding a Special Grade Cursed Tool beneath a red Torii gate in CALAMITY',
  },
  makiAwakening: {
    src: '/images/guides/maki-awakening-quest.webp',
    alt: 'Awakened Heavenly Restriction Skill Tree displaying Monster Strength in CALAMITY on Roblox',
  },
  rankedPvp: {
    src: '/images/guides/ranked-pvp-guide.webp',
    alt: 'High-speed Ranked 1v1 PvP clash in CALAMITY on Roblox',
  },
  permaDeath: {
    src: '/images/guides/perma-death-and-lives.webp',
    alt: 'Perma Death Yuji Itadori build landing a burst strike in CALAMITY on Roblox',
  },
  reverseCursedTechnique: {
    src: '/images/guides/reverse-cursed-technique.webp',
    alt: 'Reverse Cursed Technique healing aura active on a sorcerer in CALAMITY on Roblox',
  },
} as const;

export const GUIDE_CATEGORIES = {
  'getting-started': {
    label: 'Getting Started',
    description: 'Early Access fundamentals, release status, controls, and beginner survival.',
    cover: SITE_IMAGES.hero.src,
    coverAlt: SITE_IMAGES.hero.alt,
  },
  builds: {
    label: 'Builds & Creation',
    description: '20-point character creation, Clans, Cursed Techniques, Perks, Flaws, and meta builds.',
    cover: SITE_IMAGES.bestBuilds.src,
    coverAlt: SITE_IMAGES.bestBuilds.alt,
  },
  weapons: {
    label: 'Weapons & Cursed Tools',
    description: 'Playful Cloud, Soul Split Katana, Inverted Spear of Heaven, Black Market, and crafting.',
    cover: SITE_IMAGES.weapons.src,
    coverAlt: SITE_IMAGES.weapons.alt,
  },
  combat: {
    label: 'Combat & Vows',
    description: 'Parrying, Perfect Dash, Heavenly Restriction, Binding Vows, and Domain Expansion.',
    cover: SITE_IMAGES.controlsCombat.src,
    coverAlt: SITE_IMAGES.controlsCombat.alt,
  },
  progression: {
    label: 'Progression & World',
    description: 'Grade rank-ups, NPC Vouchers, Cursed Warehouse Raids, Veils, Bosses, and Map landmarks.',
    cover: SITE_IMAGES.howToLevelUp.src,
    coverAlt: SITE_IMAGES.howToLevelUp.alt,
  },
  resources: {
    label: 'Community & Links',
    description: 'Official Discord, Trello safety checks, and Early Access patch verification.',
    cover: SITE_IMAGES.trelloDiscord.src,
    coverAlt: SITE_IMAGES.trelloDiscord.alt,
  },
} as const;

export type GuideCategoryKey = keyof typeof GUIDE_CATEGORIES;

const SLUG_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  'how-to-get-playful-cloud': SITE_IMAGES.playfulCloud,
  'weapons-and-cursed-tools': SITE_IMAGES.weapons,
  'tier-list': SITE_IMAGES.tierList,
  'cursed-techniques': SITE_IMAGES.cursedTechniques,
  'best-builds': SITE_IMAGES.bestBuilds,
  'character-creation-perks-flaws': SITE_IMAGES.characterCreation,
  clans: SITE_IMAGES.clans,
  'heavenly-restriction': SITE_IMAGES.heavenlyRestriction,
  'binding-vows': SITE_IMAGES.bindingVows,
  'controls-and-combat': SITE_IMAGES.controlsCombat,
  'grade-progression-and-vouches': SITE_IMAGES.gradeProgression,
  'how-to-level-up': SITE_IMAGES.howToLevelUp,
  'map-and-bosses': SITE_IMAGES.mapBosses,
  'curse-user-guide': SITE_IMAGES.curseUser,
  'trello-and-discord': SITE_IMAGES.trelloDiscord,
  'beginner-guide': SITE_IMAGES.hero,
  'ten-shadows-and-mahoraga': SITE_IMAGES.tenShadowsMahoraga,
  'shrine-and-sukuna-vessel': SITE_IMAGES.shrineSukuna,
  'domain-expansion-and-black-flash': SITE_IMAGES.domainBlackFlash,
  'accessories-and-armor': SITE_IMAGES.accessoriesArmor,
  'special-traits': SITE_IMAGES.specialTraits,
  'crafting-and-materials': SITE_IMAGES.craftingMaterials,
  'skill-tree-and-stats': SITE_IMAGES.skillTreeStats,
  'factions-contractor-and-sorcerer-killer': SITE_IMAGES.factionsKagemura,
  'limitless-guide': SITE_IMAGES.limitlessGuide,
  'guilds-and-guild-base': SITE_IMAGES.guildsBase,
  'how-to-get-ssk-and-isoh': SITE_IMAGES.sskIsoh,
  'maki-awakening-quest': SITE_IMAGES.makiAwakening,
  'ranked-pvp-guide': SITE_IMAGES.rankedPvp,
  'perma-death-and-lives': SITE_IMAGES.permaDeath,
  'reverse-cursed-technique': SITE_IMAGES.reverseCursedTechnique,
  'how-to-get-pit-bones': SITE_IMAGES.sskIsoh,
  'how-to-get-iron-ore': SITE_IMAGES.craftingMaterials,
  'how-to-get-mammoth-plate': SITE_IMAGES.mapBosses,
  'how-to-get-inventory-curse': SITE_IMAGES.weapons,
  'how-to-get-sealbreaker-gauntlets': SITE_IMAGES.accessoriesArmor,
};

export function getGuideCover(slug: string, category: GuideCategoryKey): { src: string; alt: string } {
  if (SLUG_IMAGE_MAP[slug]) return SLUG_IMAGE_MAP[slug];
  const cat = GUIDE_CATEGORIES[category];
  return { src: cat.cover, alt: cat.coverAlt };
}

export const TRUST_LINKS = [
  { label: 'About', href: '/about/' },
  { label: 'Contact & Corrections', href: '/contact/' },
  { label: 'Disclaimer', href: '/disclaimer/' },
  { label: 'Privacy Policy', href: '/privacy/' },
  { label: 'Terms of Use', href: '/terms/' },
];
