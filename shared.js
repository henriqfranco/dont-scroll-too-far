globalThis.browser ??= chrome;

// Minutes per day.
const DEFAULT_LIMITS = {
  'instagram.com': 30,
  'x.com': 30,
  'tiktok.com': 30,
  'facebook.com': 30,
  'youtube.com': 30,
  'reddit.com': 30,
  'threads.com': 30,
  'pinterest.com': 30,
};

async function load() {
  const { limits = DEFAULT_LIMITS, used } = await browser.storage.local.get(['limits', 'used']);
  const day = new Date().toDateString();
  return { limits, used: used?.day === day ? used : { day, seconds: {} } };
}

const isOver = (minutes, seconds = 0) => seconds >= minutes * 60;

// Adds time to every limit covering this host; returns the site that is over its limit, if any.
async function spend(host, seconds) {
  const { limits, used } = await load();
  const sites = Object.keys(limits).filter((site) => host === site || host.endsWith('.' + site));
  if (sites.length && seconds) {
    for (const site of sites) used.seconds[site] = (used.seconds[site] ?? 0) + seconds;
    await browser.storage.local.set({ used });
  }
  return sites.find((site) => isOver(limits[site], used.seconds[site]));
}

// "https://www.twitch.tv/foo" -> "twitch.tv"; undefined if it isn't a site address.
function parseSite(text) {
  text = text.trim();
  try {
    const { hostname } = new URL(text.includes('://') ? text : 'https://' + text);
    if (hostname.includes('.')) return hostname.replace(/^www\./, '');
  } catch {}
}
