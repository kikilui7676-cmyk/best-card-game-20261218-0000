// cards.js — the full 48-card catalogue of Ember & Tide: four courts, twelve cards each.
// Every card is data: cost, rarity, and an effect bag the engine applies in order.
// Suits are told apart by colour AND shape, never by text alone.
export const SUITS = {
  ember: { name: 'Ember Court', glyph: '◆', color: '#ff6b35', dark: '#7a2408', tag: 'Burn & burst' },
  tide:  { name: 'Tide Court',  glyph: '●', color: '#2ec4e6', dark: '#0b4a63', tag: 'Draw & flow' },
  grove: { name: 'Grove Court', glyph: '▲', color: '#7bd747', dark: '#2c5a14', tag: 'Guard & growth' },
  star:  { name: 'Star Court',  glyph: '✦', color: '#c792ff', dark: '#4a1e7a', tag: 'Fate & combos' },
};
export const RARITY = { common: '#b8c4ce', rare: '#4db2ff', epic: '#c792ff', legend: '#ffb02e' };

// id, name, suit, cost, rarity, art-glyph, effect, rules text
const ROWS = [
  // ---- Ember: burn stacks tick at the enemy's turn start, burst finishes ----
  ['ember-spark','Ember Spark','ember',0,'common','✸',{dmg:4,burn:1},'Deal 4. Apply 1 Burn.'],
  ['cinder-jab','Cinder Jab','ember',1,'common','♨',{dmg:7},'Deal 7.'],
  ['flame-ward','Flame Ward','ember',1,'common','♜',{block:6,burn:1},'Gain 6 Block. Apply 1 Burn.'],
  ['kindle','Kindle','ember',0,'common','♧',{energy:1,burn:1},'Gain 1 Energy. Apply 1 Burn.'],
  ['magma-spear','Magma Spear','ember',2,'rare','†',{dmg:13,vuln:1},'Deal 13. Apply 1 Vulnerable.'],
  ['ash-veil','Ash Veil','ember',1,'rare','☁',{block:5,weak:1},'Gain 5 Block. Apply 1 Weak.'],
  ['wildfire','Wildfire','ember',2,'rare','♨',{burn:5},'Apply 5 Burn. It spreads.'],
  ['twin-torches','Twin Torches','ember',1,'rare','♞',{dmg:5,hits:2},'Deal 5 twice.'],
  ['pyre-oath','Pyre Oath','ember',2,'epic','♜',{dmg:10,draw:2,burn:2},'Deal 10. Draw 2. Apply 2 Burn.'],
  ['forge-heart','Forge Heart','ember',1,'epic','♥',{energy:2},'Gain 2 Energy this turn.'],
  ['solar-lance','Solar Lance','ember',3,'epic','☀',{dmg:22},'Deal 22. A small sun, thrown.'],
  ['crown-of-ash','Crown of Ash','ember',3,'legend','♛',{dmg:16,burn:6,draw:1},'Deal 16. Apply 6 Burn. Draw 1.'],
  // ---- Tide: draw, energy, weaken, heal ----
  ['tide-slap','Tide Slap','tide',1,'common','≈',{dmg:6,draw:1},'Deal 6. Draw 1.'],
  ['foam-shield','Foam Shield','tide',1,'common','◍',{block:7},'Gain 7 Block.'],
  ['undertow','Undertow','tide',1,'common','↺',{weak:2,dmg:3},'Deal 3. Apply 2 Weak.'],
  ['spring','Spring','tide',0,'common','♒',{draw:1,heal:2},'Draw 1. Heal 2.'],
  ['riptide','Riptide','tide',2,'rare','≋',{dmg:11,draw:2},'Deal 11. Draw 2.'],
  ['mist-step','Mist Step','tide',1,'rare','☰',{block:6,energy:1},'Gain 6 Block. Gain 1 Energy.'],
  ['deep-current','Deep Current','tide',2,'rare','♆',{draw:3,energy:1},'Draw 3. Gain 1 Energy.'],
  ['harpoon','Harpoon','tide',2,'rare','⚓',{dmg:12,vuln:2},'Deal 12. Apply 2 Vulnerable.'],
  ['moon-tide','Moon Tide','tide',2,'epic','☾',{heal:9,block:8},'Heal 9. Gain 8 Block.'],
  ['maelstrom','Maelstrom','tide',3,'epic','◎',{dmg:9,hits:3},'Deal 9 three times.'],
  ['second-wind','Second Wind','tide',1,'epic','♺',{draw:2,energy:1},'Draw 2. Gain 1 Energy.'],
  ['leviathan','Leviathan Wake','tide',3,'legend','♓',{dmg:18,draw:2,heal:6},'Deal 18. Draw 2. Heal 6.'],
  // ---- Grove: block, thorns-like retaliation via burn-free pressure, growth ----
  ['thorn-strike','Thorn Strike','grove',1,'common','♣',{dmg:6,block:3},'Deal 6. Gain 3 Block.'],
  ['bark-wall','Bark Wall','grove',1,'common','▦',{block:9},'Gain 9 Block.'],
  ['seedling','Seedling','grove',0,'common','❀',{block:4,heal:2},'Gain 4 Block. Heal 2.'],
  ['root-bind','Root Bind','grove',1,'common','♧',{weak:1,block:5},'Apply 1 Weak. Gain 5 Block.'],
  ['briar-lash','Briar Lash','grove',2,'rare','✿',{dmg:10,weak:1},'Deal 10. Apply 1 Weak.'],
  ['old-oak','Old Oak','grove',2,'rare','♣',{block:15},'Gain 15 Block.'],
  ['photosynth','Photosynthesis','grove',1,'rare','☀',{energy:1,heal:4},'Gain 1 Energy. Heal 4.'],
  ['spore-cloud','Spore Cloud','grove',2,'rare','☁',{weak:3,dmg:4},'Deal 4. Apply 3 Weak.'],
  ['antler-charge','Antler Charge','grove',2,'epic','♞',{dmg:15,block:6},'Deal 15. Gain 6 Block.'],
  ['heartwood','Heartwood','grove',2,'epic','♥',{heal:12,draw:1},'Heal 12. Draw 1.'],
  ['thorn-crown','Thorn Crown','grove',2,'epic','♛',{block:10,burn:3},'Gain 10 Block. Apply 3 Burn.'],
  ['world-tree','World-Tree Blessing','grove',3,'legend','♣',{block:18,heal:10,energy:1},'Gain 18 Block. Heal 10. Gain 1 Energy.'],
  // ---- Star: vulnerable, coins, combo finishers ----
  ['star-dart','Star Dart','star',0,'common','✦',{dmg:4},'Deal 4.'],
  ['omen','Omen','star',1,'common','☽',{vuln:2,draw:1},'Apply 2 Vulnerable. Draw 1.'],
  ['lucky-coin','Lucky Coin','star',0,'common','◉',{coins:8,draw:1},'Gain 8 coins. Draw 1.'],
  ['comet-tail','Comet Tail','star',1,'common','☄',{dmg:8},'Deal 8.'],
  ['constellation','Constellation','star',2,'rare','✧',{dmg:6,draw:2,energy:1},'Deal 6. Draw 2. Gain 1 Energy.'],
  ['gravity-well','Gravity Well','star',2,'rare','◎',{dmg:9,weak:2},'Deal 9. Apply 2 Weak.'],
  ['eclipse','Eclipse','star',2,'rare','●',{block:10,vuln:2},'Gain 10 Block. Apply 2 Vulnerable.'],
  ['nova-shard','Nova Shard','star',2,'rare','✸',{dmg:14},'Deal 14.'],
  ['fates-thread','Fate\u2019s Thread','star',1,'epic','∞',{draw:3},'Draw 3.'],
  ['black-hole','Black Hole','star',3,'epic','◉',{dmg:20,weak:1},'Deal 20. Apply 1 Weak.'],
  ['supernova','Supernova','star',3,'epic','☀',{dmg:12,hits:2,burn:3},'Deal 12 twice. Apply 3 Burn.'],
  ['throne-of-stars','Throne of Stars','star',3,'legend','♛',{dmg:24,draw:2,coins:15},'Deal 24. Draw 2. Gain 15 coins.'],
];
export const CARDS = Object.fromEntries(ROWS.map(([id,name,suit,cost,rarity,art,fx,text]) =>
  [id, { id, name, suit, cost, rarity, art, fx, text }]));
export const CARD_LIST = Object.values(CARDS);
export const STARTER_DECK = [
  'cinder-jab','cinder-jab','ember-spark','flame-ward',
  'tide-slap','foam-shield','undertow',
  'thorn-strike','bark-wall','seedling',
  'star-dart','comet-tail','lucky-coin','omen',
];
export function cardPower(card) { // rough value, used to price the shop and pick drafts
  const f = card.fx;
  return Math.round((f.dmg||0)*(f.hits||1) + (f.block||0)*0.8 + (f.draw||0)*4 + (f.energy||0)*5 +
    (f.burn||0)*2.2 + (f.heal||0)*0.9 + (f.weak||0)*3 + (f.vuln||0)*3 + (f.coins||0)*0.4 - card.cost*3);
}
export function draftPool(rng, ownedIds, n = 3) {
  const pool = CARD_LIST.filter(c => c.rarity !== 'common' || rng() < 0.35);
  const picks = [];
  while (picks.length < n && pool.length) {
    const c = pool.splice(Math.floor(rng() * pool.length), 1)[0];
    if (!picks.some(p => p.id === c.id)) picks.push(c);
  }
  return picks;
}
