---
layout: safe-passage
title: Share Media | Safe Passage Heals
permalink: /media/
safe_passage: true
hide_title: true
---

<main id="main-content" class="media-page section-wrap">
  <header class="media-hero">
    <p class="eyebrow"><span aria-hidden="true">✳</span> Share with the community</p>
    <h1 class="media-title">Help us tell the story.</h1>
    <p class="media-intro">Share a photo, video, or article that reflects the work and community of Safe Passage Heals. Submissions are reviewed before publication.</p>
    <a class="button button-primary" href="#media-form">Share your story <span aria-hidden="true">→</span></a>
  </header>

  <section class="media-gallery" aria-labelledby="media-gallery-title">
    <div class="media-gallery-heading">
      <div>
        <p class="eyebrow">From our community</p>
        <h2 id="media-gallery-title" class="media-subtitle">Stories worth sharing</h2>
        <p class="media-review-note">Only approved community submissions appear here.</p>
      </div>
      <div class="media-filters" role="group" aria-label="Filter community media">
        <button type="button" class="media-filter is-active" data-media-filter="all" aria-pressed="true">All</button>
        <button type="button" class="media-filter" data-media-filter="photo" aria-pressed="false">Photos</button>
        <button type="button" class="media-filter" data-media-filter="video" aria-pressed="false">Videos</button>
        <button type="button" class="media-filter" data-media-filter="article" aria-pressed="false">Articles</button>
      </div>
    </div>
    <div id="media-gallery-empty" class="media-gallery-empty" role="status" aria-live="polite">
      <span class="media-empty-mark" aria-hidden="true">✳</span>
      <h3>Our community gallery is getting started</h3>
      <p id="media-gallery-empty-text">There are no approved community submissions to show yet. Share your story and our team will review it before it appears here.</p>
      <a href="#media-form">Share a submission</a>
    </div>
  </section>

  <section class="media-share-grid" aria-labelledby="media-share-title">
    <aside class="media-guidelines">
      <p class="eyebrow">Share with care</p>
      <h2 id="media-share-title" class="media-subtitle">Safety comes first</h2>
      <p>Every submission is reviewed before publication. Review times vary.</p>
      <ul>
        <li>Do not include client names or locations.</li>
        <li>Do not show children's faces or share identifying details.</li>
        <li>Only share photos or videos when everyone shown has given permission.</li>
      </ul>
      <p>If something is published by mistake or needs to be removed, <a href="mailto:contact@safepassageheals.org">contact our team</a>.</p>
    </aside>

    <form id="media-form" class="media-card" novalidate>
      <div class="media-form-heading">
        <h2 class="media-subtitle">Share your story</h2>
        <p>Tell us what you would like the community to see.</p>
      </div>
      <p id="media-capability-note" class="media-capability-note" role="note">
        The current submission service accepts a title and type only. Photos, links, article text, captions, and names are not sent yet. To share the actual media, please <a href="mailto:contact@safepassageheals.org">email our team</a>.
      </p>

      <div class="media-field">
        <label for="media-title">Title <span aria-hidden="true">*</span></label>
        <input id="media-title" name="title" type="text" maxlength="160" placeholder="Add a title for your submission" autocomplete="off" aria-describedby="media-title-error" required>
        <p id="media-title-error" class="media-field-error"></p>
      </div>

      <div class="media-field">
        <label for="media-type">Type <span aria-hidden="true">*</span></label>
        <select id="media-type" name="media_type" aria-describedby="media-type-error" required>
          <option value="">Select a type…</option>
          <option value="Photo">Photo</option>
          <option value="Video">Video</option>
          <option value="Article">Article</option>
        </select>
        <p id="media-type-error" class="media-field-error"></p>
      </div>

      <div class="media-field" data-media-field="Photo" hidden>
        <label for="media-photo">Photo <span aria-hidden="true">*</span></label>
        <input id="media-photo" name="photo" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" aria-describedby="media-photo-help media-photo-error" disabled>
        <p id="media-photo-help" class="media-field-help">Accepted formats: JPG, PNG, or WebP. Maximum file size: 10 MB.</p>
        <p id="media-photo-error" class="media-field-error"></p>
      </div>

      <div class="media-field" data-media-field="Video" hidden>
        <label for="media-video-url">Video link <span aria-hidden="true">*</span></label>
        <input id="media-video-url" name="video_url" type="url" inputmode="url" placeholder="https://youtube.com/… or https://vimeo.com/…" aria-describedby="media-video-help media-video-error" disabled>
        <p id="media-video-help" class="media-field-help">Use a public YouTube or Vimeo link.</p>
        <p id="media-video-error" class="media-field-error"></p>
      </div>

      <div class="media-field" data-media-field="Article" hidden>
        <label for="media-article">Article text <span aria-hidden="true">*</span></label>
        <textarea id="media-article" name="article_text" rows="5" placeholder="Write the article you would like to share" aria-describedby="media-article-error" disabled></textarea>
        <p id="media-article-error" class="media-field-error"></p>
      </div>

      <div class="media-field">
        <label for="media-description">Description or caption <span class="media-optional">(optional)</span></label>
        <textarea id="media-description" name="description" rows="3" placeholder="Add context for the review team" aria-describedby="media-description-help"></textarea>
        <p id="media-description-help" class="media-field-help">Avoid personal or identifying details.</p>
      </div>

      <div class="media-field">
        <label for="media-submitter">Your name or organization <span class="media-optional">(optional)</span></label>
        <input id="media-submitter" name="submitter" type="text" maxlength="120" autocomplete="name" placeholder="Name or organization">
      </div>

      <div class="media-consent-field">
        <label class="media-consent" for="media-consent">
          <input id="media-consent" name="consent" type="checkbox" required aria-describedby="media-consent-error">
          <span>I have permission to share this photo or video, and it doesn't identify a client or show anyone without their consent.</span>
        </label>
        <p id="media-consent-error" class="media-field-error"></p>
      </div>

      <button id="media-submit" type="submit" class="button button-primary" disabled>
        <span id="media-submit-label">Submit for review</span>
        <span id="media-submit-spinner" class="media-spinner" aria-hidden="true" hidden></span>
        <span aria-hidden="true">→</span>
      </button>
      <p id="media-message" class="media-message" role="status" aria-live="polite"></p>
    </form>
  </section>
