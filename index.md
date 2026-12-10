---
layout: safe-passage
title: Safe Passage Heals | A safe way forward
description: For 25 years, Safe Passage Heals has helped women and children escape abuse and rebuild their lives.
permalink: /
safe_passage: true
safe_passage_home: true
hide_title: true
---

<main id="main-content" class="safe-passage-home">
  <div class="ocs__container">
    <div class="ocs__card">
      <section class="home-introduction" aria-labelledby="home-title">
        <div class="home-introduction__layout">
          <img class="home-introduction__image" src="{{ '/images/sph/Conseling.png' | relative_url }}" alt="" width="300" height="200">
          <img class="home-introduction__image" src="{{ '/images/sph/children.png' | relative_url }}" alt="" width="300" height="200">
          <div class="home-introduction__text">
            <p class="eyebrow">Safe Passage Heals · Since 2000</p>
            <h1 id="home-title">Help a survivor take the first step to a new life.</h1>
            <p>For 25 years, Safe Passage Heals has helped women and children escape abuse and rebuild their lives.</p>
          </div>
        </div>
      </section>

      <section class="home-navigation" aria-labelledby="home-navigation-title">
        <h2 id="home-navigation-title">Explore Safe Passage Heals</h2>
        <nav class="ocs__grid ocs__grid--card cols-3" aria-label="Explore Safe Passage Heals">
          {% for item in site.safe_passage.navigation %}
          <a class="ocs__grid-cell" href="{% if item.url contains '://' or item.url contains 'mailto:' or item.url contains 'tel:' %}{{ item.url | escape }}{% else %}{{ item.url | relative_url }}{% endif %}"{% if item.url contains '://' %} target="_blank" rel="noopener noreferrer"{% endif %}>
            <h3>{{ item.label | escape }}</h3>
            <p>{{ item.description | escape }}</p>
            <span aria-hidden="true">→</span>
          </a>
          {% endfor %}
        </nav>
      </section>
    </div>
  </div>
</main>