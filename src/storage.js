(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Prefs = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var KEY = 'prefs';

  var DEFAULTS = {
    length: 16,
    uppercase: true,
    lowercase: true,
    digits: true,
    symbols: true,
    excludeAmbiguous: false
  };

  function load() {
    return new Promise(function (resolve) {
      try {
        chrome.storage.local.get([KEY], function (res) {
          var saved = res && res[KEY];
          resolve(Object.assign({}, DEFAULTS, saved || {}));
        });
      } catch (e) {
        resolve(Object.assign({}, DEFAULTS));
      }
    });
  }

  function save(config) {
    return new Promise(function (resolve) {
      try {
        var obj = {};
        obj[KEY] = config;
        chrome.storage.local.set(obj, function () { resolve(); });
      } catch (e) {
        resolve();
      }
    });
  }

  return { KEY: KEY, DEFAULTS: DEFAULTS, load: load, save: save };
});
