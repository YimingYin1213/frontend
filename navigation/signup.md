---
layout: safe-passage
title: Create an Account | Safe Passage Heals
permalink: /signup
search_exclude: true
safe_passage: true
safe_passage_auth: true
hide_title: true
---

<main class="auth-main" id="main-content">
  <div class="auth-intro">
    <p class="eyebrow">Create an account</p>
    <h1>Take the next <em>step.</em></h1>
    <p>Complete each field to create your account.</p>
  </div>
  <section class="auth-card standalone-signup-card" aria-labelledby="signupTitle">
    <div class="card-heading">
      <div>
        <h2 id="signupTitle">Create your account</h2>
        <p>Complete each field to get started.</p>
      </div>
    </div>
    <form id="signupForm" onsubmit="signup(); return false;">
      <div class="form-group">
        <label for="name">Name</label>
        <input type="text" name="name" id="name" autocomplete="name" required>
      </div>
      <div class="form-group">
        <label for="signupUid">Username</label>
        <input type="text" name="signupUid" id="signupUid" autocomplete="username" required>
      </div>
      <div class="form-group">
        <label for="sid">Student ID</label>
        <input type="text" name="sid" id="sid" autocomplete="off" required>
      </div>
      <div class="form-group">
        <label for="email">Email</label>
        <input type="email" name="email" id="email" autocomplete="email" required>
      </div>
      <div class="form-group">
        <label for="signupPassword">Password</label>
        <div class="password-input-wrap">
          <input type="password" name="signupPassword" id="signupPassword" autocomplete="new-password" required>
          <button class="password-toggle" type="button" data-target="signupPassword" aria-controls="signupPassword" aria-pressed="false">Show</button>
        </div>
      </div>
      <button type="submit" class="safe-passage-submit">Create account <span aria-hidden="true">→</span></button>
      <p id="signupMessage" class="form-message signup-message" role="status" aria-live="polite"></p>
    </form>
    <p class="standalone-signup-login">Already have an account? <a href="{{ '/login' | relative_url }}">Sign in</a></p>
  </section>
</main>

<script type="module">
  import { pythonURI, fetchOptions } from '{{ site.baseurl }}/assets/js/api/config.js';

  document.querySelectorAll('.password-toggle').forEach(button => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.target);
      const showPassword = input.type === 'password';
      input.type = showPassword ? 'text' : 'password';
      button.textContent = showPassword ? 'Hide' : 'Show';
      button.setAttribute('aria-pressed', String(showPassword));
    });
  });

  window.signup = async function() {
    const form = document.getElementById('signupForm');
    const signupButton = form.querySelector('button[type="submit"]');
    const signupMessage = document.getElementById('signupMessage');
    const signupData = {
      uid: document.getElementById('signupUid').value,
      sid: document.getElementById('sid').value,
      email: document.getElementById('email').value,
      name: document.getElementById('name').value,
      password: document.getElementById('signupPassword').value,
      kasmServerNeeded: false,
      kasm_server_needed: false,
    };

    signupButton.disabled = true;
    signupMessage.classList.remove('error');
    signupMessage.textContent = 'Creating your account…';
    try {
      const response = await fetch(`${pythonURI}/api/user`, {
        ...fetchOptions,
        method: 'POST',
        body: JSON.stringify(signupData),
      });
      const raw = await response.text();
      let data;
      try {
        data = raw ? JSON.parse(raw) : {};
      } catch (_) {
        data = { message: raw };
      }

      if (!response.ok || data.success === false) {
        throw new Error(data.message || raw || `Signup failed (${response.status})`);
      }
      signupMessage.textContent = 'Sign up successful. You can now sign in.';
    } catch (error) {
      console.error('Signup failed:', error);
      signupMessage.textContent = `Sign up failed: ${error.message}`;
      signupMessage.classList.add('error');
      signupButton.disabled = false;
    }
  };
</script>
