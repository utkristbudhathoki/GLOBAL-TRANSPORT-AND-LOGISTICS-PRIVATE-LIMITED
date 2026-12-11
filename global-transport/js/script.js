// Global Transport and Logistics Pvt. Ltd. - basic site scripts

// Mobile menu
var toggle = document.querySelector('.nav-toggle');
var nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });
}

// Back-to-top button
var topBtn = document.querySelector('.back-to-top');
if (topBtn) {
  window.addEventListener('scroll', function () {
    topBtn.classList.toggle('show', window.scrollY > 400);
  });
  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Hide images that are missing from the images folder (the dark background shows instead)
document.querySelectorAll('img').forEach(function (img) {
  img.addEventListener('error', function () { img.style.visibility = 'hidden'; });
});

// Form validation (no data is sent anywhere)
function validateForm(form) {
  var ok = true;
  form.querySelectorAll('[data-required], [type="email"], [type="tel"]').forEach(function (field) {
    var msg = form.querySelector('[data-error-for="' + field.id + '"]');
    var value = field.value.trim();
    var error = '';
    if (field.hasAttribute('data-required') && !value) {
      error = 'This field is required.';
    } else if (value && field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      error = 'Enter a valid email address, for example name@company.com.';
    } else if (value && field.type === 'tel' && !/^[+\d][\d\s\-()]{6,}$/.test(value)) {
      error = 'Enter a valid phone number, including the country code if outside Nepal.';
    }
    field.classList.toggle('invalid', !!error);
    field.setAttribute('aria-invalid', error ? 'true' : 'false');
    if (msg) msg.textContent = error;
    if (error) ok = false;
  });
  return ok;
}

document.querySelectorAll('form[data-validate]').forEach(function (form) {
  var status = form.querySelector('.form-status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.classList.remove('show');
    if (!validateForm(form)) {
      status.textContent = 'Please correct the highlighted fields.';
      status.classList.add('show');
      var first = form.querySelector('.invalid');
      if (first) first.focus();
      return;
    }
    // Backend or email integration is required here to actually send the form.
    status.textContent = 'The form is complete, but nothing has been sent. This website has no backend or email service connected yet.';
    status.classList.add('show');
  });
});
