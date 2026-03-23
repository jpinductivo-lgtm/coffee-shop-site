
// Utility selectors
const $ = (sel, scope = document) => scope.querySelector(sel);
const $all = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

/* ========= 1) Dynamic content: year, greeting, and live time ========= */
(function dynamicContent(){
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const greetingEl = $('#greeting');
  const timeEl = $('#live-time');

  function getGreeting(date = new Date()){
    const h = date.getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  }
  function renderTime(){
    const now = new Date();
    if (greetingEl) greetingEl.textContent = `${getGreeting(now)} ☕`;
    if (timeEl) timeEl.textContent = `Local time: ${now.toLocaleString()}`;
  }
  renderTime();
  if (timeEl || greetingEl) setInterval(renderTime, 1000);
})();

/* ========= 2) Interactive mobile menu toggle ========= */
(function mobileMenu(){
  const btn = $('.nav-toggle');
  const nav = $('#primary-nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });

  $all('a', nav).forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
})();

/* ========= 3) Active nav state per page ========= */
(function activeNav(){
  const page = document.body.getAttribute('data-page');
  if (!page) return;
  const map = { home: 'index.html', menu: 'menu.html', contact: 'contact.html' };
  const href = map[page];
  $all('nav .nav a').forEach(a => { if (a.getAttribute('href') === href) a.classList.add('active'); });
})();

/* ========= 4) Contact form validation ========= */
(function contactFormValidation(){
  const form = $('#contact-form');
  if (!form) return;

  const fields = {
    name:   { el: $('#name'),    error: $('#name-error'),    rules: [ v => v.trim().length >= 2 || 'Please enter at least 2 characters.' ] },
    email:  { el: $('#email'),   error: $('#email-error'),   rules: [ v => v.trim().length > 0 || 'Email is required.', v => /\S+@\S+\.\S+/.test(v) || 'Please enter a valid email.' ] },
    subject:{ el: $('#subject'), error: $('#subject-error'), rules: [] },
    phone:  { el: $('#phone'),   error: $('#phone-error'),   rules: [ v => v.trim() === '' || /^[+]?[\d\s()-]{7,}$/.test(v) || 'Invalid phone format.' ] },
    message:{ el: $('#message'), error: $('#message-error'), rules: [ v => v.trim().length >= 10 || 'Message must be at least 10 characters.' ] },
  };

  function validateField(key){
    const { el, error, rules } = fields[key];
    const val = el.value || '';
    let firstErr = '';
    for (const rule of rules){
      const ok = rule(val);
      if (ok !== true){ firstErr = ok; break; }
    }
    if (firstErr){
      el.setAttribute('aria-invalid', 'true');
      if (error) error.textContent = firstErr;
      el.classList.add('invalid');
      return false;
    } else {
      el.removeAttribute('aria-invalid');
      if (error) error.textContent = '';
      el.classList.remove('invalid');
      return true;
    }
  }

  Object.keys(fields).forEach(key => { const { el } = fields[key]; ['input','blur'].forEach(evt => el.addEventListener(evt, () => validateField(key))); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const valid = Object.keys(fields).map(validateField).every(Boolean);
    const successEl = $('#form-success');
    if (valid){
      if (successEl){ successEl.hidden = false; successEl.textContent = 'Thanks! Your message has been received.'; }
      form.reset();
      successEl?.focus?.();
    } else {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
      if (successEl) successEl.hidden = true;
    }
  });
})();
