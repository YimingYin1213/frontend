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
                <div class="form-group"><label for="password">Password</label><input type="password" id="password" name="password" placeholder="Enter your password" autocomplete="current-password" required></div>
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
                <div class="form-group"><label for="signupPassword">Create password</label><input type="password" id="signupPassword" name="signupPassword" placeholder="Create a password" autocomplete="new-password" required></div>
                <button type="submit" class="safe-passage-submit">Create account <span aria-hidden="true">→</span></button>
                <p id="signupMessage" class="form-message signup-message" role="status" aria-live="polite"></p>
            </form>
        </section>
    </div>
</main>
<script type="module">
    import { login, pythonURI, fetchOptions } from '{{site.baseurl}}/assets/js/api/config.js';
    // This site uses the Flask authentication service at sph-api; don't start
    // a second login against the unrelated Spring service.
    window.loginBoth = function () {
        const options = {
            URL: `${pythonURI}/api/authenticate`,
            callback: pythonDatabase,
            message: "message",
            method: "POST",
            cache: "no-cache",
            body: {
                uid: document.getElementById("uid").value,
                password: document.getElementById("password").value,
            }
        };
        login(options);
    };

    function pythonDatabase() {
        fetch(`${pythonURI}/api/id`, fetchOptions)
            .then(response => {
                if (!response.ok) throw new Error(`Authentication check failed (${response.status})`);
                return response.json();
            })
            .then(() => { window.location.href = '{{site.baseurl}}/profile'; })
            .catch(error => {
                document.getElementById("message").textContent = `Error: ${error.message}`;
            });
    }
    window.signup = function () {
        const signupButton = document.querySelector(".auth-signup-card button");
        const signupMessage = document.getElementById("signupMessage");
        signupButton.disabled = true;
        signupButton.classList.add("disabled");
        fetch(`${pythonURI}/api/user`, {
            ...fetchOptions,
            method: "POST",
            body: JSON.stringify({
                name: document.getElementById("name").value,
                uid: document.getElementById("signupUid").value,
                email: document.getElementById("signupEmail").value,
                password: document.getElementById("signupPassword").value,
            })
        })
            .then(response => {
                if (!response.ok) throw new Error(`Signup failed (${response.status})`);
                return response.json();
            })
            .then(data => {
                if (data.success === false) throw new Error(data.message || "Signup failed");
                signupMessage.textContent = "Signup successful! You can now sign in.";
            })
            .catch(error => {
                console.error("Signup Error:", error);
                signupMessage.textContent = `Signup Error: ${error.message}`;
                signupButton.disabled = false;
                signupButton.classList.remove("disabled");
            });
    }
</script>
