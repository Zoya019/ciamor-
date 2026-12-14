/* ==========================================================================
   FOOTER: newsletter form
   Checks the email in the browser and shows a message.
   [DEV] Nothing is sent anywhere yet: connect to the client's email
   provider (Klaviyo, Mailchimp, etc.) where marked below.
   ========================================================================== */
(function () {
  const form = document.querySelector('.newsletter');
  if (!form) return;
  const input = form.querySelector('input[type="email"]');
  const msg = form.querySelector('.newsletter__msg');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    // checkValidity() uses the browser's own email rules (type="email" + required)
    if (!input.checkValidity()) {
      input.setAttribute('aria-invalid', 'true');
      msg.textContent = 'Please enter a valid email address.';
      input.focus();
      return;
    }
    input.removeAttribute('aria-invalid');
    // [DEV] send input.value to the email provider here
    msg.textContent = 'Welcome, Ciamorist. Check your inbox for your 10% code.';
    form.reset();
  });
})();
