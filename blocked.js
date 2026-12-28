const url = new URL(new URLSearchParams(location.search).get('url'));
document.querySelector('b').textContent = url.hostname.replace(/^www\./, '');
// Any website can open this page with its own ?url=, so never link to javascript: and the like.
if (/^https?:$/.test(url.protocol)) document.querySelector('a').href = url;
