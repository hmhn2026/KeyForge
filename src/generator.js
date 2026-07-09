(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Generator = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var SETS = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    digits: '0123456789',
    symbols: '!@#$%^&*()-_=+[]{};:,.<>?/'
  };

  var AMBIGUOUS = '0Oo1lI|`';

  function getSecureCrypto() {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) return crypto;
    try { return require('crypto').webcrypto; } catch (e) { return null; }
  }

  function buildCharset(opts) {
    opts = opts || {};
    var keys = ['uppercase', 'lowercase', 'digits', 'symbols'].filter(function (k) { return opts[k]; });
    var exclude = opts.excludeAmbiguous ? AMBIGUOUS : '';
    var excludeSet = {};
    for (var i = 0; i < exclude.length; i++) excludeSet[exclude[i]] = true;

    var sets = {};
    var pool = '';
    for (var k = 0; k < keys.length; k++) {
      var src = SETS[keys[k]];
      var filtered = '';
      for (var j = 0; j < src.length; j++) if (!excludeSet[src[j]]) filtered += src[j];
      sets[keys[k]] = filtered;
      pool += filtered;
    }
    return { pool: pool, sets: sets, keys: keys };
  }

  var _crypto = null;
  var _buf = new Uint32Array(1);

  function defaultRng(max) {
    if (!_crypto) _crypto = getSecureCrypto();
    if (!_crypto) throw new Error('No secure random source available');
    var limit = Math.floor(0xFFFFFFFF / max) * max;
    var r;
    do { _crypto.getRandomValues(_buf); r = _buf[0]; } while (r >= limit);
    return r % max;
  }

  function generate(length, opts, rng) {
    length = Math.max(1, Math.floor(length || 1));
    opts = opts || {};
    var pick = rng || defaultRng;
    var built = buildCharset(opts);
    var pool = built.pool;
    if (!pool) return '';

    var chars = [];
    for (var i = 0; i < built.keys.length; i++) {
      var sub = built.sets[built.keys[i]];
      if (sub.length) chars.push(sub[pick(sub.length)]);
    }
    for (var n = chars.length; n < length; n++) chars.push(pool[pick(pool.length)]);

    for (var k = chars.length - 1; k > 0; k--) {
      var j = pick(k + 1);
      var tmp = chars[k]; chars[k] = chars[j]; chars[j] = tmp;
    }
    return chars.slice(0, length).join('');
  }

  function entropy(poolSize, length) {
    if (poolSize <= 1 || length <= 0) return 0;
    return length * Math.log2(poolSize);
  }

  function strengthFromEntropy(bits) {
    if (bits < 50) return 'weak';
    if (bits < 80) return 'medium';
    return 'strong';
  }

  return {
    SETS: SETS,
    AMBIGUOUS: AMBIGUOUS,
    buildCharset: buildCharset,
    generate: generate,
    entropy: entropy,
    strengthFromEntropy: strengthFromEntropy
  };
});
