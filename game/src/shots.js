// shots.js — deterministic staged states for screenshots (?shot=table|title|draft|defeat).
// Each shot is the real game, driven through its own engine to a rich mid-run moment:
// the cover shows a late-ladder duel table, then title, draft+shop, and the defeat end.
import { newRun, startDuel, playCard, endTurn, say } from './engine.js';

export function stagedRun(shot, seed) {
  const run = newRun({ seed, difficulty: 'duelist' });
  if (shot === 'title') return run;
  // a believable mid-run: four rungs climbed, deck drafted up, two relics owned
  run.ladder = 4; run.wins = 4; run.coins = 132; run.score = 2840;
  run.deck.push('wildfire', 'riptide', 'old-oak', 'constellation', 'pyre-oath', 'moon-tide');
  run.relics = ['ember-heart', 'tide-pearl'];
  run.player.hp = 47;
  startDuel(run); // Kael the Furnace
  // play a real opening: burn, guard, draw — leaving a full readable hand on the table
  const play = id => { const i = run.duel.hand.indexOf(id); if (i >= 0) playCard(run, i); };
  run.duel.hand = ['wildfire', 'flame-ward', 'tide-slap', 'solar-lance', 'bark-wall', 'star-dart'];
  run.duel.energy = 3;
  play('wildfire'); play('flame-ward');
  run.duel.enemy.hp -= 9; run.duel.enemy.burn += 2; run.duel.enemy.vuln = 1;
  run.duel.intentIndex = 2; // Twin Torches ×2 telegraphed
  run.player.block = 6; run.turn = 3;
  say(run, 'Combo ×2 ember: the Furnace is burning.', 'good');
  if (shot === 'table') {
    run.duel.hand = ['solar-lance', 'riptide', 'bark-wall', 'constellation', 'crown-of-ash', 'moon-tide'];
    run.duel.energy = 3; run.lastPlayed = 'wildfire';
    return run;
  }
  if (shot === 'draft') {
    run.duel.enemy.hp = 1; run.duel.energy = 3;
    run.duel.hand = ['solar-lance', 'riptide', 'bark-wall', 'constellation', 'moon-tide'];
    playCard(run, 0); // Solar Lance lands the killing blow, engine opens the reward
    if (run.screen !== 'reward') { // hand may have lacked a playable card; force via engine state
      run.screen = 'reward';
      run.reward = { purse: 90, draft: ['crown-of-ash', 'leviathan', 'throne-of-stars'], shop: ['glass-crown', 'phoenix-feather', 'mirror-shard'], drafted: false };
    } else {
      run.reward.draft = ['crown-of-ash', 'leviathan', 'throne-of-stars'];
      run.reward.shop = ['glass-crown', 'phoenix-feather', 'mirror-shard'];
    }
    run.coins = 222; run.player.hp = 41;
    return run;
  }
  if (shot === 'defeat') {
    run.ladder = 7; run.wins = 7; run.score = 5210; run.coins = 64;
    run.deck.push('crown-of-ash', 'supernova', 'world-tree');
    run.relics = ['ember-heart', 'tide-pearl', 'glass-crown', 'phoenix-feather'];
    run.phoenixUsed = true; run.player.hp = 9;
    startDuel(run); // THE ASHEN CROWN
    run.duel.hand = ['cinder-jab', 'foam-shield', 'star-dart', 'seedling', 'omen'];
    endTurn(run); endTurn(run);
    if (run.screen !== 'defeat') { run.player.hp = 0; run.screen = 'defeat'; run.duel.over = true; }
    return run;
  }
  return run;
}
