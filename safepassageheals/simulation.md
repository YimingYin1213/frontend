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
    <form class="sim-age-survey" data-age-survey aria-labelledby="sim-age-title">
      <fieldset>
        <legend id="sim-age-title">What is your age group?</legend>
        <p>Select an age group to start its activity.</p>
        <div class="sim-age-options">
          <label><input type="radio" name="age-group" value="0-13" checked> 0–13</label>
          <label><input type="radio" name="age-group" value="14-18"> 14–18</label>
          <label><input type="radio" name="age-group" value="18+"> 18+</label>
        </div>
      </fieldset>
    </form>
    <p id="sim-age-status" class="sim-age-status" role="status">Showing the activity for ages 0–13.</p>
    <p id="sim-game-note" class="sim-game-note">Use the arrow keys or WASD, or the on-screen touch controls on a mobile device. You can pause, stop, or skip the activity at any time.</p>
    <aside class="sim-support-note" aria-labelledby="sim-support-title">
      <h2 id="sim-support-title">This activity is not professional support.</h2>
      <p>It is an optional interactive scene, separate from counseling and crisis services. If you need support, explore the <a href="{{ '/services/' | relative_url }}">services offered by Safe Passage Heals</a> or call the <a href="tel:18007997233">National Domestic Violence Hotline at 1-800-799-SAFE (7233)</a>.</p>
    </aside>
    <nav class="sim-page-actions" aria-label="Path to recovery options">
      <a href="{{ '/services/' | relative_url }}">Skip activity and view services</a>
      <a href="{{ '/' | relative_url }}">Exit to home</a>
    </nav>
    {% capture sim_game_code_0_13 %}
import GameControl from '/assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameLevelBuilder from '/assets/js/sph-kids-meadow.js';
export const gameLevelClasses = [GameLevelBuilder];
export { GameControl };
    {% endcapture %}
    {% capture sim_game_code_14_18 %}
import GameControl from '/assets/js/GameEnginev1/essentials/GameControl.js';
import GameLevelBasicWater from '/assets/js/GameEnginev1/GameLevelBasicWater.js';
export const gameLevelClasses = [GameLevelBasicWater];
export { GameControl };
    {% endcapture %}
    {% capture sim_game_code_18_plus %}
import GameControl from '/assets/js/GameEnginev1/essentials/GameControl.js';
import GameLevelSquares from '/assets/js/GameEnginev1/GameLevelSquares.js';
export const gameLevelClasses = [GameLevelSquares];
export { GameControl };
    {% endcapture %}
    <div class="sim-game-panel" data-game-age="0-13" hidden>
      <h2>Welcome Meadow · Ages 0–13</h2>
      {% capture sim_challenge_0_13 %}Explore Welcome Meadow with the arrow keys or WASD. Walk up to Kirby or the questboard and press E to interact. Click anywhere to continue dialogue.{% endcapture %}
      {% include runners/game.html runner_id="support-simulation-game-0-13" challenge=sim_challenge_0_13 code=sim_game_code_0_13 height="500px" hide_edit="true" %}
    </div>
    <div class="sim-game-panel" data-game-age="14-18" hidden>
      <h2>Placeholder activity for ages 14–18</h2>
      {% capture sim_challenge_14_18 %}Ages 14–18 placeholder: explore the underwater scene using the arrow keys or WASD.{% endcapture %}
      {% include runners/game.html runner_id="support-simulation-game-14-18" challenge=sim_challenge_14_18 code=sim_game_code_14_18 height="300px" hide_edit="true" %}
    </div>
    <div class="sim-game-panel" data-game-age="18+" hidden>
      <h2>Placeholder activity for ages 18+</h2>
      {% capture sim_challenge_18_plus %}Ages 18+ placeholder: explore the geometric sandbox using the arrow keys or WASD.{% endcapture %}
      {% include runners/game.html runner_id="support-simulation-game-18-plus" challenge=sim_challenge_18_plus code=sim_game_code_18_plus height="300px" hide_edit="true" %}
    </div>
  </section>

</main>
