# Don't Scroll Too Far

A browser extension that puts a daily time limit on distracting websites. When the time is up, the site is blocked until midnight.

![The popup, listing sites with their daily limits](store/screenshot-1.png)

- Instagram, X, TikTok, Facebook, YouTube, Reddit, Threads and Pinterest start at 30 minutes a day.
- Add, change or remove any site from the toolbar popup. A limit of 0 always blocks it.
- Time counts only while the site is in the focused window.
- Everything stays in your browser. See the [privacy policy](PRIVACY.md).

## Install

Download `dont-scroll-too-far.zip` from the [latest release](https://github.com/henriqfranco/dont-scroll-too-far/releases/latest). After installing, reload any tabs that were already open.

- **Chrome, Edge, Brave, Opera, Vivaldi:** unzip it, open `chrome://extensions`, turn on Developer mode, click "Load unpacked" and pick the unzipped folder.
- **Firefox 142+ and Zen:** open `about:debugging#/runtime/this-firefox`, click "Load Temporary Add-on" and pick the zip. It is removed when the browser restarts.
- **Safari (Mac, untested):** unzip it. In Settings > Advanced, show features for web developers. In the Developer tab, allow unsigned extensions, then click "Add Temporary Extension…" and pick the unzipped folder. It is removed after 24 hours or when Safari quits.

## Develop

Plain JavaScript with no dependencies or build step: load this folder in your browser as above. Firefox-based browsers installed as a Flatpak can only read the one file you pick, so give them the zip.

```bash
node test.js   # check the time and limit logic
./build.sh     # make dont-scroll-too-far.zip
```

To release, raise `version` in `manifest.json`, then push a matching tag such as `v1.0.1`.

## License

[MIT](LICENSE)
