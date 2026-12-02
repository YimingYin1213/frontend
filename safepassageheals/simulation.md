---
layout: safe-passage
title: Support Simulation | Safe Passage Heals
permalink: /simulation/
safe_passage: true
safe_passage_simulation: true
hide_title: true
---

<main id="main-content" class="sim-page section-wrap">
  <section class="sim-game-section" aria-labelledby="sim-game-title">
    <p class="eyebrow">A calm practice space</p>
    <h1 id="sim-game-title" class="sim-title">Move through the scene at your own pace.</h1>
    <p class="sim-game-note">Use the arrow keys or WASD to explore. This optional game is separate from the support questions below.</p>
    {% capture sim_challenge %}Explore the scene using the arrow keys or WASD. Take your time; this is a quiet practice space.{% endcapture %}
    {% capture sim_game_code %}
import GameControl from '/assets/js/GameEnginev1/essentials/GameControl.js';
import GameLevelBasic from '/assets/js/GameEnginev1/GameLevelBasic.js';
export const gameLevelClasses = [GameLevelBasic];
export { GameControl };
    {% endcapture %}
    {% include runners/game.html runner_id="support-simulation-game" challenge=sim_challenge code=sim_game_code height="300px" %}
  </section>

</main>

<style>
  .sim-page { max-width: 760px; padding: 40px 0 72px; }
  .sim-title { font-family: var(--serif); font-weight: 500; font-size: clamp(30px, 4vw, 42px);
               letter-spacing: -1px; line-height: 1.15; margin: 0 0 12px; }
</style>
