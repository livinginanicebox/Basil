(() => {
  const { presets, normalize, defaults } = BasilSettings;
  const palettes = document.getElementById('palettes');
  const status = document.getElementById('status');
  let settings = normalize();
  function render() {
    for (const key of ['enabled', 'rounded', 'compact']) document.getElementById(key).checked = settings[key];
    palettes.replaceChildren();
    for (const [id, p] of Object.entries(presets)) {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'palette'; button.setAttribute('role', 'radio');
      button.setAttribute('aria-checked', String(id === settings.preset));
      const swatch = document.createElement('span'); swatch.className = 'swatch'; swatch.style.background = p.background;
      for (const color of [p.surface, p.elevated, p.accent]) { const dot = document.createElement('i'); dot.style.background = color; swatch.appendChild(dot); }
      const name = document.createElement('span'); name.className = 'palette-name'; name.textContent = p.name;
      if (id === settings.preset) { const check = document.createElement('span'); check.className = 'check'; check.textContent = '✓'; name.appendChild(check); }
      button.append(swatch, name);
      button.addEventListener('click', () => update({ preset: id }));
      palettes.appendChild(button);
    }
  }
  function update(change) {
    settings = normalize({ ...settings, ...change }); render();
    chrome.storage.local.set({ basilSettings: settings }, () => { status.textContent = chrome.runtime.lastError ? 'Could not save settings. Please try again.' : ''; });
  }
  for (const key of ['enabled', 'rounded', 'compact']) document.getElementById(key).addEventListener('change', e => update({ [key]: e.target.checked }));
  document.getElementById('reset').addEventListener('click', () => update(defaults));
  chrome.storage.onChanged.addListener((changes, area) => { if (area === 'local' && changes.basilSettings) { settings = normalize(changes.basilSettings.newValue); render(); } });
  chrome.storage.local.get('basilSettings', result => { if (chrome.runtime.lastError) status.textContent = 'Could not load settings.'; else { settings = normalize(result.basilSettings); render(); } });
})();
