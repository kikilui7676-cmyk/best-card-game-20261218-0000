// main.js — input wiring for Ember & Tide: mouse clicks, number-key card play,
// Space to end the turn, H for help, difficulty/seed picks, and the shot staging hook.
import { newRun, startDuel, playCard, endTurn, takeDraft, buyRelic, healAtShop, nextDuel } from './engine.js';
import { renderApp } from './render.js';
import { stagedRun } from './shots.js';
import { sfx, setMuted, isMuted } from './audio.js';
import { CARDS } from './cards.js';

const app = document.getElementById('app');
const status = document.getElementById('status');
const params = new URLSearchParams(location.search);
const ui = { help: false, muted: false, difficulty: 'duelist', seed: Number(params.get('seed')) || 7 };
let run = params.get('shot') ? stagedRun(params.get('shot'), ui.seed) : newRun({ seed: ui.seed });

function draw() {
  app.innerHTML = renderApp(run, ui);
  const d = run.duel;
  status.textContent = run.screen === 'duel' && d
    ? `Turn ${run.turn}. You ${run.player.hp} life, ${d.energy} energy, hand ${d.hand.map(id => CARDS[id].name).join(', ')}. ${d.opp.name} ${d.enemy.hp} life.`
    : `Ember and Tide, ${run.screen} screen. Ladder ${run.ladder + 1} of 8, score ${run.score}.`;
}
function freshRun() {
  const seedEl = document.getElementById('seed');
  if (seedEl) ui.seed = Number(seedEl.value) || ui.seed;
  run = newRun({ seed: ui.seed, difficulty: ui.difficulty });
}
app.addEventListener('click', ev => {
  const el = ev.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act, i = el.dataset.i;
  if (act === 'start') { freshRun(); startDuel(run); sfx.win(); }
  else if (act === 'restart') { freshRun(); sfx.click(); }
  else if (act === 'diff') { ui.difficulty = i; sfx.click(); }
  else if (act === 'help') { ui.help = !ui.help; sfx.click(); }
  else if (act === 'mute') { ui.muted = !ui.muted; setMuted(ui.muted); }
  else if (act === 'play') {
    const id = run.duel.hand[Number(i)];
    if (playCard(run, Number(i))) {
      if (CARDS[id].fx.dmg) sfx.hit(); else if (CARDS[id].fx.block) sfx.guard(); else sfx.play();
      if (run.screen === 'reward' || run.screen === 'victory') sfx.win();
    }
  }
  else if (act === 'end') { const hp = run.player.hp; endTurn(run);
    if (run.screen === 'defeat') sfx.lose(); else if (run.player.hp < hp) sfx.hurt(); else sfx.draw(); }
  else if (act === 'draft') { if (takeDraft(run, i)) sfx.coin(); }
  else if (act === 'buy') { if (buyRelic(run, i)) sfx.coin(); }
  else if (act === 'heal') { if (healAtShop(run)) sfx.guard(); }
  else if (act === 'next') { nextDuel(run); sfx.play(); }
  draw();
});
window.addEventListener('keydown', ev => {
  if (ev.target.tagName === 'INPUT') return;
  const k = ev.key.toLowerCase();
  if (k === 'h') { ui.help = !ui.help; draw(); return; }
  if (run.screen === 'title' && (k === 'enter' || k === ' ')) { freshRun(); startDuel(run); draw(); return; }
  if (run.screen !== 'duel') return;
  if (k >= '1' && k <= '9') {
    const idx = Number(k) - 1, id = run.duel.hand[idx];
    if (id && playCard(run, idx)) { CARDS[id].fx.dmg ? sfx.hit() : sfx.play(); draw(); }
  } else if (k === ' ' || k === 'enter') { ev.preventDefault(); endTurn(run);
    if (run.screen === 'defeat') sfx.lose(); draw(); }
});
draw();
