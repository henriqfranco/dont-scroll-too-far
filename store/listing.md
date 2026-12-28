# Store listing

Text to paste into the stores' submission forms.

**Name:** Don't Scroll Too Far

**Summary:** Daily time limits for social media and any other site that eats your day.

**Category:** Productivity (Firefox: Other)

**Description:**

> Put a daily time limit on the sites that eat your day. When the time is up, the site is blocked until midnight.
>
> Popular social media sites come with a 30-minute limit, so it works as soon as you install it. Add any other website, change the minutes, or remove a limit from the toolbar popup. Set a limit to 0 to block a site completely.
>
> Time counts only while the site is in the window you are using, so a forgotten background tab doesn't use up your day.
>
> No account, no ads, no tracking. Your limits and times never leave your browser. Free and open source: https://github.com/henriqfranco/dont-scroll-too-far

**Website:** https://github.com/henriqfranco/dont-scroll-too-far

**Support:** https://github.com/henriqfranco/dont-scroll-too-far/issues

**Privacy policy:** https://github.com/henriqfranco/dont-scroll-too-far/blob/main/PRIVACY.md

**License:** MIT

**Images:** `screenshot-1.png` to `screenshot-3.png` (1280x800), `promo.png` (440x280)

## Chrome and Edge privacy questions

**Single purpose:** Limit how much time the user spends each day on websites they choose.

**Why `storage`:** Saves the user's list of sites and limits, and the seconds spent today on those sites.

**Why access to all sites:** The user can set a limit on any website, so the extension has to run on every page to compare its address with their list, count the time, and show the block page. It does not read page content.

**Remote code:** No.

**Data collected:** Tick "Web history". Chrome requires this even though the data stays on the device.

**Certifications:** Tick all three. The data is not sold, not used for anything else, and not used for credit decisions.

## Notes for reviewers

No build step: the submitted files are the source. To test quickly, open the popup, set a site's limit to 1 minute, and stay on that site for a minute.
