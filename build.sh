#!/bin/sh
# Packs the extension into the one file that the stores and sandboxed browsers need.
cd "$(dirname "$0")" && zip -FS dont-scroll-too-far.zip manifest.json icon.png icon-store.png popup.html popup.js blocked.html blocked.js content.js shared.js style.css
