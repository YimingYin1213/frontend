---
layout: safe-passage
title: Login
permalink: /login
search_exclude: true
show_reading_time: false
safe_passage: true
safe_passage_auth: true
hide_title: true
---
<main class="auth-main" id="main-content">
    <div class="auth-intro">
        <p class="eyebrow">A calm place to begin again</p>
        <h1>Welcome to your <em>next step.</em></h1>
        <p>Sign in to continue, or create an account to get started with Safe Passage Heals.</p>
    </div>
    <div class="auth-columns">
        <section class="auth-card auth-login-card" aria-labelledby="pythonTitle">
            <div class="card-heading"><div><h2 id="pythonTitle">Welcome back</h2><p>We’re glad you’re here. Sign in to continue.</p></div><span class="card-icon" aria-hidden="true">♡</span></div>
            <form id="pythonForm" onsubmit="loginBoth(); return false;">
                <div class="form-group"><label for="uid">Username</label><input type="text" id="uid" name="uid" placeholder="Enter your username" autocomplete="username" required></div>
                <div class="form-group">
                    <label for="password">Password</label>
                    <div class="password-input-wrap">
                        <input type="password" id="password" name="password" placeholder="Enter your password" autocomplete="current-password" required>
                        <button class="password-toggle" type="button" data-target="password" aria-controls="password" aria-pressed="false">Show</button>
                    </div>
                </div>
                <button type="submit" class="safe-passage-submit">Sign in <span aria-hidden="true">→</span></button>
                <p id="message" class="form-message" role="status" aria-live="polite"></p>
            </form>
            <div class="security-note"><span aria-hidden="true">✳</span>Your information is used to support your account and program experience.</div>
        </section>
        <section class="auth-card auth-signup-card" aria-labelledby="signupTitle">
            <div class="card-heading"><div><h2 id="signupTitle">Start your journey</h2><p>Create an account to get connected.</p></div><span class="card-icon" aria-hidden="true">✦</span></div>
            <form id="signupForm" onsubmit="signup(); return false;">
                <div class="form-grid">
                    <div class="form-group"><label for="name">Name</label><input type="text" id="name" name="name" placeholder="Your name" autocomplete="name" required></div>
                    <div class="form-group"><label for="signupUid">Username</label><input type="text" id="signupUid" name="signupUid" placeholder="Choose a username" autocomplete="username" required></div>
                    <div class="form-group"><label for="signupEmail">Email</label><input type="email" id="signupEmail" name="signupEmail" placeholder="you@example.com" autocomplete="email" required></div>
                </div>
                <div class="form-group">
                    <label for="signupPassword">Create password</label>
                    <div class="password-input-wrap">
                        <input type="password" id="signupPassword" name="signupPassword" placeholder="Create a password" autocomplete="new-password" required>
                        <button class="password-toggle" type="button" data-target="signupPassword" aria-controls="signupPassword" aria-pressed="false">Show</button>
                    </div>
                </div>
                <button type="submit" class="safe-passage-submit">Create account <span aria-hidden="true">→</span></button>
                <p id="signupMessage" class="form-message signup-message" role="status" aria-live="polite"></p>
            </form>
            <p class="standalone-signup-login">Need to provide a Student ID? <a href="{{ '/signup' | relative_url }}">Use the full registration form</a>.</p>
        </section>
    </div>
</main>
<script type="module">
    import { pythonURI, fetchOptions } from '{{site.baseurl}}/assets/js/api/config.js';

    document.querySelectorAll('.password-toggle').forEach(button => {
        button.addEventListener('click', () => {
            const input = document.getElementById(button.dataset.target);
            const showPassword = input.type === 'password';
            input.type = showPassword ? 'text' : 'password';
            button.textContent = showPassword ? 'Hide' : 'Show';
            button.setAttribute('aria-pressed', String(showPassword));
        });
    });

    window.loginBoth = async function () {
        const loginButton = document.querySelector('.auth-login-card button[type="submit"]');
        const loginMessage = document.getElementById('message');
        loginButton.disabled = true;
        loginMessage.textContent = 'Signing in…';
        try {
            const response = await fetch(`${pythonURI}/api/authenticate`, {
                ...fetchOptions,
                method: 'POST',
                body: JSON.stringify({
                    uid: document.getElementById('uid').value,
                    password: document.getElementById('password').value,
                }),
            });
            if (!response.ok) throw new Error(`Authentication failed (${response.status})`);

            const identityResponse = await fetch(`${pythonURI}/api/id`, fetchOptions);
            if (!identityResponse.ok) throw new Error(`Authentication check failed (${identityResponse.status})`);
            await identityResponse.json();
            window.location.href = '{{site.baseurl}}/profile';
        } catch (error) {
            console.error('Sign in failed:', error);
            loginMessage.textContent = `Sign in failed: ${error.message}`;
            loginButton.disabled = false;
        }
    };

    window.signup = async function () {
        const signupButton = document.querySelector(".auth-signup-card button[type='submit']");
        const signupMessage = document.getElementById("signupMessage");
        signupButton.disabled = true;
        signupButton.classList.add("disabled");
        signupMessage.textContent = 'Creating your account…';
        signupMessage.classList.remove('error');
        try {
            const response = await fetch(`${pythonURI}/api/user`, {
                ...fetchOptions,
                method: 'POST',
                body: JSON.stringify({
                    name: document.getElementById('name').value,
                    uid: document.getElementById('signupUid').value,
                    email: document.getElementById('signupEmail').value,
                    password: document.getElementById('signupPassword').value,
                })
            });
            const data = await response.json();
            if (!response.ok || data.success === false) {
                throw new Error(data.message || `Signup failed (${response.status})`);
            }
            signupMessage.textContent = 'Signup successful! You can now sign in.';
        } catch (error) {
            console.error('Signup failed:', error);
            signupMessage.textContent = `Signup failed: ${error.message}`;
            signupMessage.classList.add('error');
            signupButton.disabled = false;
            signupButton.classList.remove('disabled');
        }
    };
</script>
