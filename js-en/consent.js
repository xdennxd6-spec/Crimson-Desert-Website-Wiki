/* Crimson Desert Wiki: Cookie- und Speicherauswahl (Aufbau wie im Epitome-Wiki, 05.11.2026).
   Optional ist nur „Darstellung merken“. Fortschritt, Navigation und Besucherstatistik laufen immer und sind im Dialog
   so beschrieben (Entscheidung des Betreibers). Wer hier etwas ändert, gleicht den Dialogtext an.
   Die Sperre sitzt in Storage.setItem, damit lsSet und direkte Aufrufe gleich behandelt werden. Gesperrte Werte bleiben
   für die laufende Seite im Speicher und werden bei einer Zustimmung nachgetragen. */
(function () {
  'use strict';
  var COOKIE = 'crimson_consent';
  var MAX_AGE = 60 * 60 * 24 * 180;
  var OPTIONAL = ['cd_theme', 'cd_motion', 'cd_console_collapsed', 'cd_r2_b11_plat'];

  function parse() {
    var m = document.cookie.match(new RegExp('(?:^|;\\s*)' + COOKIE + '=([^;]+)'));
    if (!m) return null;
    var p = decodeURIComponent(m[1]).split('.');
    return p.length === 2 && p[0] === 'v1' && (p[1] === '0' || p[1] === '1') ? { preferences: p[1] === '1' } : null;
  }

  var choice = parse();
  var pending = {};
  var store = null;
  try { store = window.localStorage; } catch (e) { /* Speicher gesperrt */ }
  var hasPref = function () { return !!(choice && choice.preferences); };

  if (store) {
    var setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (this === store && OPTIONAL.indexOf(String(key)) !== -1 && !hasPref()) {
        pending[key] = String(value);
        return;
      }
      return setItem.apply(this, arguments);
    };
  }

  function clearOptional() {
    pending = {};
    if (!store) return;
    OPTIONAL.forEach(function (k) { try { store.removeItem(k); } catch (e) { /* egal */ } });
  }

  function flushPending() {
    if (!store) return;
    Object.keys(pending).forEach(function (k) { try { store.setItem(k, pending[k]); } catch (e) { /* egal */ } });
    pending = {};
  }

  function build() {
    var banner = document.createElement('section');
    banner.className = 'cd-consent';
    banner.hidden = !!choice;
    banner.setAttribute('aria-label', 'Cookie and storage choices');
    banner.innerHTML =
      '<div class="cd-consent__copy">' +
        '<span class="cd-consent__eyebrow">Your data choice</span>' +
        '<h2>What may this wiki store?</h2>' +
        '<p>Necessary security functions may set cookies. Your progress and the anonymous visitor statistics always run. Remembering your display settings stays off until you agree. ' +
        '<button type="button" class="cd-consent__text-button" data-consent-open>View details</button></p>' +
      '</div>' +
      '<div class="cd-consent__actions">' +
        '<button type="button" class="cd-consent__button" data-consent-action="necessary">Necessary only</button>' +
        '<button type="button" class="cd-consent__button" data-consent-open>Settings</button>' +
        '<button type="button" class="cd-consent__button cd-consent__button--primary" data-consent-action="all">Accept all</button>' +
      '</div>';
    document.body.appendChild(banner);

    var dialog = document.createElement('dialog');
    dialog.className = 'cd-consent-dialog';
    dialog.setAttribute('aria-labelledby', 'cd-consent-title');
    dialog.innerHTML =
      '<form method="dialog" class="cd-consent-dialog__inner">' +
        '<button class="cd-consent-dialog__close" value="close" aria-label="Close">×</button>' +
        '<span class="cd-consent__eyebrow">Privacy in the Crimson Desert Wiki</span>' +
        '<h2 id="cd-consent-title">Cookies &amp; local storage</h2>' +
        '<p class="cd-consent-dialog__intro">You can change your choice at any time via “Cookie settings” in the menu.</p>' +
        '<section class="cd-consent-detail">' +
          '<h3>Necessary · always on</h3>' +
          '<p>Cloudflare protects and delivers the website. Depending on the security situation, Cloudflare may set security cookies such as <code>__cf_bm</code> (bot protection) or, after a security check, <code>cf_clearance</code>. <a href="https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/" target="_blank" rel="noopener noreferrer">Cloudflare\'s cookie explanation</a>. The web server keeps access and error logs.</p>' +
          '<p>We remember your choice for 180 days in our own cookie <code>crimson_consent</code>. Ticked-off progress, notes, saved list, recently visited pages and similar features are stored in your browser\'s local storage and do not leave it unless you use sync.</p>' +
        '</section>' +
        '<section class="cd-consent-detail">' +
          '<h3>Visitor statistics · always on</h3>' +
          '<p>The wiki counts visits and keeps anonymous daily totals on its own server: pages viewed, active time on site, entry page, referrer (domain or search engine only), device type, language and country. The counter service stores no IP addresses and no individual visits.</p>' +
          '<p>For this, the browser holds a random session ID (session storage, ends with the tab) that is sent to the server to count people currently online, as well as a timestamp and the features mentioned (local storage, <code>cd_st_ts</code> and <code>cd_st_k</code>). The choice in this window does not change any of that.</p>' +
        '</section>' +
        '<section class="cd-consent-detail">' +
          '<h3>External services</h3>' +
          '<p>The MapGenie map is only loaded when you open the map page. MapGenie then receives your IP address and may set its own cookies. The “Read in English” link leads to Google Translate and is only called when you click it.</p>' +
        '</section>' +
        '<label class="cd-consent-option"><span><strong>Remember display settings</strong><small>Stores color scheme, motion, collapsed sidebar and platform filter in local storage until you delete them or withdraw your consent. Without consent, your choice only applies until you leave the page.</small></span><input id="cd-consent-preferences" type="checkbox"></label>' +
        '<p class="cd-consent-dialog__note">There are no advertising or cross-site analytics cookies. More in the <a href="/datenschutz">privacy policy</a>, for the provider see the <a href="/impressum">legal notice</a>.</p>' +
        '<div class="cd-consent__actions cd-consent__actions--dialog">' +
          '<button type="button" class="cd-consent__button" data-consent-action="necessary">Necessary only</button>' +
          '<button type="button" class="cd-consent__button" data-consent-action="save">Save selection</button>' +
          '<button type="button" class="cd-consent__button cd-consent__button--primary" data-consent-action="all">Accept all</button>' +
        '</div>' +
      '</form>';
    document.body.appendChild(dialog);

    var box = dialog.querySelector('#cd-consent-preferences');

    function openSettings() {
      box.checked = hasPref();
      if (!dialog.open) dialog.showModal();
    }

    function save(preferences) {
      choice = { preferences: !!preferences };
      var secure = location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = COOKIE + '=v1.' + (+choice.preferences) + '; Max-Age=' + MAX_AGE + '; Path=/; SameSite=Lax' + secure;
      if (choice.preferences) flushPending(); else clearOptional();
      banner.hidden = true;
      if (dialog.open) dialog.close();
    }

    document.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest('[data-consent-open]')) { ev.preventDefault(); openSettings(); return; }
      var a = t.closest('[data-consent-action]');
      if (!a) return;
      var action = a.getAttribute('data-consent-action');
      if (action === 'all') save(true);
      else if (action === 'necessary') save(false);
      else if (action === 'save') save(box.checked);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build, { once: true });
  else build();
})();
