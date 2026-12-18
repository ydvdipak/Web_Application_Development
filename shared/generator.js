/**
 * Story Starter Generator Engine
 * Zero-dependency ES module shared across the Node server, browser UI, and test suite.
 */

export const GENRES = [
  {
    id: 'noir',
    name: 'Noir Mystery',
    tagline: 'Wet asphalt, half-truths, and crooked alibis',
    accent: '#b45309',
    badge: 'Shadows & Sleuths',
    settings: [
      () => 'under the flickering sodium buzz of Pier 14',
      () => 'inside a booth at the back of the Owl & Anchor diner',
      () => 'three flights up in a walk-up that smelled of cold coffee and rain',
      () => 'behind the fogged glass of a pawnshop on Seventh Street',
      () => 'on the tiled floor of a station locker room after midnight'
    ],
    protagonists: ['I', 'Marlowe', 'Detective Vance', 'Clara'],
    conflicts: [
      () => 'someone had paid good money to make sure nobody asked about the second one',
      () => 'both items belonged to a man who had officially drowned four winters ago',
      () => 'the fingerprints wiped off the surface were far fresher than the ink on the warrant',
      (p) => `the note tucked inside had ${p.poss} own handwriting, dated tomorrow morning`
    ]
  },
  {
    id: 'scifi',
    name: 'Sci-Fi',
    tagline: 'Quiet drift, alien telemetry, and fragile hulls',
    accent: '#0284c7',
    badge: 'Deep Orbit',
    settings: [
      () => 'along the silent observation spine of Relay Station Kestrel',
      () => 'inside the frost-rimmed airlock of an unscheduled shuttle',
      () => 'three days past the Kuiper beacon where starlight bent thin',
      () => 'at the edge of a glassed crater on Callisto’s nightside',
      () => 'in the amber emergency glow of Deck Nine’s hydroponics bay'
    ],
    protagonists: ['I', 'Navigator Reyes', 'Dr. Lin', 'Soren'],
    conflicts: [
      () => 'the ship’s black box insisted neither object had been aboard at launch',
      () => 'both were vibrating at the exact frequency of the distress ping from Earth',
      () => 'the radiation counter only clicked when the two were set side by side',
      () => 'an automated voice kept translating the scratches on the casing into coordinates'
    ]
  },
  {
    id: 'fantasy',
    name: 'Dark Fantasy',
    tagline: 'Ashen oaths, lantern-lit ruins, and hungry magic',
    accent: '#7c3aed',
    badge: 'Oaths & Ruin',
    settings: [
      () => 'beneath the salt-eaten arches of the sunken bell tower',
      () => 'at the crossroads where the King’s road turned to briar and fog',
      () => 'beside a hearth whose embers burned pale blue instead of gold',
      () => 'in the scriptorium of an abbey abandoned before the last frost',
      () => 'on the stone ferry dock where no boatman had moored in a century'
    ],
    protagonists: ['I', 'Kaelen', 'Sister Mara', 'Rowan'],
    conflicts: [
      () => 'the old ward-stones hissed the moment the two touched the same table',
      () => 'the debt-collector from the pale court was already counting down the bells',
      () => 'whichever thief left them there had traded away a name to carry them inside',
      () => 'a hairline shadow crept outward from them, swallowing the candlelight'
    ]
  },
  {
    id: 'cozy',
    name: 'Cozy Mystery',
    tagline: 'Teacups, village gossip, and clever sleuthing',
    accent: '#059669',
    badge: 'Village Intrigue',
    settings: [
      () => 'among the potted rosemary on the windowsill of Bramblewick Bookshop',
      () => 'on the lace tablecloth of the parish hall before the bake-off began',
      () => 'tucked behind the marmalade jars in Aunt Bea’s sunlit pantry',
      () => 'beside the brass bell at the front desk of the Heron Inn',
      () => 'under the awning of the Saturday flower stall as the church clock struck nine'
    ],
    protagonists: ['I', 'Pippa', 'Mrs. Finch', 'Oliver'],
    conflicts: [
      () => 'neither belonged to the late vicar, yet both bore his unmistakable monogram',
      () => 'the town council treasurer turned pale the instant she spotted them',
      () => 'the village postmistress swore nobody in three counties owned a matching pair',
      () => 'a folded raffle ticket pinned underneath named the next person due to vanish'
    ]
  },
  {
    id: 'horror',
    name: 'Gothic Horror',
    tagline: 'Inherited silence, cold stone, and things behind the wallpaper',
    accent: '#9f1239',
    badge: 'Creeping Dread',
    settings: [
      () => 'at the bottom of the cedar trunk in the east attic of Blackmere House',
      () => 'along the damp flagged hallway where every portrait had been turned wallward',
      () => 'beside the stopped grandfather clock on the third landing',
      () => 'in the overgrown glasshouse behind the iron-gated orchard',
      () => 'above the cellar stairs where the draft smelled faintly of wet wool and cellar moss'
    ],
    protagonists: ['I', 'Eleanor', 'Julian', 'Agnes'],
    conflicts: [
      () => 'every mirror in the parlor misted over as if someone were breathing just behind the glass',
      () => 'counting them a second time produced a shadow where only two items should have rested',
      () => 'the floorboards beneath them stayed dry even while rain hammered the open shutters',
      () => 'a polite knock answered from inside the locked wardrobe three seconds later'
    ]
  },
  {
    id: 'magical',
    name: 'Magical Realism',
    tagline: 'Ordinary mornings gently bent toward the impossible',
    accent: '#db2777',
    badge: 'Everyday Wonder',
    settings: [
      () => 'on the kitchen counter beside a bowl of overripe figs',
      () => 'at the corner laundromat while the Tuesday rain smelled faintly of cinnamon',
      () => 'on the bench of the 6:15 commuter platform as sparrows argued overhead',
      () => 'in the back pocket of a linen coat borrowed from an uncle who spoke in proverbs',
      () => 'under the fig tree in a courtyard where clocks always ran seven minutes slow'
    ],
    protagonists: ['I', 'Mateo', 'Lucía', 'Nadia'],
    conflicts: [
      () => 'every time someone lied within earshot, both objects grew perceptibly warmer',
      (p) => `${p.poss} grandmother had warned ${p.obj} never to leave them in the same room before noon`,
      () => 'the neighbors stopped mid-sentence as if they had been waiting thirty years for those exact two things to meet',
      () => 'a thin thread of summer light hovered between them, humming like a cello string'
    ]
  },
  {
    id: 'historical',
    name: 'Historical Adventure',
    tagline: 'Salt wind, inked charts, and vanished routes',
    accent: '#b45309',
    badge: 'Charts & Voyages',
    settings: [
      () => 'across the scarred oak chart table of the brigantine Meridian',
      () => 'in a crowded spice bazaar in Tangier just before the evening cannon',
      () => 'inside the velvet-lined dispatch case of a courier who missed the Vienna train',
      () => 'on the limestone steps of an excavation trench two leagues south of Petra',
      () => 'by the lantern light of a wayside inn along the winter pass'
    ],
    protagonists: ['I', 'Captain Alver', 'Lady Evelyn', 'Tomas'],
    conflicts: [
      () => 'the harbor master had sealed the port an hour earlier specifically to keep them from leaving',
      () => 'the cipher etched along the rim matched the lost treaty of 1783',
      () => 'three rival syndicates were already tearing apart the waterfront looking for the pair',
      () => 'whoever held both before sunrise could claim passage through the closed strait'
    ]
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    tagline: 'Neon static, black-market hardware, and borrowed memory',
    accent: '#0891b2',
    badge: 'Chrome & Static',
    settings: [
      () => 'on the oil-stained counter of a sub-level noodle stall in Sector 4',
      () => 'inside a Faraday-lined duffel bag buzzing with residual charge',
      () => 'under the magenta spill of a holographic billboard peeling in the acid drizzle',
      () => 'across a cracked workbench lit only by diagnostic LEDs',
      () => 'in the backseat of an unbadged autocab idling outside the orbital lift'
    ],
    protagonists: ['I', 'Kira', 'Zero', 'Mina'],
    conflicts: [
      (p) => `every street drone within four blocks suddenly pivoted its optics toward ${p.poss} coat pocket`,
      () => 'the encrypted shard inside held seventy-two hours of someone else’s erased childhood',
      () => 'the fixer who dropped them off had already scrubbed his own retinal ID from the city grid',
      (p) => `the moment ${p.poss} optic HUD scanned them, ${p.poss} credit balance zeroed out and a countdown began`
    ]
  },
  {
    id: 'literary',
    name: 'Literary Drama',
    tagline: 'Unspoken history, delicate fractures, and human truth',
    accent: '#475569',
    badge: 'Character & Memory',
    settings: [
      (p) => `on the folding card table while sorting through forty years of ${p.poss} father’s things`,
      () => 'across the sunlit linoleum of an apartment slated to be vacated by five',
      () => 'in the glove compartment of a sedan nobody had driven since the wedding',
      () => 'beside the sink while the kettle whistled itself hoarse in the next room',
      () => 'on the porch swing as cicadas began their dry evening argument'
    ],
    protagonists: ['I', 'Hannah', 'David', 'Claire'],
    conflicts: [
      () => 'neither side of the table was willing to admit which summer they belonged to',
      (p) => `it was the first proof that ${p.poss} mother had kept a life completely separate from home`,
      (p) => `${p.poss} sister picked up the lighter one and smiled the way people do before they leave for good`,
      () => 'just seeing them together made ten years of careful politeness feel paper-thin'
    ]
  },
  {
    id: 'fable',
    name: 'Whimsical Fable',
    tagline: 'Clever bargains, talking beasts, and storybook mischief',
    accent: '#d97706',
    badge: 'Storybook Wit',
    settings: [
      () => 'at the mossy counter of the Badger’s Lost-and-Found',
      () => 'underneath the third bridge where the river forgot which way was downstream',
      () => 'on a velvet cushion inside a thimble-sized carriage drawn by three beetles',
      () => 'beside the chimney pot where the North Wind hung his wet mittens',
      () => 'in the clearing where Tuesday afternoons were traded for good advice'
    ],
    protagonists: ['I', 'Barnaby', 'the youngest clockmaker', 'Pip'],
    conflicts: [
      () => 'the fox who pawned them insisted they could only be spent on an impossible promise',
      () => 'anyone who carried both at once could hear what the streetlamps whispered after curfew',
      () => 'the mayor had outlawed them both the moment the baker’s pies started floating upward',
      () => 'each object swore the other had stolen its shadow during the solstice fair'
    ]
  }
];

