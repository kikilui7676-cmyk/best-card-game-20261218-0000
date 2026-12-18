# best-card-game-20261218-0000

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/kikilui7676-cmyk/best-card-game-20261218-0000/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/kikilui7676-cmyk/best-card-game-20261218-0000/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**Ember & Tide — Duel of the Four Courts.** A complete original card-duel ladder game that plays offline in a desktop browser from static files (keyboard + mouse, no network).

Climb the Ashen Ladder against **8 duelists** with distinct personalities, signatures and telegraphed intent patterns you can read and counter. Build your deck from a **48-card catalogue** across four colour-and-shape-coded courts — Ember ◆ (burn & burst), Tide ● (draw & flow), Grove ▲ (guard & growth), Star ✦ (fate & combos) — drafting 1 of 3 cards and shopping among **12 relics** after every win. Chain cards of one court for combo damage, manage Energy, Block, Burn, Weak and Vulnerable, rest at the shrine, and face THE ASHEN CROWN. Three difficulties, seedable runs, synthesized sound, title / duel table / draft+shop / victory / defeat screens.

Controls: click a card or press 1–9 · Space/Enter ends the turn · H help. Source is split by job: `game/src/cards.js` (catalogue), `opponents.js` (ladder + relics), `engine.js` (rules), `render.js` (screens), `audio.js` (synth), `main.js` (input), `shots.js` (staged screenshot states).

## Run it

```sh
node serve.ts   # then open http://localhost:8080
# hand-in check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=0t0z75sa&utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
