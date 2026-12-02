// Pages: Login and Register
V.login = function () {
  return `<div class="pg"><section class="narrow"><h2>Log in</h2><form class="f" data-f="login"><label>Email<input name="e" type="email" required></label><label>Password<input name="p" type="password" required></label><div class="msg" id="msg"></div><button class="btn">Log in</button></form><p>New here? <a href="#register"><u>Create an account</u></a><br><small>Admin demo: admin@basil.co / admin123</small></p></section></div>`;
};
V.register = function () {
  return `<div class="pg"><section class="narrow"><h2>Create account</h2><form class="f" data-f="reg"><label>Full name<input name="n" required></label><label>Email<input name="e" type="email" required></label><label>Password (6+ characters)<input name="p" type="password" minlength="6" required></label><div class="msg" id="msg"></div><button class="btn">Register</button></form><p>Have an account? <a href="#login"><u>Log in</u></a></p></section></div>`;
};
