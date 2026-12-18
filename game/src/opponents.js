// opponents.js — the eight duelists of the Ashen Ladder, each with a readable intent
// pattern you can counter, a personality, a signature move and a reward purse.
// Intent kinds: strike (damage), guard (block), hex (burn/weak on you), surge (buff own hits).
export const OPPONENTS = [
  { id:'pip', name:'Pip the Spark', title:'Ember Court · Ladder I', glyph:'✸', color:'#ff8c42', hp:42, purse:45,
    quote:'“First duel? I\u2019ll go easy. Mostly.”', signature:'Cinder Jab',
    intents:[{k:'strike',a:6,label:'Cinder Jab'},{k:'strike',a:8,label:'Spark Flurry'},{k:'guard',a:8,label:'Ash Veil'},{k:'strike',a:10,label:'Ember Rush'}] },
  { id:'marla', name:'Marla of the Reeds', title:'Tide Court · Ladder II', glyph:'≈', color:'#2ec4e6', hp:54, purse:55,
    quote:'“The river always collects its debt.”', signature:'Undertow',
    intents:[{k:'strike',a:7,label:'Tide Slap'},{k:'hex',a:1,label:'Undertow — Weak'},{k:'strike',a:11,label:'Riptide'},{k:'guard',a:11,label:'Foam Shield'}] },
  { id:'bram', name:'Bram Thornback', title:'Grove Court · Ladder III', glyph:'▲', color:'#7bd747', hp:68, purse:65,
    quote:'“Hit the bark. See what grows.”', signature:'Bark Wall',
    intents:[{k:'guard',a:13,label:'Bark Wall'},{k:'strike',a:9,label:'Thorn Strike'},{k:'strike',a:12,label:'Briar Lash'},{k:'guard',a:10,label:'Old Oak'}] },
  { id:'vesper', name:'Vesper Nine', title:'Star Court · Ladder IV', glyph:'✦', color:'#c792ff', hp:64, purse:75,
    quote:'“I have already seen your next three cards.”', signature:'Omen',
    intents:[{k:'hex',a:2,label:'Omen — Burn'},{k:'strike',a:12,label:'Comet Tail'},{k:'surge',a:3,label:'Constellation +3'},{k:'strike',a:15,label:'Nova Shard'}] },
  { id:'kael', name:'Kael the Furnace', title:'Ember Court · Ladder V', glyph:'♨', color:'#ff5a3c', hp:84, purse:90,
    quote:'“Bring water. You\u2019ll need it for the ashes.”', signature:'Wildfire',
    intents:[{k:'hex',a:3,label:'Wildfire — Burn'},{k:'strike',a:13,label:'Magma Spear'},{k:'strike',a:9,label:'Twin Torches ×2',hits:2},{k:'guard',a:12,label:'Flame Ward'}] },
  { id:'ondine', name:'Ondine, Drowned Queen', title:'Tide Court · Ladder VI', glyph:'♆', color:'#39d0d8', hp:92, purse:105,
    quote:'“Kneel, or learn to breathe water.”', signature:'Maelstrom',
    intents:[{k:'strike',a:14,label:'Harpoon'},{k:'hex',a:2,label:'Deep Hex — Weak'},{k:'guard',a:16,label:'Moon Tide'},{k:'strike',a:10,label:'Maelstrom ×2',hits:2}] },
  { id:'sylas', name:'Sylas the Rootbound', title:'Grove Court · Ladder VII', glyph:'♣', color:'#a4e05a', hp:112, purse:125,
    quote:'“A thousand winters. You are the first spring.”', signature:'Antler Charge',
    intents:[{k:'guard',a:18,label:'Heartwood'},{k:'strike',a:16,label:'Antler Charge'},{k:'hex',a:3,label:'Spore Cloud — Burn'},{k:'strike',a:19,label:'Thorn Crown'}] },
  { id:'ashen', name:'THE ASHEN CROWN', title:'Champion of the Four Courts', glyph:'♛', color:'#ffb02e', hp:138, purse:200,
    quote:'“Four courts. One crown. No mercy.”', signature:'Crown of Ash',
    intents:[{k:'strike',a:17,label:'Solar Lance'},{k:'hex',a:4,label:'Crown of Ash — Burn'},{k:'surge',a:4,label:'Throne of Stars +4'},{k:'strike',a:22,label:'Supernova'},{k:'guard',a:20,label:'Eclipse'}] },
];
// Relics: permanent passives bought in the shop between duels. flags are read by engine.js.
export const RELICS = [
  { id:'ember-heart', name:'Ember Heart', glyph:'♥', price:70, text:'Burn you apply +1 stack.', flag:'burnPlus' },
  { id:'tide-pearl', name:'Tide Pearl', glyph:'●', price:80, text:'Draw +1 card each turn.', flag:'drawPlus' },
  { id:'oak-charm', name:'Oak Charm', glyph:'♣', price:65, text:'+14 Max Life, heal 14 now.', flag:'maxHp' },
  { id:'star-compass', name:'Star Compass', glyph:'✦', price:90, text:'+1 Energy on turn 1 of each duel.', flag:'firstEnergy' },
  { id:'iron-fan', name:'Iron Fan', glyph:'♜', price:60, text:'Start each duel with 10 Block.', flag:'startBlock' },
  { id:'coin-purse', name:'Gilded Purse', glyph:'◉', price:55, text:'Win +25 extra coins per duel.', flag:'pursePlus' },
  { id:'phoenix-feather', name:'Phoenix Feather', glyph:'♨', price:110, text:'Once per run: survive lethal at 12 Life.', flag:'phoenix' },
  { id:'mirror-shard', name:'Mirror Shard', glyph:'◇', price:85, text:'Combo bonus +2 damage per chain.', flag:'comboPlus' },
  { id:'moon-flask', name:'Moon Flask', glyph:'☾', price:50, text:'Heal 6 after every duel.', flag:'healAfter' },
  { id:'war-drum', name:'War Drum', glyph:'◎', price:75, text:'Your first attack each turn +4.', flag:'firstHit' },
  { id:'glass-crown', name:'Glass Crown', glyph:'♛', price:95, text:'+1 Energy every turn. Fragile pride.', flag:'energyPlus' },
  { id:'root-boots', name:'Root Boots', glyph:'▲', price:58, text:'Block is kept between turns (half).', flag:'keepBlock' },
];
export const DIFFICULTIES = {
  story:    { name:'Story',    hpMul:0.8,  dmgMul:0.75, blurb:'A gentle climb. Learn the courts.' },
  duelist:  { name:'Duelist',  hpMul:1,    dmgMul:1,    blurb:'The ladder as the courts intended.' },
  nightmare:{ name:'Nightmare',hpMul:1.25, dmgMul:1.3,  blurb:'The Ashen Crown is watching.' },
};
