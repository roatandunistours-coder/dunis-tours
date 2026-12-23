/* Booking request form. Leave both constants empty to keep the form off the page. */
var FORM_ENDPOINT = '';
var TURNSTILE_SITEKEY = '';

(function () {
  var SUCCESS = "Thanks! We'll message you shortly with your price.";
  var ERROR = 'Something went wrong. Please message us on Messenger instead.';

  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  function leadSource() {
    var code = window.DUNIS_LEAD_SOURCE;
    if (code === 'G' || code === 'F' || code === 'T' || code === 'B' || code === 'W') return code;
    return 'W';
  }

  function messengerHref() {
    var link = document.getElementById('request-ms');
    return link && link.href ? link.href : 'https://m.me/61578561253018?ref=W-form';
  }

  function showStatus(kind, withLink) {
    var status = document.getElementById('request-status');
    if (!status) return;
    status.hidden = false;
    status.textContent = '';
    if (kind === 'success') {
      status.textContent = SUCCESS;
      return;
    }
    if (withLink) {
      var anchor = document.createElement('a');
      anchor.href = messengerHref();
      anchor.target = '_blank';
      anchor.rel = 'noopener';
      anchor.textContent = ERROR;
      status.appendChild(anchor);
    } else {
      status.textContent = ERROR;
    }
  }

  function turnstileToken() {
    if (!TURNSTILE_SITEKEY) return '';
    if (window.turnstile && typeof window.turnstile.getResponse === 'function') {
      return window.turnstile.getResponse() || '';
    }
    var input = document.querySelector('#request-form input[name="cf-turnstile-response"]');
    return input ? input.value : '';
  }

  function loadTurnstile() {
    var slot = document.querySelector('#request .cf-turnstile');
    if (!slot || !TURNSTILE_SITEKEY) return;
    slot.setAttribute('data-sitekey', TURNSTILE_SITEKEY);
    if (document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]')) return;
    var script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  }

  function reveal() {
    var section = document.getElementById('request');
    if (section) section.style.display = 'block';
    var links = document.querySelectorAll('.request-link');
    for (var i = 0; i < links.length; i++) links[i].style.display = 'inline-flex';
  }

  function fieldValue(form, name) {
    var field = form.elements[name];
    return field ? String(field.value || '').replace(/^\s+|\s+$/g, '') : '';
  }

  ready(function () {
    var form = document.getElementById('request-form');
    if (!form) return;

    if (!FORM_ENDPOINT) return;

    reveal();
    loadTurnstile();

    var src = form.elements.src;
    if (src) src.value = leadSource();

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (fieldValue(form, 'company')) {
        showStatus('success');
        return;
      }

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var payload = {
        tour: fieldValue(form, 'tour'),
        date: fieldValue(form, 'date'),
        ship_or_hotel: fieldValue(form, 'ship_or_hotel'),
        adults: fieldValue(form, 'adults'),
        kids: fieldValue(form, 'kids'),
        name: fieldValue(form, 'name'),
        email: fieldValue(form, 'email'),
        whatsapp: fieldValue(form, 'whatsapp'),
        company: '',
        ref: fieldValue(form, 'ref') || 'W-form',
        src: leadSource(),
        turnstile: turnstileToken()
      };

      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (response) {
        if (!response.ok) throw new Error('bad status');
        showStatus('success');
      }).catch(function () {
        showStatus('error', true);
      });
    });
  });
})();
