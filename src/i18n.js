(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.I18n = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var MESSAGES = {
    zh: {
      appTitle: '密码生成器',
      brandName: 'KeyForge',
      tagline: '安全密码生成器',
      copy: '复制密码',
      copied: '已复制',
      copyManual: '请按 Ctrl+C',
      regenerate: '重新生成',
      securityStrength: '安全强度',
      entropyValue: '熵 {n} bits',
      length: '密码长度',
      characters: '字符',
      charset: '字符',
      uppercase: '大写 A-Z',
      lowercase: '小写 a-z',
      digits: '数字 0-9',
      symbols: '符号 !@#',
      excludeAmbiguous: '避免易混淆字符',
      ambiguousHint: '如 O 0 I l 1 |',
      weak: '弱', medium: '中', strong: '强',
      hintNoCharset: '至少选择一种字符类型'
    },
    en: {
      appTitle: 'Password Generator',
      brandName: 'KeyForge',
      tagline: 'Secure Password Generator',
      copy: 'Copy Password',
      copied: 'Copied',
      copyManual: 'Press Ctrl+C',
      regenerate: 'Regenerate',
      securityStrength: 'Security Strength',
      entropyValue: 'Entropy {n} bits',
      length: 'Password Length',
      characters: 'characters',
      charset: 'Characters',
      uppercase: 'Uppercase A-Z',
      lowercase: 'Lowercase a-z',
      digits: 'Digits 0-9',
      symbols: 'Symbols !@#',
      excludeAmbiguous: 'Avoid ambiguous characters',
      ambiguousHint: 'e.g. O 0 I l 1 |',
      weak: 'Weak', medium: 'Medium', strong: 'Strong',
      hintNoCharset: 'Select at least one character type'
    }
  };

  var current = 'zh';

  function detect() {
    var lang = '';
    try { if (typeof chrome !== 'undefined' && chrome.i18n) lang = chrome.i18n.getUILanguage() || ''; } catch (e) {}
    if (!lang && typeof navigator !== 'undefined') lang = navigator.language || '';
    lang = (lang || '').toLowerCase();
    return lang.indexOf('zh') === 0 ? 'zh' : 'en';
  }

  function getLocale() { return current; }

  function setLocale(locale) {
    if (MESSAGES[locale]) current = locale;
  }

  function other() { return current === 'zh' ? 'en' : 'zh'; }

  function t(key) {
    var dict = MESSAGES[current] || MESSAGES.zh;
    if (dict[key] != null) return dict[key];
    if (MESSAGES.zh[key] != null) return MESSAGES.zh[key];
    return key;
  }

  return { MESSAGES: MESSAGES, detect: detect, getLocale: getLocale, setLocale: setLocale, other: other, t: t };
});
