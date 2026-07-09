(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }

  var els = {
    passwordBox: $('passwordBox'),
    password: $('password'),
    regenerate: $('regenerate'),
    copy: $('copy'),
    copyLabel: $('copyLabel'),
    length: $('length'),
    lengthValue: $('lengthValue'),
    uppercase: $('uppercase'),
    lowercase: $('lowercase'),
    digits: $('digits'),
    symbols: $('symbols'),
    excludeAmbiguous: $('excludeAmbiguous'),
    strengthBlock: $('strengthBlock'),
    strengthFill: $('strengthFill'),
    strengthLabel: $('strengthLabel'),
    strengthBits: $('strengthBits'),
    hint: $('hint'),
    langBtn: $('langBtn')
  };

  var MIN_LEN = +els.length.min || 8;
  var MAX_LEN = +els.length.max || 64;

  var BOOL_FIELDS = ['uppercase', 'lowercase', 'digits', 'symbols', 'excludeAmbiguous'];

  var FLASH_MS = 1300;

  var config;
  var currentPwd = '';
  var flashTimer = null;

  function readConfig() {
    var c = { length: parseInt(els.length.value, 10) || MIN_LEN };
    BOOL_FIELDS.forEach(function (k) { c[k] = els[k].checked; });
    return c;
  }

  function applyConfigToUI(c) {
    els.length.value = c.length;
    els.lengthValue.textContent = c.length;
    BOOL_FIELDS.forEach(function (k) { els[k].checked = !!c[k]; });
  }

  function persist() {
    Prefs.save(Object.assign({}, config, { locale: I18n.getLocale() }));
  }

  function updateSliderFill() {
    var p = ((config.length - MIN_LEN) / (MAX_LEN - MIN_LEN)) * 100;
    els.length.style.setProperty('--p', p + '%');
  }

  function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach(function (n) {
      n.textContent = I18n.t(n.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (n) {
      n.title = I18n.t(n.getAttribute('data-i18n-title'));
    });
  }

  function updateLangBtn() {
    els.langBtn.textContent = I18n.other() === 'zh' ? '中' : 'EN';
  }

  function render() {
    var pool = Generator.buildCharset(config).pool;
    if (!currentPwd) {
      els.password.textContent = '';
      els.strengthFill.style.width = '0%';
      els.strengthFill.className = 'strength-fill';
      els.strengthBlock.className = 'strength card';
      els.strengthLabel.textContent = '—';
      els.strengthBits.textContent = '';
      els.hint.hidden = false;
      els.copy.disabled = true;
      return;
    }
    els.hint.hidden = true;
    els.copy.disabled = false;
    els.password.textContent = currentPwd;

    var bits = Generator.entropy(pool.length, config.length);
    var level = Generator.strengthFromEntropy(bits);
    els.strengthFill.style.width = Math.min(100, bits) + '%';
    els.strengthFill.className = 'strength-fill ' + level;
    els.strengthBlock.className = 'strength card ' + level;
    els.strengthLabel.textContent = I18n.t(level);
    els.strengthBits.textContent = I18n.t('entropyValue').replace('{n}', Math.round(bits));
  }

  function regenerate() {
    config = readConfig();
    els.lengthValue.textContent = config.length;
    updateSliderFill();
    currentPwd = Generator.generate(config.length, config);
    render();
  }

  function animatePwd() {
    var el = els.password;
    el.classList.remove('pwd-anim');
    void el.offsetWidth;
    el.classList.add('pwd-anim');
  }

  function refresh() {
    regenerate();
    animatePwd();
  }

  function flash(msg) {
    els.copyLabel.textContent = msg;
    els.copy.classList.add('done');
    els.passwordBox.classList.add('copied');
    clearTimeout(flashTimer);
    flashTimer = setTimeout(function () {
      els.copyLabel.textContent = I18n.t('copy');
      els.copy.classList.remove('done');
      els.passwordBox.classList.remove('copied');
    }, FLASH_MS);
  }

  function copy() {
    if (!currentPwd) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(currentPwd).then(function () {
        flash(I18n.t('copied'));
      }).catch(function () { selectFallback(); });
    } else {
      selectFallback();
    }
  }

  function selectFallback() {
    var range = document.createRange();
    range.selectNode(els.password);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    flash(I18n.t('copyManual'));
  }

  function toggleLang() {
    I18n.setLocale(I18n.other());
    applyI18n();
    updateLangBtn();
    render();
    persist();
  }

  els.regenerate.addEventListener('click', refresh);
  els.copy.addEventListener('click', copy);
  els.length.addEventListener('input', regenerate);
  els.length.addEventListener('change', persist);
  BOOL_FIELDS.forEach(function (k) {
    els[k].addEventListener('change', function () { regenerate(); persist(); });
  });
  els.langBtn.addEventListener('click', toggleLang);

  Prefs.load().then(function (saved) {
    config = saved;
    I18n.setLocale(saved.locale || I18n.detect());
    applyConfigToUI(config);
    applyI18n();
    updateLangBtn();
    refresh();
  });
})();
