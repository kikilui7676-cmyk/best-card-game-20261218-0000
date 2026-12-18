// render.js — draws every screen of Ember & Tide from engine state: the title with its
// four courts and ladder, the duel table (foe, intent, combo, log, hand), the draft +
// relic shop between duels, and the victory / defeat endings. Pure string templates.
import { CARDS, SUITS, RARITY, CARD_LIST } from './cards.js';
import { OPPONENTS, RELICS, DIFFICULTIES } from './opponents.js';
import { currentIntent, canPlay } from './engine.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function cardHtml(cardId, { mini = false, key = null, playable = true, picked = false, action = '' } = {}) {
  const c = CARDS[cardId], suit = SUITS[c.suit];
  return `<div class="card ${mini ? 'mini' : ''} ${playable ? '' : 'unplayable'} ${picked ? 'picked' : ''}"
    style="--rarity:${RARITY[c.rarity]}" ${action} title="${esc(c.name)} — ${esc(c.text)}">
    <div class="cost">${c.cost}</div>
    <div class="cname">${esc(c.name)}</div>
    <div class="art" style="background:linear-gradient(150deg, ${suit.color}, ${suit.dark})">${c.art}</div>
    <div class="suitline" style="color:${suit.dark}"><span>${suit.glyph} ${c.suit}</span><span>${c.rarity}</span></div>
    <div class="text">${esc(c.text)}</div>
    ${key ? `<span class="keyhint">${key}</span>` : ''}
  </div>`;
}
const statusChips = (block, burn, weak, vuln, surge = 0) => `<div class="statusrow">
  ${block ? `<span class="status block">▦ Block ${block}</span>` : ''}
  ${burn ? `<span class="status burn">♨ Burn ${burn}</span>` : ''}
  ${weak ? `<span class="status weak">↺ Weak ${weak}</span>` : ''}
  ${vuln ? `<span class="status vuln">◎ Vulnerable ${vuln}</span>` : ''}
  ${surge ? `<span class="status burn">✦ Surge +${surge}</span>` : ''}
</div>`;
const hpBar = (hp, max) => `<div class="hpbar"><div class="fill" style="width:${Math.max(0, Math.min(100, hp / max * 100))}%"></div>
  <span>♥ ${Math.max(0, hp)} / ${max}</span></div>`;