export const OBJECT_LIBRARY = [
  { id: 'brass-compass', label: 'cracked brass compass', category: 'Relics & Heirlooms' },
  { id: 'cassette-tape', label: 'half-melted cassette tape', category: 'Analog & Tech' },
  { id: 'unread-postcard', label: 'unread postcard from 1987', category: 'Paper & Secrets' },
  { id: 'silver-thimble', label: 'dented silver thimble', category: 'Relics & Heirlooms' },
  { id: 'bioluminescent-moss', label: 'jar of bioluminescent moss', category: 'Nature & Alchemy' },
  { id: 'toothless-key', label: 'iron key with no teeth', category: 'Relics & Heirlooms' },
  { id: 'bruised-tangerine', label: 'bruised tangerine', category: 'Everyday Oddities' },
  { id: 'porcelain-knight', label: 'chipped porcelain chess knight', category: 'Everyday Oddities' },
  { id: 'fogged-monocle', label: 'fogged brass monocle', category: 'Relics & Heirlooms' },
  { id: 'subway-token', label: 'copper subway token', category: 'Everyday Oddities' },
  { id: 'velvet-ribbon', label: 'frayed crimson velvet ribbon', category: 'Everyday Oddities' },
  { id: 'polaroid-blank', label: 'overexposed Polaroid', category: 'Paper & Secrets' },
  { id: 'tuning-fork', label: 'bent tuning fork', category: 'Everyday Oddities' },
  { id: 'salt-vial', label: 'corked vial of grey sea salt', category: 'Nature & Alchemy' },
  { id: 'matchbook', label: 'damp matchbook from a closed hotel', category: 'Paper & Secrets' },
  { id: 'pocket-watch', label: 'pocket watch ticking backward', category: 'Relics & Heirlooms' },
  { id: 'glass-marble', label: 'clouded cat’s-eye marble', category: 'Everyday Oddities' },
  { id: 'telegraph-key', label: 'tarnished telegraph key', category: 'Analog & Tech' },
  { id: 'origami-crane', label: 'origami crane folded from a receipt', category: 'Paper & Secrets' },
  { id: 'lavender-bundle', label: 'dried bundle of wild lavender', category: 'Nature & Alchemy' },
  { id: 'copper-wire-ring', label: 'braided copper-wire ring', category: 'Relics & Heirlooms' },
  { id: 'floppy-disk', label: 'unlabeled 3.5-inch floppy disk', category: 'Analog & Tech' },
  { id: 'pewter-spoon', label: 'bitten pewter spoon', category: 'Everyday Oddities' },
  { id: 'feather-quill', label: 'crow feather dipped in gold leaf', category: 'Nature & Alchemy' },
  { id: 'train-ticket', label: 'punched one-way train ticket', category: 'Paper & Secrets' },
  { id: 'lighthouse-lens', label: 'palm-sized prism of lighthouse glass', category: 'Relics & Heirlooms' },
  { id: 'music-box', label: 'wind-up music box missing one gear', category: 'Relics & Heirlooms' },
  { id: 'ceramic-button', label: 'blue ceramic coat button', category: 'Everyday Oddities' },
  { id: 'amber-beetle', label: 'amber pendant holding a tiny moth', category: 'Nature & Alchemy' },
  { id: 'burner-pager', label: 'cracked monochrome pager', category: 'Analog & Tech' },
  { id: 'wax-seal', label: 'broken wax seal stamped with a heron', category: 'Paper & Secrets' },
  { id: 'ivory-die', label: 'loaded ivory die', category: 'Everyday Oddities' },
  { id: 'magnifying-loupe', label: 'jeweler’s brass loupe', category: 'Analog & Tech' },
  { id: 'dried-pomegranate', label: 'hollowed dried pomegranate', category: 'Nature & Alchemy' },
  { id: 'library-card', label: 'overdue library card from 1964', category: 'Paper & Secrets' },
  { id: 'tin-whistle', label: 'scratched tin whistle', category: 'Everyday Oddities' },
  { id: 'mercury-thermometer', label: 'glass mercury thermometer', category: 'Analog & Tech' },
  { id: 'silk-glove', label: 'single left-handed silk glove', category: 'Everyday Oddities' },
  { id: 'folded-map', label: 'salt-stained harbor map', category: 'Paper & Secrets' },
  { id: 'magnetite-stone', label: 'heavy lump of black lodestone', category: 'Nature & Alchemy' },
  { id: 'camcorder-battery', label: 'swollen camcorder battery', category: 'Analog & Tech' },
  { id: 'sugar-cube', label: 'violet-tinted sugar cube', category: 'Nature & Alchemy' },
  { id: 'locket-empty', label: 'tarnished locket stuffed with cedar shavings', category: 'Relics & Heirlooms' },
  { id: 'luggage-tag', label: 'leather luggage tag bearing three crossed-out names', category: 'Paper & Secrets' },
  { id: 'brass-bell', label: 'mute brass handbell without a clapper', category: 'Relics & Heirlooms' },
  { id: 'neon-fuse', label: 'blown glass neon fuse', category: 'Analog & Tech' },
  { id: 'acorn-cap', label: 'copper-plated acorn cap', category: 'Nature & Alchemy' },
  { id: 'cinema-stub', label: 'torn midnight cinema stub', category: 'Paper & Secrets' },
  { id: 'spectacles', label: 'wire-rimmed spectacles with one green lens', category: 'Relics & Heirlooms' },
  { id: 'ink-bottle', label: 'cobalt ink bottle sealed with candle wax', category: 'Paper & Secrets' }
];

