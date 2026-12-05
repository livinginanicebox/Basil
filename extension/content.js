(() => {
  const ID = 'basil-spotify-styles';
  function apply(raw) {
    const settings = BasilSettings.normalize(raw);
    let style = document.getElementById(ID);
    if (!settings.enabled) { if (style) style.remove(); return; }
    const p = BasilSettings.presets[settings.preset];
    if (!style) {
      style = document.createElement('style');
      style.id = ID;
      (document.head || document.documentElement).appendChild(style);
    }
    // Spotify uses these design tokens in much of its web player. Selectors may
    // change when Spotify ships a new UI; the official client remains unmodified.
    style.textContent = `
      :root, body, #main {
        --background-base: ${p.background} !important;
        --background-highlight: ${p.surface} !important;
        --background-press: ${p.elevated} !important;
        --background-elevated-base: ${p.surface} !important;
        --background-elevated-highlight: ${p.elevated} !important;
        --background-tinted-base: ${p.surface} !important;
        --background-tinted-highlight: ${p.elevated} !important;
        --essential-base: ${p.text} !important;
        --essential-subdued: ${p.muted} !important;
        --essential-bright-accent: ${p.accent} !important;
        --text-base: ${p.text} !important;
        --text-subdued: ${p.muted} !important;
        --text-bright-accent: ${p.accent} !important;
        --decorative-base: ${p.text} !important;
        --spice-main: ${p.background};
        color-scheme: dark;
      }
      ${settings.rounded ? '[data-testid="rootlist-container"], [data-testid="main-view-container"], [data-testid="now-playing-widget"] { border-radius: 14px !important; overflow: hidden; }' : ''}
      ${settings.compact ? '[data-testid="tracklist-row"] { min-height: 42px !important; height: 42px !important; }' : ''}
    `;
  }
  // Listen before reading so changes from the popup are reflected in open tabs.
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.basilSettings) apply(changes.basilSettings.newValue);
  });
  chrome.storage.local.get('basilSettings', result => {
    if (!chrome.runtime.lastError) apply(result.basilSettings);
  });
})();
