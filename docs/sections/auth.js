MANTO_SECTION({
  id: 'auth',
  html: `
    <h1 class="ds-headline">Login screens</h1>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Sign in</span>
      <form class="ds-signin ds-form" data-auth="signin" novalidate onsubmit="return false">
        <div class="ds-stack ds-stack--tight"><span class="ds-kicker">01 // Sign in</span><h2 class="ds-signin__title">App Name</h2><p class="ds-small">Sign in to sync across your devices.</p></div>
        <div class="ds-notice ds-notice--err" role="alert" hidden></div>
        <label class="ds-formfield"><span class="ds-formfield__label">Email</span><input class="ds-input" name="email" type="email" required autocomplete="username"></label>
        <label class="ds-formfield"><span class="ds-formfield__label">Password</span><input class="ds-input" name="password" type="password" required minlength="8" autocomplete="current-password"></label>
        <a class="ds-small" href="reset.html">Forgot password?</a>
        <button type="submit" class="ds-btn ds-btn--primary">Sign in</button>
        <span class="ds-signin__divider">or</span>
        <div class="ds-signin__oauth"><button type="button" class="ds-btn">Continue offline</button></div>
        <div class="ds-cluster ds-cluster--between"><a class="ds-small" href="info.html">About &amp; privacy</a><a class="ds-small" href="signup.html">Create an account</a></div>
      </form>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Sign in, wrong password</span>
      <form class="ds-signin ds-form" data-auth="signin" novalidate onsubmit="return false">
        <div class="ds-stack ds-stack--tight"><span class="ds-kicker">01 // Sign in</span><h2 class="ds-signin__title">App Name</h2><p class="ds-small">Sign in to sync across your devices.</p></div>
        <div class="ds-notice ds-notice--err" role="alert">The email or password is not right.</div>
        <label class="ds-formfield"><span class="ds-formfield__label">Email</span><input class="ds-input" name="email" type="email" required autocomplete="username" value="ana@example.com" aria-invalid="true"></label>
        <label class="ds-formfield"><span class="ds-formfield__label">Password</span><input class="ds-input" name="password" type="password" required minlength="8" autocomplete="current-password" aria-invalid="true"></label>
        <a class="ds-small" href="reset.html">Forgot password?</a>
        <button type="submit" class="ds-btn ds-btn--primary">Sign in</button>
        <div class="ds-cluster ds-cluster--between"><a class="ds-small" href="info.html">About &amp; privacy</a><a class="ds-small" href="signup.html">Create an account</a></div>
      </form>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Sign up</span>
      <form class="ds-signin ds-form" data-auth="signup" novalidate onsubmit="return false">
        <div class="ds-stack ds-stack--tight"><span class="ds-kicker">01 // Create account</span><h2 class="ds-signin__title">App Name</h2><p class="ds-small">Create an account to sync across your devices.</p></div>
        <div class="ds-notice ds-notice--err" role="alert" hidden></div>
        <label class="ds-formfield"><span class="ds-formfield__label">Email</span><input class="ds-input" name="email" type="email" required autocomplete="username"></label>
        <label class="ds-formfield"><span class="ds-formfield__label">Password</span><input class="ds-input" name="password" type="password" required minlength="8" autocomplete="new-password"></label>
        <button type="submit" class="ds-btn ds-btn--primary">Create account</button>
        <span class="ds-signin__divider">or</span>
        <div class="ds-signin__oauth"><button type="button" class="ds-btn">Continue with Google</button></div>
        <div class="ds-cluster ds-cluster--between"><a class="ds-small" href="info.html">About &amp; privacy</a><a class="ds-small" href="signin.html">Have an account? Sign in</a></div>
      </form>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Reset password</span>
      <form class="ds-signin ds-form" data-auth="reset" novalidate onsubmit="return false">
        <div class="ds-stack ds-stack--tight"><span class="ds-kicker">01 // Reset password</span><h2 class="ds-signin__title">App Name</h2><p class="ds-small">Enter your email and we send a reset link.</p></div>
        <div class="ds-notice ds-notice--err" role="alert" hidden></div>
        <label class="ds-formfield"><span class="ds-formfield__label">Email</span><input class="ds-input" name="email" type="email" required autocomplete="username"></label>
        <button type="submit" class="ds-btn ds-btn--primary">Send reset link</button>
        <div class="ds-cluster ds-cluster--between"><a class="ds-small" href="info.html">About &amp; privacy</a><a class="ds-small" href="signin.html">Back to sign in</a></div>
      </form>
    </section>
  `,
});
