/* Shared, deliberately small settings schema. No remote code or arbitrary CSS. */
(function (root) {
  const presets = {
    basil: { name: 'Basil', background: '#111a16', surface: '#1c2b23', elevated: '#293d30', text: '#f2f6ef', muted: '#a8bdab', accent: '#b8ef88' },
    midnight: { name: 'Midnight', background: '#111321', surface: '#1d2135', elevated: '#2a304a', text: '#f2f3ff', muted: '#b0b6d0', accent: '#a8aaff' },
    rose: { name: 'Afterglow', background: '#201418', surface: '#342127', elevated: '#49303a', text: '#fff1f2', muted: '#d2adb5', accent: '#ffa9b3' },
    ocean: { name: 'Deep blue', background: '#101c22', surface: '#1b3039', elevated: '#29444e', text: '#effaff', muted: '#a9c6d0', accent: '#82d9e5' }
  };
  const defaults = { enabled: true, preset: 'basil', rounded: true, compact: false };
  function normalize(value) {
    value = value && typeof value === 'object' ? value : {};
    return {
      enabled: typeof value.enabled === 'boolean' ? value.enabled : defaults.enabled,
      preset: Object.hasOwn(presets, value.preset) ? value.preset : defaults.preset,
      rounded: typeof value.rounded === 'boolean' ? value.rounded : defaults.rounded,
      compact: typeof value.compact === 'boolean' ? value.compact : defaults.compact
    };
  }
  root.BasilSettings = { presets, defaults, normalize };
})(globalThis);