export const HOOK_STYLES = [
  { id: 'auto', label: 'Surprise Style' },
  { id: 'in-medias-res', label: 'In Medias Res (Action)' },
  { id: 'discovery', label: 'Startling Discovery' },
  { id: 'sensory', label: 'Atmospheric Slow Burn' },
  { id: 'confession', label: 'Unreliable Confession' }
];

export const POV_OPTIONS = [
  { id: 'auto', label: 'Auto POV' },
  { id: 'first', label: 'First Person (I)' },
  { id: 'third', label: 'Close Third' },
  { id: 'second', label: 'Second Person (You)' }
];

/**
 * Deterministic 32-bit PRNG (Mulberry32) so generations can be replayed by seed.
 */
export function createRng(seed) {
  let a = (Number(seed) || Math.floor(Math.random() * 0x7fffffff)) >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(arr, rng) {
  return arr[Math.floor(rng() * arr.length)];
}

/**
 * Normalizes a user-supplied or library object string into indefinite, definite, and bare forms.
 */
export function formatObjectForms(rawInput) {
  const cleaned = String(rawInput || '').trim().replace(/\s+/g, ' ');
  if (!cleaned) {
    return {
      raw: 'forgotten key',
      bare: 'forgotten key',
      indefinite: 'a forgotten key',
      definite: 'the forgotten key',
      isPlural: false
    };
  }

  const lower = cleaned.toLowerCase();
  let bare = cleaned;
  let explicitArticle = '';

  const articleMatch = cleaned.match(/^(a|an|the|some)\s+(.+)$/i);
  if (articleMatch) {
    explicitArticle = articleMatch[1].toLowerCase();
    bare = articleMatch[2].trim();
  }

  const quantifierMatch = bare.match(/^(two|three|four|five|six|several|many|pair of|couple of|handful of|\d+)\s+/i);
  const looksPlural = Boolean(quantifierMatch) || explicitArticle === 'some' ||
    (/\b[a-z]{3,}s$/i.test(bare) && !/(glass|brass|moss|compass|lens|atlas|cactus|canvas)$/i.test(bare));

  let indefinite;
  if (explicitArticle === 'a' || explicitArticle === 'an' || explicitArticle === 'some') {
    indefinite = `${explicitArticle} ${bare}`;
  } else if (quantifierMatch) {
    indefinite = bare;
  } else if (looksPlural) {
    indefinite = bare;
  } else {
    const firstWord = bare.split(' ')[0].toLowerCase();
    const anExceptions = /^(honest|hour|heir|honor|herb|unlabeled|unread|overexposed|overdue|ivory|amber|ink|iron|acorn|old|ancient|amber|emerald|opal)/i;
    const aExceptions = /^(unicorn|uniform|unique|one-way|used|user|eu)/i;
    const useAn = anExceptions.test(firstWord) || (/^[aeiou]/i.test(firstWord) && !aExceptions.test(firstWord));
    indefinite = `${useAn ? 'an' : 'a'} ${bare}`;
  }

  const definite = explicitArticle === 'the' ? cleaned : `the ${bare}`;

  return {
    raw: cleaned,
    bare,
    indefinite,
    definite,
    isPlural: looksPlural
  };
}

function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function pickDistinctPair(rng, excludedIds = []) {
  const pool = OBJECT_LIBRARY.filter((o) => !excludedIds.includes(o.id));
  const source = pool.length >= 2 ? pool : OBJECT_LIBRARY;
  const firstIdx = Math.floor(rng() * source.length);
  let secondIdx = Math.floor(rng() * source.length);
  if (source.length > 1) {
    while (secondIdx === firstIdx) {
      secondIdx = Math.floor(rng() * source.length);
    }
  }
  return [source[firstIdx], source[secondIdx]];
}

export function rollRandomObjects({ keepFirst = null, keepSecond = null, seed } = {}) {
  const rng = createRng(seed ?? Math.floor(Math.random() * 1e9));
  const excluded = [];
  if (keepFirst) excluded.push(keepFirst);
  if (keepSecond) excluded.push(keepSecond);

  const [a, b] = pickDistinctPair(rng, excluded);
  const obj1 = keepFirst
    ? (OBJECT_LIBRARY.find((o) => o.id === keepFirst || o.label === keepFirst) || { id: 'custom-1', label: keepFirst, category: 'Custom' })
    : a;
  const obj2 = keepSecond
    ? (OBJECT_LIBRARY.find((o) => o.id === keepSecond || o.label === keepSecond) || { id: 'custom-2', label: keepSecond, category: 'Custom' })
    : b;

  return [obj1, obj2];
}

function resolvePovSubject(pov, genre, rng) {
  const resolvedPov = pov === 'auto'
    ? pick(['first', 'third', 'second'], rng)
    : pov;

  if (resolvedPov === 'first') {
    return {
      pov: 'first',
      subj: 'I',
      Subj: 'I',
      obj: 'me',
      poss: 'my',
      Poss: 'My',
      verbPresent: (base, _third) => base,
      wasWere: 'was',
      had: 'had',
      keep: 'kept',
      knew: 'knew',
      held: 'held',
      found: 'found',
      placed: 'placed',
      heard: 'heard',
      stared: 'stared'
    };
  }
  if (resolvedPov === 'second') {
    return {
      pov: 'second',
      subj: 'you',
      Subj: 'You',
      obj: 'you',
      poss: 'your',
      Poss: 'Your',
      verbPresent: (base, _third) => base,
      wasWere: 'were',
      had: 'had',
      keep: 'kept',
      knew: 'knew',
      held: 'held',
      found: 'found',
      placed: 'placed',
      heard: 'heard',
      stared: 'stared'
    };
  }

  const thirdCandidates = genre.protagonists.filter((p) => p !== 'I');
  const rawName = thirdCandidates.length ? pick(thirdCandidates, rng) : 'Elena';
  const name = capitalize(rawName);
  const femaleNames = ['Clara', 'Dr. Lin', 'Sister Mara', 'Pippa', 'Mrs. Finch', 'Eleanor', 'Agnes', 'Lucía', 'Nadia', 'Lady Evelyn', 'Kira', 'Mina', 'Hannah', 'Claire', 'Elena'];
  const isFemale = femaleNames.some((n) => n.toLowerCase() === name.toLowerCase());
  const pronoun = isFemale ? 'she' : 'he';
  const Pronoun = capitalize(pronoun);
  const objPron = isFemale ? 'her' : 'him';
  const possPron = isFemale ? 'her' : 'his';

  return {
    pov: 'third',
    subj: name,
    Subj: name,
    pronoun,
    Pronoun,
    obj: objPron,
    poss: possPron,
    Poss: capitalize(possPron),
    verbPresent: (_base, third) => third,
    wasWere: 'was',
    had: 'had',
    keep: 'kept',
    knew: 'knew',
    held: 'held',
    found: 'found',
    placed: 'placed',
    heard: 'heard',
    stared: 'stared'
  };
}

/**
 * Builds rich, genre-attuned paragraph variations weaving both objects into a cohesive scene.
 */
function composeParagraph({ genre, o1, o2, hookStyle, povSpec, rng }) {
  const p = povSpec;
  const settingFn = pick(genre.settings, rng);
  const conflictFn = pick(genre.conflicts, rng);
  const setting = typeof settingFn === 'function' ? settingFn(p) : settingFn;
  const conflict = typeof conflictFn === 'function' ? conflictFn(p) : conflictFn;
  const pron = p.pronoun || p.subj;
  const Pron = p.Pronoun || p.Subj;
  const o1Was = o1.isPlural ? 'were' : 'was';
  const o2Was = o2.isPlural ? 'were' : 'was';
  const o1Pron = o1.isPlural ? 'them' : 'it';

  const openersByStyle = {
    'in-medias-res': [
      `By the time ${p.subj} reached the door ${setting}, ${o1.indefinite} ${o1Was} already warm in ${p.poss} palm and ${o2.indefinite} lay wedged under the threshold like a warning.`,
      `${p.Subj} did not have time to ask who had left ${o1.indefinite} ${setting}; footsteps were already closing in, and ${o2.indefinite} ${o2Was} the only ${o2.isPlural ? 'things' : 'thing'} standing between ${p.obj} and a locked exit.`,
      `Keep moving, ${p.subj} told ${p.pov === 'first' ? 'myself' : p.pov === 'second' ? 'yourself' : p.obj === 'her' ? 'herself' : 'himself'}, slipping ${o1.indefinite} beneath ${p.poss} collar as ${o2.indefinite} clattered across the floor ${setting}.`
    ],
    discovery: [
      `Nobody ever expects to find ${o1.indefinite} ${setting}, let alone resting neatly beside ${o2.indefinite} as if someone had arranged a tiny altar.`,
      `At first ${p.subj} noticed only ${o1.indefinite}, half-hidden ${setting}; it wasn't until ${pron} lifted ${o1Pron} that ${o2.indefinite} rolled into the light.`,
      `Wrapped in oilcloth ${setting} were just two things: ${o1.indefinite} and ${o2.indefinite}, neither of which had any business existing in the same decade.`
    ],
    sensory: [
      `The air ${setting} tasted of cold metal and old weather, thick enough to muffle the sound of ${o1.indefinite} shifting against ${o2.indefinite} inside ${p.poss} pocket.`,
      `Light fell thin and slanted ${setting}, catching the edge of ${o1.indefinite} while leaving ${o2.indefinite} half-swallowed in shadow.`,
      `Long before ${p.subj} saw the doorway ${setting}, ${pron} smelled rain, candle smoke, and the faint, unmistakable tang of ${o1.indefinite} resting beside ${o2.indefinite}.`
    ],
    confession: [
      `If anyone asks how the whole mess began, the honest answer starts ${setting} with ${o1.indefinite} ${p.subj} swore never to touch again—and ${o2.indefinite} ${pron} foolishly picked up anyway.`,
      `${p.Subj} had promised ${p.pov === 'first' ? 'myself' : p.pov === 'second' ? 'yourself' : p.obj === 'her' ? 'herself' : 'himself'} three rules before stepping ${setting}: never look back, never name the sender, and never carry ${o1.indefinite} and ${o2.indefinite} under the same roof.`,
      `Most people would have turned ${o1.indefinite} over to the authorities and forgotten about ${o2.indefinite}, which is precisely why nobody trusted ${p.obj} ${setting}.`
    ]
  };

  const genreTurns = {
    noir: [
      `In this city, clues don't fall out of the sky unless somebody got pushed first, and ${conflict}.`,
      `${Pron} tapped ${o1.definite} once against the table edge; ${conflict}.`
    ],
    scifi: [
      `The ship's logs stayed stubbornly blank, yet ${conflict}.`,
      `Outside the viewport, the nearest beacon flickered twice and died, and ${conflict}.`
    ],
    fantasy: [
      `Every bell-ringer in the valley knew the old prohibition, because ${conflict}.`,
      `Ash drifted through the rafters like dry snow, and ${conflict}.`
    ],
    cozy: [
      `Tea could wait; the parish kettle was barely whistling when ${p.subj} realized ${conflict}.`,
      `${Pron} adjusted ${p.poss} spectacles and leaned closer, because ${conflict}.`
    ],
    horror: [
      `The house had been empty since November, yet ${conflict}.`,
      `For three heartbeats the hallway held its breath, and ${conflict}.`
    ],
    magical: [
      `No one else on the street seemed surprised, even though ${conflict}.`,
      `A small gust of wind smelled sharply of summer oranges, and ${conflict}.`
    ],
    historical: [
      `The ink on ${p.poss} forged papers was barely dry, and ${conflict}.`,
      `Down in the harbor, a signal lantern blinked three times in red—because ${conflict}.`
    ],
    cyberpunk: [
      `Rain hissed off ${p.poss} collar as static chewed through the street comms, and ${conflict}.`,
      `A black-market courier doesn't drop gear worth six figures unless ${conflict}.`
    ],
    literary: [
      `Neither of them said a word for a full minute, because ${conflict}.`,
      `It was an ordinary Tuesday afternoon until ${p.subj} set ${o1.definite} down beside ${o2.definite} and saw that ${conflict}.`
    ],
    fable: [
      `Even the neighborhood crows leaned down from the chimney pots to listen, for ${conflict}.`,
      `Of course, nothing good ever stays quiet in a town like this, and ${conflict}.`
    ]
  };

  const closers = [
    `Still, ${p.subj} slipped ${o2.definite} inside ${p.poss} sleeve, wondering which one of them had been left as bait.`,
    `When ${p.subj} finally turned ${o1.definite} over in ${p.poss} hands, a single line of instructions stared back.`,
    `And as the clock somewhere down the hall began to strike, ${o1.definite} and ${o2.definite} no longer felt like coincidences—they felt like a countdown.`,
    `Whoever had brought ${o1.definite} and ${o2.definite} together had only left one question unanswered: who was meant to find them first?`,
    `${p.Subj} glanced toward the dark stairwell, knowing that once ${pron} took the next step, neither ${o1.definite} nor ${o2.definite} could ever be put back.`
  ];

  const chosenHook = hookStyle === 'auto'
    ? pick(['in-medias-res', 'discovery', 'sensory', 'confession'], rng)
    : hookStyle;

  const opener = pick(openersByStyle[chosenHook] || openersByStyle.discovery, rng);
  const middle = pick(genreTurns[genre.id] || genreTurns.noir, rng);
  const closer = pick(closers, rng);

  return {
    hookUsed: chosenHook,
    paragraph: `${opener} ${middle} ${closer}`
  };
}

function buildWritingSparks({ genre, o1, o2, rng }) {
  const sparkPool = [
    `Why did ${o1.definite} and ${o2.definite} end up in the same place at this exact moment?`,
    `Who is the second person looking for ${o1.definite}—and what are they willing to lose to get ${o1.isPlural ? 'them' : 'it'}?`,
    `What secret memory or flaw does ${o2.definite} trigger in your protagonist?`,
    `In a ${genre.name.toLowerCase()} story, what happens in the very next sixty seconds if the protagonist walks away?`,
    `What false assumption does the narrator make about ${o1.definite} in paragraph one that paragraph five will shatter?`
  ];
  // Return 3 distinct questions
  const copy = [...sparkPool];
  const chosen = [];
  while (chosen.length < 3 && copy.length > 0) {
    const idx = Math.floor(rng() * copy.length);
    chosen.push(copy.splice(idx, 1)[0]);
  }
  return chosen;
}

/**
 * Generates an opening paragraph and metadata from a genre + 2 objects.
 */
export function generateStoryStarter({
  genreId = 'random',
  object1,
  object2,
  hookStyle = 'auto',
  pov = 'auto',
  seed
} = {}) {
  const resolvedSeed = seed !== undefined && seed !== null && seed !== ''
    ? Number(seed)
    : Math.floor(Math.random() * 9000000) + 1000000;
  const rng = createRng(resolvedSeed);

  const genre = genreId === 'random'
    ? pick(GENRES, rng)
    : (GENRES.find((g) => g.id === genreId) || GENRES[0]);

  const [fallback1, fallback2] = pickDistinctPair(rng);
  const obj1Raw = (object1 && String(object1).trim()) || fallback1.label;
  const obj2Raw = (object2 && String(object2).trim()) || fallback2.label;

  const o1 = formatObjectForms(obj1Raw);
  const o2 = formatObjectForms(obj2Raw);

  const povSpec = resolvePovSubject(pov, genre, rng);
  const { hookUsed, paragraph } = composeParagraph({
    genre,
    o1,
    o2,
    hookStyle,
    povSpec,
    rng
  });

  const sparks = buildWritingSparks({ genre, o1, o2, rng });
  const words = paragraph.trim().split(/\s+/).length;

  return {
    id: `spark-${resolvedSeed}-${Date.now().toString(36)}`,
    seed: resolvedSeed,
    genre: {
      id: genre.id,
      name: genre.name,
      tagline: genre.tagline,
      accent: genre.accent,
      badge: genre.badge
    },
    objects: [o1.bare, o2.bare],
    objectForms: [o1, o2],
    hookStyle: hookUsed,
    pov: povSpec.pov,
    paragraph,
    wordCount: words,
    sparks,
    createdAt: new Date().toISOString()
  };
}
