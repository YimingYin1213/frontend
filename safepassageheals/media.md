---
layout: safe-passage
title: Share Media | Safe Passage Heals
permalink: /media/
safe_passage: true
hide_title: true
---

<!-- Media types, pending submissions, and review results are loaded from the service. -->
<main id="main-content" class="media-page section-wrap">
  <p class="eyebrow"><span aria-hidden="true">✳</span> Share with the community</p>
  <h1 class="media-title">Share a story with the community.</h1>
  <p class="media-intro">Submit a media title and type for review by the Safe Passage Heals team.</p>
  <p id="media-submission-note" class="media-capability-note">The connected submission service currently collects a title and media type; it does not upload the media file itself.</p>

  <form id="media-form" class="media-card">
    <div class="media-field">
      <label for="media-title">Title</label>
      <input id="media-title" type="text" placeholder="Add a title for your submission" autocomplete="off" aria-describedby="media-submission-note" required>
    </div>
    <div class="media-field">
      <label for="media-type">Type</label>
      <select id="media-type" required disabled>
        <option value="">Loading media types…</option>
      </select>
    </div>
    <button type="submit" class="button button-primary" disabled>Submit for review <span aria-hidden="true">→</span></button>
    <p id="media-message" class="media-message" role="status" aria-live="polite"></p>
  </form>

  <div class="media-review-heading">
    <div>
      <h2 class="media-subtitle">Pending review</h2>
      <p class="media-review-note">Items shown here have not yet been reviewed. The connected service does not currently return approved or rejected submissions.</p>
    </div>
    <span class="media-status-badge">Pending</span>
  </div>
  <ul id="media-pending" class="media-pending"><li>Loading…</li></ul>
</main>

<script type="module">
  import { pythonURI, fetchOptions } from '{{ site.baseurl }}/assets/js/api/config.js';

  const API = `${pythonURI}/api/media/submissions`;
  const form = document.getElementById('media-form');
  const titleInput = document.getElementById('media-title');
  const typeSelect = document.getElementById('media-type');
  const message = document.getElementById('media-message');
  const pendingList = document.getElementById('media-pending');

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function showPending(items) {
    if (items.length === 0) {
      pendingList.replaceChildren(el('li', 'Nothing waiting for review.'));
      return;
    }
    pendingList.replaceChildren(...items.map(item => {
      const li = el('li');
      li.append(
        el('span', item.title, 'media-submission-title'),
        el('span', item.media_type, 'media-tag'),
        el('span', 'Pending review', 'media-status-badge')
      );
      return li;
    }));
  }

  async function load() {
    try {
      const res = await fetch(API, fetchOptions);
      if (!res.ok) throw new Error(`Media service returned ${res.status}`);
      const data = await res.json();
      if (!Array.isArray(data.allowed_types) || !Array.isArray(data.pending)) {
        throw new Error('The media service returned an unexpected response.');
      }
      typeSelect.replaceChildren(...data.allowed_types.map(t => {
        const opt = el('option', t);
        opt.value = t;
        return opt;
      }));
      showPending(data.pending);
      typeSelect.disabled = data.allowed_types.length === 0;
      form.querySelector('button[type="submit"]').disabled = data.allowed_types.length === 0;
      if (data.allowed_types.length === 0) {
        typeSelect.replaceChildren(el('option', 'No media types are currently available.'));
        typeSelect.value = '';
        message.textContent = 'Submissions are temporarily unavailable. Please check back soon.';
        message.className = 'media-message bad';
      }
    } catch (err) {
      console.error('Could not load media submissions:', err);
      typeSelect.replaceChildren(el('option', 'Media types are unavailable.'));
      typeSelect.disabled = true;
      form.querySelector('button[type="submit"]').disabled = true;
      pendingList.replaceChildren(el('li', 'Pending submissions are temporarily unavailable. Please check back soon.'));
      message.textContent = 'The submission service is temporarily unavailable. Please try again later.';
      message.className = 'media-message bad';
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    message.textContent = 'Submitting for review…';
    message.className = 'media-message';
    try {
      const res = await fetch(API, {
        ...fetchOptions,
        method: 'POST',
        body: JSON.stringify({ title: titleInput.value, media_type: typeSelect.value }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || `Media service returned ${res.status}`);
      message.textContent = data.result || (data.accepted ? 'Submission received for review.' : 'The submission could not be accepted.');
      message.className = `media-message ${data.accepted ? 'ok' : 'bad'}`;
      if (data.accepted) {
        titleInput.value = '';
        await load();
      }
    } catch (err) {
      console.error('Could not submit media:', err);
      message.textContent = `Submission failed: ${err.message}`;
      message.className = 'media-message bad';
    } finally {
      submitButton.disabled = typeSelect.disabled;
    }
  });

  load();
</script>
