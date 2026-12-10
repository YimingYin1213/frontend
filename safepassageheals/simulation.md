---
layout: safe-passage
title: Path to Recovery | Safe Passage Heals
permalink: /simulation/
safe_passage: true
safe_passage_simulation: true
hide_title: true
---

<main id="main-content" class="sim-page section-wrap">
  <section class="sim-game-section" aria-labelledby="sim-game-title">
    <p class="eyebrow">Path to recovery</p>
    <h1 id="sim-game-title" class="sim-title">An optional space to explore at your own pace.</h1>
    <p id="sim-game-note" class="sim-game-note">Use the arrow keys or WASD, or the on-screen touch controls on a mobile device. You can pause, stop, or skip the activity at any time.</p>
    <aside class="sim-support-note" aria-labelledby="sim-support-title">
      <h2 id="sim-support-title">This activity is not professional support.</h2>
      <p>It is an optional interactive scene, separate from counseling and crisis services. If you need support, explore the <a href="{{ '/services/' | relative_url }}">services offered by Safe Passage Heals</a> or call the <a href="tel:18007997233">National Domestic Violence Hotline at 1-800-799-SAFE (7233)</a>.</p>
    </aside>
    <nav class="sim-page-actions" aria-label="Path to recovery options">
      <a href="{{ '/services/' | relative_url }}">Skip activity and view services</a>
      <a href="{{ '/' | relative_url }}">Exit to home</a>
    </nav>
    {% capture sim_challenge %}Explore the scene using the arrow keys or WASD. Take your time; this is a quiet practice space.{% endcapture %}
    {% capture sim_game_code %}
import GameControl from '/assets/js/GameEnginev1/essentials/GameControl.js';
import GameLevelBasic from '/assets/js/GameEnginev1/GameLevelBasic.js';
export const gameLevelClasses = [GameLevelBasic];
export { GameControl };
    {% endcapture %}
    {% include runners/game.html runner_id="support-simulation-game" challenge=sim_challenge code=sim_game_code height="300px" hide_edit="true" %}
  </section>

</main>
