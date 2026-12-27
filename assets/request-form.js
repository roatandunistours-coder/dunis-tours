/* Booking request form. Leave FORM_ENDPOINT empty to keep the form off the page. */
var FORM_ENDPOINT = 'https://api.web3forms.com/submit';
var RELAY_URL = 'https://dunis-form-relay.dunis-tours.workers.dev/form';
var FORM_ACCESS_KEY = '9bacdbce-cb44-4c2b-b47a-2ad62a5ac645';
var TURNSTILE_SITEKEY = '';

(function () {
  var SUCCESS = "We'll message you shortly with your price.";
  var ERROR = 'Please use the Messenger button below.';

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

  function showStatus(kind) {
    var status = document.getElementById('request-status');
    if (!status) return;
    status.hidden = false;
    status.textContent = kind === 'success' ? SUCCESS : ERROR;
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

  function countValue(form, name) {
    var raw = fieldValue(form, name);
    if (!raw) return 0;
    var n = parseInt(raw, 10);
    return isNaN(n) || n < 0 ? 0 : n;
  }

  function botcheckFilled(form) {
    var field = form.elements.botcheck;
    if (!field) return false;
    if (field.type === 'checkbox') return field.checked;
    return String(field.value || '').replace(/^\s+|\s+$/g, '') !== '';
  }

  function subjectFor(tour, date) {
    if (!tour || !date) return 'Booking request – website';
    return 'Booking request – ' + tour + ' – ' + date;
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

      if (botcheckFilled(form)) {
        showStatus('success');
        return;
      }

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var tour = fieldValue(form, 'tour');
      var date = fieldValue(form, 'date');
      var kids35 = fieldValue(form, 'kids_3_5');
      var kidsUnder3 = fieldValue(form, 'kids_under_3');
      var kidsTotal = String(countValue(form, 'kids_3_5') + countValue(form, 'kids_under_3'));
      var payload = {
        access_key: FORM_ACCESS_KEY,
        subject: subjectFor(tour, date),
        from_name: 'Roatán Dunis Tours website',
        tour: tour,
        date: date,
        ship_or_hotel: fieldValue(form, 'ship_or_hotel'),
        adults: fieldValue(form, 'adults'),
        kids: kidsTotal,
        kids_3_5: kids35,
        kids_under_3: kidsUnder3,
        name: fieldValue(form, 'name'),
        email: fieldValue(form, 'email'),
        whatsapp: fieldValue(form, 'whatsapp'),
        botcheck: '',
        ref: fieldValue(form, 'ref') || 'W-form',
        src: leadSource()
      };
      if (TURNSTILE_SITEKEY) payload.turnstile = turnstileToken();

      // Also notify Bookings through the relay. Fire-and-forget: the status shown depends only on Web3Forms.
      if (RELAY_URL) {
        try {
          var relayPayload = {
            botcheck: '',
            ref: payload.ref,
            src: payload.src,
            name: payload.name,
            email: payload.email,
            whatsapp: payload.whatsapp,
            tour: tour,
            date: date,
            ship_or_hotel: payload.ship_or_hotel,
            adults: payload.adults,
            kids: payload.kids,
            kids_3_5: payload.kids_3_5,
            kids_under_3: payload.kids_under_3,
            message: fieldValue(form, 'message')
          };
          fetch(RELAY_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(relayPayload),
            keepalive: true
          }).catch(function () {});
        } catch (e) {}
      }

      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      }).then(function (response) {
        return response.json().then(function (data) {
          if (!response.ok || !data || data.success !== true) throw new Error('bad status');
          showStatus('success');
        });
      }).catch(function () {
        showStatus('error');
      });
    });
  });
})();
