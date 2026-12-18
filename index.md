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
        <img class="home-introduction__banner" src="{{ '/images/sph/sd-grads.webp' | relative_url }}" alt="">
        <div class="home-introduction__text">
          <p class="home-introduction__eyebrow"><span class="home-introduction__word">Did</span> <span class="home-introduction__word">you</span> <span class="home-introduction__word">know?</span></p>
          <h1 id="home-title">
            <span class="home-introduction__word">The</span> <span class="home-introduction__word">FBI</span>
            <span class="home-introduction__word">ranked</span> <span class="home-introduction__word">San</span>
            <span class="home-introduction__word">Diego</span> <span class="home-introduction__word">as</span>
            <span class="home-introduction__word">a</span> <span class="home-introduction__word"><strong>hotspot</strong></span>
            <span class="home-introduction__word">for</span> <span class="home-introduction__word">trafficking</span>
            <span class="home-introduction__word">women</span> <span class="home-introduction__word">and</span>
            <span class="home-introduction__word">children.</span>
          </h1>
        </div>

        <section class="home-navigation" aria-labelledby="home-navigation-title">
          <h2 id="home-navigation-title">Explore Safe Passage Heals</h2>
          <nav class="ocs__grid ocs__grid--card cols-3" aria-label="Explore Safe Passage Heals">
            {% for item in site.safe_passage.navigation %}
            <a class="ocs__grid-cell" href="{% if item.url contains '://' or item.url contains 'mailto:' or item.url contains 'tel:' %}{{ item.url | escape }}{% else %}{{ item.url | relative_url }}{% endif %}"{% if item.url contains '://' %} target="_blank" rel="noopener noreferrer"{% endif %}>
              <h3><span>{{ item.label | escape }}</span><span aria-hidden="true">→</span></h3>
              <p>{{ item.description | escape }}</p>
            </a>
            {% endfor %}
          </nav>
        </section>
      </section>
      <script>
        (() => {
          const section = document.querySelector('.home-navigation');
          const revealCards = () => section.classList.add('home-navigation--revealed');
          if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
              if (!entries.some((entry) => entry.isIntersecting)) return;
              observer.disconnect();
              revealCards();
            }, { threshold: 0.2 });
            observer.observe(section);
          } else {
            revealCards();
          }
        })();
      </script>
    </div>
  </div>
</main>