</main>

<script type="module">
  import { pythonURI, fetchOptions } from '{{ site.baseurl }}/assets/js/api/config.js';

  const API = `${pythonURI}/api/media/submissions`;
  const form = document.getElementById('media-form');
  const titleInput = document.getElementById('media-title');
  const typeSelect = document.getElementById('media-type');
  const submitButton = document.getElementById('media-submit');
  const submitLabel = document.getElementById('media-submit-label');
  const spinner = document.getElementById('media-submit-spinner');
  const message = document.getElementById('media-message');
  const filters = [...document.querySelectorAll('[data-media-filter]')];
  const emptyText = document.getElementById('media-gallery-empty-text');
  const filterLabels = {
    all: 'community submissions',
    photo: 'approved photos',
    video: 'approved videos',
    article: 'approved articles',
  };
  const maxPhotoBytes = 10 * 1024 * 1024;
  const photoTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);
  let isSubmitting = false;

  const activeFields = () => [...form.querySelectorAll('input, select, textarea')]
    .filter(field => !field.disabled);

  function getError(field) {
    if (field.id === 'media-photo') {
      const file = field.files?.[0];
      if (!file) return field.required ? 'Choose a photo to continue.' : '';
      const extensionIsAllowed = /\.(jpe?g|png|webp)$/i.test(file.name);
      if (!photoTypes.has(file.type) && !extensionIsAllowed) return 'Choose a JPG, PNG, or WebP image.';
      if (file.size > maxPhotoBytes) return 'Choose an image smaller than 10 MB.';
    }

    if (field.id === 'media-video-url' && field.value.trim()) {
      try {
        const url = new URL(field.value);
        const host = url.hostname.toLowerCase();
        const isWebUrl = url.protocol === 'https:' || url.protocol === 'http:';
        const isVideoHost = host === 'youtu.be' || host.endsWith('.youtube.com') || host === 'youtube.com' || host === 'vimeo.com' || host.endsWith('.vimeo.com');
        if (!isWebUrl || !isVideoHost) return 'Use a public YouTube or Vimeo link.';
      } catch {
        return 'Enter a valid YouTube or Vimeo link.';
      }
    }

    if (field.validity.valueMissing) {
      return field.type === 'checkbox' ? 'Please confirm you have permission to share this content.' : 'This field is required.';
    }
    if (field.validity.typeMismatch) return 'Enter a valid link.';
    return '';
  }

  function validateField(field) {
    const error = getError(field);
    const errorNode = field.id ? document.getElementById(`${field.id}-error`) : null;
    field.setAttribute('aria-invalid', error ? 'true' : 'false');
    if (errorNode) errorNode.textContent = error;
    return !error;
  }

  function updateSubmitState() {
    const valid = activeFields().every(field => !getError(field));
    submitButton.disabled = isSubmitting || !valid;
  }

  function updateTypeFields() {
    document.querySelectorAll('[data-media-field]').forEach(container => {
      const isActive = container.dataset.mediaField === typeSelect.value;
      container.hidden = !isActive;
      const field = container.querySelector('input, textarea');
      field.disabled = !isActive;
      field.required = isActive;
      if (!isActive) {
        field.removeAttribute('aria-invalid');
        const errorNode = document.getElementById(`${field.id}-error`);
        if (errorNode) errorNode.textContent = '';
      }
    });
    updateSubmitState();
  }

  filters.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.mediaFilter;
      filters.forEach(item => {
        const selected = item === button;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      emptyText.textContent = `There are no ${filterLabels[filter]} to display yet. Share a submission and our team will review it before publication.`;
    });
  });

  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      updateSubmitState();
    });
    field.addEventListener('change', () => {
      if (field === typeSelect) updateTypeFields();
      validateField(field);
      updateSubmitState();
    });
  });

  updateTypeFields();

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const fields = activeFields();
    const firstInvalid = fields.find(field => !validateField(field));
    if (firstInvalid) {
      firstInvalid.focus();
      updateSubmitState();
      return;
    }

    isSubmitting = true;
    updateSubmitState();
    submitButton.setAttribute('aria-busy', 'true');
    submitLabel.textContent = 'Submitting…';
    spinner.hidden = false;
    message.textContent = 'Submitting your title and type for review…';
    message.className = 'media-message';

    try {
      const response = await fetch(API, {
        ...fetchOptions,
        method: 'POST',
        body: JSON.stringify({
          title: titleInput.value.trim(),
          media_type: typeSelect.value,
        }),
      });
      let data = {};
      try {
        data = await response.json();
      } catch (error) {
        if (response.ok) console.error('Media service returned an unreadable response:', error);
      }
      if (!response.ok) throw new Error(`Media service returned ${response.status}`);
      if (!data.accepted) {
        message.textContent = 'We could not submit those details. Please check the form and try again.';
        message.className = 'media-message bad';
        return;
      }

      message.textContent = 'Thanks! Your title and type were submitted. The photo, video, article, and optional details were not sent. Please email our team to share the media itself.';
      message.className = 'media-message ok';
      form.reset();
      updateTypeFields();
      form.querySelectorAll('[aria-invalid="true"]').forEach(field => field.removeAttribute('aria-invalid'));
      form.querySelectorAll('.media-field-error').forEach(error => { error.textContent = ''; });
    } catch (error) {
      console.error('Could not submit media to the review service:', error);
      message.textContent = 'We could not submit your details right now. Please try again later or email our team.';
      message.className = 'media-message bad';
    } finally {
      isSubmitting = false;
      submitButton.removeAttribute('aria-busy');
      submitLabel.textContent = 'Submit for review';
      spinner.hidden = true;
      updateSubmitState();
    }
  });
</script>
