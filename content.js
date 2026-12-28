async function check(seconds) {
  if (!browser.runtime?.id) return clearInterval(timer); // extension was updated or removed under this tab
  if (await spend(location.hostname, seconds)) {
    location.replace(browser.runtime.getURL('blocked.html') + '?url=' + encodeURIComponent(location.href));
  }
}

// shortcut: only the focused window counts, so a video playing beside your work is free; use visibilityState if that gets abused.
const timer = setInterval(() => document.hasFocus() && check(1), 1000);
check(0);
