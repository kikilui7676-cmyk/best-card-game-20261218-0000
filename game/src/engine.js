// engine.js — pure game state and rules for Ember & Tide. No DOM here: render.js draws
// whatever this module computes, so a duel can be replayed from its seed alone.
import { CARDS, STARTER_DECK, draftPool } from './cards.js';
import { OPPONENTS, RELICS, DIFFICULTIES } from './opponents.js';

export function makeRng(seed) { // mulberry32: tiny, fast, seedable
  let a = (seed >>> 0) || 1;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const shuffle = (rng, arr) => { const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export function newRun({ seed = 7, difficulty = 'duelist' } = {}) {
  const rng = makeRng(seed);
  return {
    seed, rng, difficulty, screen: 'title', // title | duel | reward | victory | defeat
    ladder: 0, coins: 40, wins: 0, turn: 0, score: 0,
    player: { hp: 64, maxHp: 64, block: 0, burn: 0, weak: 0 },
    deck: [...STARTER_DECK], relics: [], phoenixUsed: false,
    duel: null, reward: null, log: [], lastPlayed: null, banner: null,
  };
}
const has = (run, flag) => run.relics.some(id => RELICS.find(r => r.id === id)?.flag === flag);
function say(run, text, kind = '') { run.log.unshift({ text, kind }); run.log = run.log.slice(0, 30); }

export function startDuel(run) {
  const opp = OPPONENTS[run.ladder], diff = DIFFICULTIES[run.difficulty];
  const hp = Math.round(opp.hp * diff.hpMul);
  run.duel = {
    opp, enemy: { hp, maxHp: hp, block: 0, burn: 0, weak: 0, vuln: 0, surge: 0 },
    drawPile: shuffle(run.rng, run.deck), hand: [], discard: [],
    energy: 0, maxEnergy: 3 + (has(run, 'energyPlus') ? 1 : 0),
    intentIndex: 0, chainSuit: null, chain: 0, firstAttackUsed: false, over: false,
  };
  run.player.block = has(run, 'startBlock') ? 10 : 0;
  run.player.burn = 0; run.player.weak = 0; run.turn = 0; run.banner = null;
  run.screen = 'duel';
  say(run, `${opp.name} — ${opp.quote}`, 'foe');
  beginTurn(run, true);
}
export function currentIntent(run) {
  const d = run.duel; return d.opp.intents[d.intentIndex % d.opp.intents.length];
}
function drawCards(run, n) {
  const d = run.duel;
  for (let i = 0; i < n; i++) {
    if (!d.drawPile.length) { d.drawPile = shuffle(run.rng, d.discard); d.discard = []; }
    if (d.drawPile.length && d.hand.length < 9) d.hand.push(d.drawPile.pop());
  }
}
function beginTurn(run, first = false) {
  const d = run.duel; run.turn++;
  if (!first && has(run, 'keepBlock')) run.player.block = Math.floor(run.player.block / 2);
  else if (!first) run.player.block = 0;
  d.enemy.block = 0; d.chainSuit = null; d.chain = 0; d.firstAttackUsed = false;
  d.energy = d.maxEnergy + (first && has(run, 'firstEnergy') ? 1 : 0);
  // top the hand back up to a full grip each turn: decisions, not droughts
  const grip = 5 + (has(run, 'drawPlus') ? 1 : 0);
  while (d.hand.length < grip) { const before = d.hand.length; drawCards(run, 1); if (d.hand.length === before) break; }
}
function hurtEnemy(run, amount, source) {
  const e = run.duel.enemy;
  let dmg = amount;
  if (e.vuln > 0) dmg = Math.round(dmg * 1.5);
  const blocked = Math.min(e.block, dmg); e.block -= blocked; dmg -= blocked;
  e.hp -= dmg;
  say(run, `${source}: ${dmg} damage${blocked ? ` (${blocked} blocked)` : ''}.`, 'hit');
  return dmg;
}
function hurtPlayer(run, amount, source) {
  const p = run.player;
  const blocked = Math.min(p.block, amount); p.block -= blocked;
  const dmg = amount - blocked; p.hp -= dmg;
  say(run, `${source}: you take ${dmg}${blocked ? ` (${blocked} blocked)` : ''}.`, 'hurt');
  if (p.hp <= 0 && has(run, 'phoenix') && !run.phoenixUsed) {
    run.phoenixUsed = true; p.hp = 12; say(run, 'Phoenix Feather! You rise at 12 Life.', 'good');
  }
}
export function canPlay(run, cardId) {
  const d = run.duel; return d && !d.over && CARDS[cardId].cost <= d.energy;
}
export function playCard(run, handIndex) {
  const d = run.duel, cardId = d.hand[handIndex], card = CARDS[cardId];
  if (!card || !canPlay(run, cardId)) return false;
  d.hand.splice(handIndex, 1); d.discard.push(cardId); d.energy -= card.cost;
  // combo chain: same court in a row builds a damage bonus the table can see
  d.chain = d.chainSuit === card.suit ? d.chain + 1 : 1; d.chainSuit = card.suit;
  const f = card.fx, e = d.enemy;
  if (f.dmg) {
    let bonus = d.chain > 1 ? (d.chain - 1) * (2 + (has(run, 'comboPlus') ? 2 : 0)) : 0;
    if (!d.firstAttackUsed && has(run, 'firstHit')) bonus += 4;
    d.firstAttackUsed = true;
    for (let h = 0; h < (f.hits || 1); h++) hurtEnemy(run, f.dmg + (h === 0 ? bonus : 0), card.name);
    if (bonus) say(run, `Combo ×${d.chain} ${card.suit}: +${bonus} bonus damage.`, 'good');
  }
  if (f.block) { run.player.block += f.block; say(run, `${card.name}: +${f.block} Block.`, 'good'); }
  if (f.burn) { const b = f.burn + (has(run, 'burnPlus') ? 1 : 0); e.burn += b; say(run, `${card.name}: ${b} Burn applied.`, 'hit'); }
  if (f.weak) { e.weak += f.weak; say(run, `${card.name}: enemy Weak ${e.weak}.`, 'good'); }
  if (f.vuln) { e.vuln += f.vuln; say(run, `${card.name}: enemy Vulnerable ${e.vuln}.`, 'good'); }
  if (f.heal) { run.player.hp = Math.min(run.player.maxHp, run.player.hp + f.heal); say(run, `${card.name}: heal ${f.heal}.`, 'good'); }
  if (f.energy) { d.energy += f.energy; say(run, `${card.name}: +${f.energy} Energy.`, 'good'); }
  if (f.coins) { run.coins += f.coins; say(run, `${card.name}: +${f.coins} coins.`, 'good'); }
  if (f.draw) drawCards(run, f.draw);
  run.lastPlayed = cardId; run.score += 10 + d.chain * 5;
  if (e.hp <= 0) winDuel(run);
  return true;
}
export function endTurn(run) {
  const d = run.duel; if (!d || d.over) return;
  const e = d.enemy, diff = DIFFICULTIES[run.difficulty];
  if (e.burn > 0) { e.hp -= e.burn; say(run, `Burn ticks for ${e.burn}.`, 'hit'); e.burn = Math.max(0, e.burn - 1); }
  if (e.hp <= 0) return winDuel(run);
  const intent = currentIntent(run);
  if (intent.k === 'strike') {
    let amt = Math.round((intent.a + e.surge) * diff.dmgMul);
    if (e.weak > 0) amt = Math.round(amt * 0.7);
    for (let h = 0; h < (intent.hits || 1); h++) hurtPlayer(run, amt, intent.label);
  } else if (intent.k === 'guard') { e.block += intent.a; say(run, `${intent.label}: enemy gains ${intent.a} Block.`, 'foe'); }
  else if (intent.k === 'hex') {
    if (/Burn/.test(intent.label)) { run.player.burn += intent.a; say(run, `${intent.label}: you gain ${intent.a} Burn.`, 'hurt'); }
    else { run.player.weak += intent.a; say(run, `${intent.label}: you gain ${intent.a} Weak.`, 'hurt'); }
  } else if (intent.k === 'surge') { e.surge += intent.a; say(run, `${intent.label}: enemy hits +${intent.a} from now on.`, 'foe'); }
  if (e.weak > 0) e.weak--; if (e.vuln > 0) e.vuln--;
  if (run.player.burn > 0) { run.player.hp -= run.player.burn; say(run, `Your Burn ticks for ${run.player.burn}.`, 'hurt'); run.player.burn--; }
  d.intentIndex++;
  if (run.player.hp <= 0) {
    if (has(run, 'phoenix') && !run.phoenixUsed) { run.phoenixUsed = true; run.player.hp = 12; say(run, 'Phoenix Feather! You rise at 12 Life.', 'good'); }
    else return loseRun(run);
  }
  d.discard.push(...d.hand); d.hand = [];
  beginTurn(run);
}
function winDuel(run) {
  const d = run.duel; d.over = true; run.wins++;
  const purse = d.opp.purse + (has(run, 'pursePlus') ? 25 : 0);
  run.coins += purse; run.score += 500 + run.player.hp * 5;
  if (has(run, 'healAfter')) run.player.hp = Math.min(run.player.maxHp, run.player.hp + 6);
  run.banner = { kind: 'victory', text: `VICTORY — ${d.opp.name} falls! +${purse} coins` };
  say(run, run.banner.text, 'good');
  if (run.ladder >= OPPONENTS.length - 1) { run.screen = 'victory'; return; }
  const shopRelics = RELICS.filter(r => !run.relics.includes(r.id));
  run.reward = {
    purse, draft: draftPool(run.rng, run.deck, 3).map(c => c.id),
    shop: shuffle(run.rng, shopRelics).slice(0, 3).map(r => r.id),
    drafted: false,
  };
  run.screen = 'reward';
}
function loseRun(run) {
  run.duel.over = true; run.screen = 'defeat';
  run.banner = { kind: 'defeat', text: `DEFEAT — ${run.duel.opp.name} keeps the ladder.` };
  say(run, run.banner.text, 'hurt');
}
export function takeDraft(run, cardId) {
  if (!run.reward || run.reward.drafted) return false;
  run.deck.push(cardId); run.reward.drafted = true;
  say(run, `Drafted ${CARDS[cardId].name} into your deck (${run.deck.length} cards).`, 'good');
  return true;
}
export function buyRelic(run, relicId) {
  const relic = RELICS.find(r => r.id === relicId);
  if (!relic || run.relics.includes(relicId) || run.coins < relic.price) return false;
  run.coins -= relic.price; run.relics.push(relicId);
  if (relic.flag === 'maxHp') { run.player.maxHp += 14; run.player.hp += 14; }
  say(run, `Bought ${relic.name} for ${relic.price} coins.`, 'good');
  return true;
}
export function healAtShop(run) {
  if (run.coins < 30 || run.player.hp >= run.player.maxHp) return false;
  run.coins -= 30; run.player.hp = Math.min(run.player.maxHp, run.player.hp + 18);
  say(run, 'Rested at the shrine: +18 Life for 30 coins.', 'good'); return true;
}
export function nextDuel(run) { run.ladder++; startDuel(run); }
export { say, has };