function topbar(run, ui) {
  return `<div id="topbar">
    <div class="logo"><b>EMBER</b> &amp; <i>TIDE</i></div>
    <span class="pill">Ladder <b>${Math.min(run.ladder + 1, 8)} / 8</b></span>
    <span class="pill">♥ Life <b>${Math.max(0, run.player.hp)}/${run.player.maxHp}</b></span>
    <span class="pill">◉ Coins <b>${run.coins}</b></span>
    <span class="pill">Deck <b>${run.deck.length}</b> cards</span>
    <span class="pill">Score <b>${run.score}</b></span>
    <div class="spacer"></div>
    <button class="btn small" data-act="help">? Help (H)</button>
    <button class="btn small" data-act="mute">${ui.muted ? '♪ Sound off' : '♪ Sound on'}</button>
    <button class="btn small" data-act="restart">↺ New run</button>
  </div>`;
}
function ladderRail(run) {
  return `<div id="side"><h3>THE ASHEN LADDER</h3>
    ${OPPONENTS.map((o, i) => `<div class="rung ${i === run.ladder ? 'now' : i < run.ladder ? 'done' : ''}">
      <span class="g" style="background:${o.color}">${o.glyph}</span><span>${esc(o.name)}</span><small>♥${o.hp}</small></div>`).join('')}
    <h3 style="margin-top:6px">YOUR RELICS (${run.relics.length})</h3>
    <div id="relics">${run.relics.length
      ? run.relics.map(id => { const r = RELICS.find(x => x.id === id); return `<span class="relic" title="${esc(r.text)}">${r.glyph} ${esc(r.name)}</span>`; }).join('')
      : '<span class="relic">none yet — win a duel</span>'}</div>
    <h3 style="margin-top:6px">CATALOGUE</h3>
    <div style="font-size:13.5px;color:#d9c9a3;line-height:1.5">${CARD_LIST.length} cards · 4 courts<br>${OPPONENTS.length} duelists · ${RELICS.length} relics<br>Seed <b style="color:#ffd98a">${run.seed}</b> · ${DIFFICULTIES[run.difficulty].name}</div>
  </div>`;
}
export function duelHtml(run, ui) {
  const d = run.duel, e = d.enemy, opp = d.opp, intent = currentIntent(run);
  const intentAmt = intent.k === 'strike' ? `${intent.a + e.surge}${intent.hits ? ' ×' + intent.hits : ''} dmg`
    : intent.k === 'guard' ? `+${intent.a} Block` : intent.k === 'surge' ? `hits +${intent.a}` : `${intent.a} stacks`;
  const foeHand = `<div style="display:flex;gap:5px">${'<div class="card mini back" style="width:44px;height:62px;font-size:22px;border-width:2px">✦</div>'.repeat(4)}</div>`;
  return `${topbar(run, ui)}
  <div id="table">${ladderRail(run)}
    <div id="center">
      <div id="foe">
        <div class="portrait" style="background:radial-gradient(circle at 35% 30%, #fff8, ${opp.color} 55%, #221a33)">${opp.glyph}</div>
        <div>
          <div class="name" style="color:${opp.color}">${esc(opp.name)}</div>
          <div class="title">${esc(opp.title)} · signature: ${esc(opp.signature)}</div>
          ${hpBar(e.hp, e.maxHp)}${statusChips(e.block, e.burn, e.weak, e.vuln, e.surge)}
        </div>
        <div>${foeHand}<div style="text-align:center;font-size:12px;color:#d9c9a3;margin-top:3px">foe's hand</div></div>
        <div id="intent"><div class="lbl">⚠ NEXT MOVE — COUNTER IT</div><div class="move">${esc(intent.label)}</div><div class="amt">${intentAmt}</div></div>
      </div>
      <div id="arena">
        <div id="played"><div class="cap">LAST PLAYED</div>
          ${run.lastPlayed ? cardHtml(run.lastPlayed, { mini: true }) : '<div class="card mini back">✦</div>'}</div>
        <div id="combo"><div class="n">×${Math.max(1, d.chain)}</div>
          <div class="t">COMBO CHAIN${d.chainSuit ? ' · ' + SUITS[d.chainSuit].glyph + ' ' + d.chainSuit.toUpperCase() : ''}<br>same court = +bonus dmg</div></div>
        <div id="log">${run.log.slice(0, 6).map(l => `<div class="${l.kind}">${esc(l.text)}</div>`).join('')}</div>
      </div>
      <div id="hero">
        <div class="pile"><span class="n">${d.drawPile.length}</span>draw pile</div>
        <div>
          <div style="font-weight:bold;letter-spacing:2px">YOU — CHALLENGER OF THE FOUR COURTS · TURN ${run.turn}</div>
          ${hpBar(run.player.hp, run.player.maxHp)}
          ${statusChips(run.player.block, run.player.burn, run.player.weak, 0)}
        </div>
        <div id="energy" title="Energy">${Array.from({ length: Math.max(d.maxEnergy, d.energy) }, (_, i) =>
          `<span class="orb ${i < d.energy ? '' : 'spent'}">${i < d.energy ? '◆' : '·'}</span>`).join('')}
          <b style="font-size:19px">${d.energy} energy</b></div>
        <button class="btn" data-act="end" style="font-size:19px;padding:12px 26px">END TURN ⏎</button>
        <div class="pile"><span class="n">${d.discard.length}</span>discard</div>
      </div>
      <div id="hand">${d.hand.map((id, i) => cardHtml(id, { key: i + 1, playable: canPlay(run, id), action: `data-act="play" data-i="${i}"` })).join('')}</div>
    </div>
    ${run.banner && run.screen === 'duel' ? `<div class="banner">${esc(run.banner.text)}</div>` : ''}
  </div>${ui.help ? helpHtml() : ''}`;
}
export function titleHtml(run, ui) {
  return `<div class="overlay"><div class="panel">
    <div class="gametitle"><b>EMBER</b> &amp; <i>TIDE</i></div>
    <div class="subtitle">DUEL OF THE FOUR COURTS</div>
    <p class="tagline">Climb the Ashen Ladder: <b>8 duelists</b>, a <b>${CARD_LIST.length}-card catalogue</b> across four courts,
    draft a card and shop for relics after every win, and read each foe's telegraphed next move to counter it.
    Chain cards of one court for combo damage. Beat <b>THE ASHEN CROWN</b> to take the throne.</p>
    <div class="courts">${Object.values(SUITS).map(s => `<div class="court" style="background:linear-gradient(150deg, ${s.color}, ${s.dark})">
      <div class="g">${s.glyph}</div><div class="n">${s.name}</div><div class="t">${s.tag} · 12 cards</div></div>`).join('')}</div>
    <div class="ladder-row">${OPPONENTS.map((o, i) => `<span class="ladder-chip"><b style="color:${o.color}">${o.glyph} ${esc(o.name)}</b> ♥${o.hp} · ◉${o.purse}</span>`).join('')}</div>
    <div class="diffrow">
      ${Object.entries(DIFFICULTIES).map(([id, d]) => `<button class="diff ${ui.difficulty === id ? 'sel' : ''}" data-act="diff" data-i="${id}">${d.name}<small>${d.blurb}</small></button>`).join('')}
      <label style="font-size:15px">Seed <input class="seed" id="seed" type="number" value="${ui.seed}"></label>
    </div>
    <button class="btn bigbtn" data-act="start">⚔ BEGIN THE CLIMB</button>
    <div class="howto">
      <div><b>Play cards</b> — click a card or press <b>1–9</b>. Energy refills each turn; your hand refills to 5.</div>
      <div><b>Counter the intent</b> — the red panel shows the foe's exact next move. Block big hits, burn guards.</div>
      <div><b>Draft &amp; shop</b> — after each win pick 1 of 3 cards, buy relics, rest. <b>Space</b> ends turn, <b>H</b> help.</div>
    </div>
  </div></div>`;
}
export function rewardHtml(run, ui) {
  const r = run.reward, next = OPPONENTS[run.ladder + 1];
  return `${topbar(run, ui)}<div class="overlay" style="position:relative;flex:1"><div class="panel">
    <div class="endtitle" style="color:#a8e063;font-size:56px">✦ VICTORY ✦</div>
    <p class="tagline">${esc(run.duel.opp.name)} falls. Purse <b>+${r.purse} coins</b> (you hold ◉${run.coins}).
    Draft one card into your deck, then spend coins before facing <b style="color:${next.color}">${next.glyph} ${esc(next.name)}</b> (♥${next.hp}).</p>
    <h3 style="letter-spacing:3px;color:#ffd98a">DRAFT 1 OF 3 ${r.drafted ? '— DONE ✓' : ''}</h3>
    <div class="draftrow">${r.draft.map(id => cardHtml(id, { picked: r.drafted && run.deck[run.deck.length - 1] === id, action: `data-act="draft" data-i="${id}"` })).join('')}</div>
    <h3 style="letter-spacing:3px;color:#ffd98a">RELIC SHOP — ◉${run.coins} COINS</h3>
    <div class="shoprow">
      ${r.shop.map(id => { const x = RELICS.find(y => y.id === id), owned = run.relics.includes(id);
        return `<div class="shopitem"><div class="g">${x.glyph}</div><div class="n">${esc(x.name)}</div><div class="t">${esc(x.text)}</div>
        <button class="btn small" data-act="buy" data-i="${id}" ${owned || run.coins < x.price ? 'disabled' : ''}>${owned ? 'OWNED ✓' : `Buy ◉${x.price}`}</button></div>`; }).join('')}
      <div class="shopitem"><div class="g">☾</div><div class="n">Shrine Rest</div><div class="t">Heal 18 Life. You are at ♥${run.player.hp}/${run.player.maxHp}.</div>
        <button class="btn small" data-act="heal" ${run.coins < 30 || run.player.hp >= run.player.maxHp ? 'disabled' : ''}>Rest ◉30</button></div>
    </div>
    <button class="btn bigbtn" data-act="next">FACE ${esc(next.name.toUpperCase())} →</button>
  </div></div>${ui.help ? helpHtml() : ''}`;
}
export function endHtml(run, ui) {
  const won = run.screen === 'victory';
  return `<div class="overlay"><div class="panel">
    <div style="font-size:90px">${won ? '♛' : '☠'}</div>
    <div class="endtitle" style="color:${won ? '#ffd98a' : '#ff8fa3'}">${won ? 'VICTORY' : 'DEFEAT'}</div>
    <p class="tagline">${won
      ? 'The Ashen Crown is yours. Four courts bow to one duelist — Ember, Tide, Grove and Star in a single hand.'
      : `${esc(run.duel.opp.name)} keeps the ladder at rung ${run.ladder + 1} of 8. “${esc(run.duel.opp.quote.replace(/[“”]/g, ''))}” Draft harder, chain one court, and counter every intent.`}</p>
    <div class="stats">
      <div class="stat"><div class="n">${run.wins} / 8</div><div class="t">DUELISTS BEATEN</div></div>
      <div class="stat"><div class="n">${run.score}</div><div class="t">SCORE</div></div>
      <div class="stat"><div class="n">${run.deck.length}</div><div class="t">CARDS DRAFTED DECK</div></div>
      <div class="stat"><div class="n">${run.relics.length}</div><div class="t">RELICS</div></div>
      <div class="stat"><div class="n">◉${run.coins}</div><div class="t">COINS LEFT</div></div>
    </div>
    <div class="ladder-row">${OPPONENTS.map((o, i) => `<span class="ladder-chip" style="opacity:${i < run.wins ? 1 : .45}"><b style="color:${o.color}">${o.glyph} ${esc(o.name)}</b> ${i < run.wins ? '✓ beaten' : i === run.ladder && !won ? '☠ fell here' : '—'}</span>`).join('')}</div>
    <button class="btn bigbtn" data-act="restart">${won ? '♛ DEFEND THE CROWN — NEW RUN' : '↺ CLIMB AGAIN'}</button>
    <p class="tagline" style="font-size:14px">Seed ${run.seed} · ${DIFFICULTIES[run.difficulty].name} · ${CARD_LIST.length} cards · ${RELICS.length} relics · every run reshuffles the draft</p>
  </div></div>`;
}
export function helpHtml() {
  return `<div id="help"><h3>HOW TO DUEL</h3>
    <b>Goal:</b> beat all 8 duelists; your Life and deck carry between fights.<br>
    <b>Turn:</b> 3 Energy, hand refills to 5. Click a card or press <b>1–9</b>; <b>Space/Enter</b> ends the turn.<br>
    <b>Intent:</b> the red panel is the foe's exact next move — Block strikes, race guards, cleanse nothing: Burn ticks every turn.<br>
    <b>Combo:</b> chain one court (◆●▲✦) for +2, +4… bonus damage.<br>
    <b>Status:</b> Burn = damage each turn · Weak = hits 30% softer · Vulnerable = takes 50% more · Block absorbs first.<br>
    <b>Between duels:</b> draft 1 of 3 cards, buy relics, rest at the shrine. <b>H</b> closes this.</div>`;
}
export function renderApp(run, ui) {
  if (run.screen === 'title') return titleHtml(run, ui);
  if (run.screen === 'reward') return rewardHtml(run, ui);
  if (run.screen === 'victory' || run.screen === 'defeat') return endHtml(run, ui);
  return duelHtml(run, ui);
}
