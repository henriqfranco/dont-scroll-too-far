const form = document.querySelector('form');
const list = document.querySelector('ul');
const template = document.querySelector('template');

function row(site, minutes, seconds = 0) {
  const li = template.content.firstElementChild.cloneNode(true);
  const input = li.querySelector('input');
  const remove = li.querySelector('button');

  function paint() {
    const over = isOver(minutes, seconds);
    li.classList.toggle('over', over);
    li.style.setProperty('--used', over ? 1 : seconds / (minutes * 60));
    const used = Math.floor(seconds / 60);
    li.querySelector('small').textContent = over ? 'Limit reached' : used ? `${used} min used` : '';
  }

  li.querySelector('b').textContent = site;
  input.value = minutes;
  input.setAttribute('aria-label', `Minutes a day on ${site}`);
  remove.setAttribute('aria-label', `Remove limit for ${site}`);

  input.addEventListener('change', async () => {
    if (!input.reportValidity()) return;
    minutes = input.valueAsNumber;
    paint();
    const { limits } = await load();
    limits[site] = minutes;
    await browser.storage.local.set({ limits });
  });

  remove.addEventListener('click', async () => {
    const { limits } = await load();
    delete limits[site];
    await browser.storage.local.set({ limits });
    li.remove();
    form.site.focus();
  });

  paint();
  return li;
}

async function render() {
  const { limits, used } = await load();
  // Sorted because Chrome's storage doesn't keep insertion order and Firefox's does.
  list.replaceChildren(...Object.entries(limits).sort().map(([site, minutes]) => row(site, minutes, used.seconds[site])));
}

form.site.addEventListener('input', () => form.site.setCustomValidity(''));

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const site = parseSite(form.site.value);
  if (!site) {
    form.site.setCustomValidity('Enter a site address, like twitch.tv');
    form.site.reportValidity();
    return;
  }
  const { limits } = await load();
  limits[site] = form.minutes.valueAsNumber;
  await browser.storage.local.set({ limits });
  form.reset();
  render();
});

render();
