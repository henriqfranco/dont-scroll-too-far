// Run with: node test.js
const assert = require('node:assert');
const fs = require('node:fs');
const vm = require('node:vm');

let store = {};
let today = 'Mon Dec 28 2026';
const context = vm.createContext({
  URL,
  Date: class { toDateString() { return today; } },
  chrome: {
    storage: {
      local: {
        get: async () => structuredClone(store),
        set: async (items) => Object.assign(store, structuredClone(items)),
      },
    },
  },
});
vm.runInContext(fs.readFileSync(__dirname + '/shared.js', 'utf8'), context);
const { spend, parseSite } = context;

(async () => {
  // Defaults apply before anything is saved, and block at exactly the limit.
  assert.equal(await spend('www.instagram.com', 30 * 60 - 1), undefined);
  assert.equal(await spend('www.instagram.com', 1), 'instagram.com');
  assert.equal(await spend('instagram.com', 0), 'instagram.com');

  // Lookalike and unlisted hosts are left alone and not recorded.
  assert.equal(await spend('netflix.com', 99999), undefined); // ends in "x.com"
  assert.deepEqual(Object.keys(store.used.seconds), ['instagram.com']);

  // A new day starts from zero.
  today = 'Tue Dec 29 2026';
  assert.equal(await spend('instagram.com', 1), undefined);
  assert.deepEqual(store.used, { day: today, seconds: { 'instagram.com': 1 } });

  // Saved limits replace the defaults, 0 always blocks, and overlapping limits all count.
  store = { limits: { 'reddit.com': 0, 'google.com': 1, 'mail.google.com': 5 } };
  assert.equal(await spend('old.reddit.com', 0), 'reddit.com');
  assert.equal(await spend('instagram.com', 99999), undefined);
  assert.equal(await spend('mail.google.com', 60), 'google.com');

  assert.equal(parseSite(' https://www.twitch.tv/foo?a=1 '), 'twitch.tv');
  assert.equal(parseSite('News.YCombinator.com'), 'news.ycombinator.com');
  for (const bad of ['', 'twitch', 'not a site', 'https://']) assert.equal(parseSite(bad), undefined);

  console.log('ok');
})();
