// tweaks-app.jsx — Tweaks panel for the portfolio
// Loaded after tweaks-panel.jsx (which provides TweaksPanel, useTweaks, controls).

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#0070C0",
  "heroType": "serif-italic",
  "imageTreatment": "stylized",
  "darkHero": true,
  "showScrollHint": true
}/*EDITMODE-END*/;

const ACCENT_OPTIONS = [
  '#0070C0', // blue (default)
  '#7C3AED', // violet
  '#EA580C', // burnt orange
  '#10B981', // emerald
  '#E11D48', // rose
  '#F59E0B'  // amber
];

function accentLight(hex) {
  // Lighten by mixing with white in oklab-ish fashion via canvas
  // simpler: known mappings
  const map = {
    '#0070C0': '#4FA6E6',
    '#7C3AED': '#A78BFA',
    '#EA580C': '#FDBA74',
    '#0EA5E9': '#7DD3FC',
    '#10B981': '#6EE7B7',
    '#E11D48': '#FDA4AF',
    '#F59E0B': '#FCD34D'
  };
  return map[hex.toUpperCase()] || hex;
}

function accentLavender(hex) {
  const map = {
    '#0070C0': '#DCEDF9',
    '#7C3AED': '#EDE9FE',
    '#EA580C': '#FFEDD5',
    '#0EA5E9': '#E0F2FE',
    '#10B981': '#D1FAE5',
    '#E11D48': '#FFE4E6',
    '#F59E0B': '#FEF3C7'
  };
  return map[hex.toUpperCase()] || hex;
}

function PortfolioTweaks() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply CSS vars to :root
  React.useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--accent', t.accent);
    r.style.setProperty('--accent-l', accentLight(t.accent));
    r.style.setProperty('--accent-soft', accentLavender(t.accent));
    document.body.dataset.heroType = t.heroType;
    document.body.dataset.imageTreatment = t.imageTreatment;
    document.body.dataset.darkHero = t.darkHero ? '1' : '0';
    document.body.dataset.scrollHint = t.showScrollHint ? '1' : '0';
  }, [t.accent, t.heroType, t.imageTreatment, t.darkHero, t.showScrollHint]);

  return (
    <TweaksPanel>
      <TweakSection label="Theme" />
      <TweakColor
        label="Accent"
        value={t.accent}
        options={ACCENT_OPTIONS}
        onChange={(v) => setTweak('accent', v)}
      />
      <TweakToggle
        label="Dark hero"
        value={t.darkHero}
        onChange={(v) => setTweak('darkHero', v)}
      />

      <TweakSection label="Typography" />
      <TweakRadio
        label="Hero name"
        value={t.heroType}
        options={[
          { value: 'serif-italic', label: 'Serif' },
          { value: 'sans-bold', label: 'Sans' },
          { value: 'mono', label: 'Mono' }
        ]}
        onChange={(v) => setTweak('heroType', v)}
      />

      <TweakSection label="Project cards" />
      <TweakRadio
        label="Treatment"
        value={t.imageTreatment}
        options={[
          { value: 'stylized', label: 'Art' },
          { value: 'mono', label: 'Mono' },
          { value: 'abstract', label: 'Abstract' }
        ]}
        onChange={(v) => setTweak('imageTreatment', v)}
      />

      <TweakSection label="Hero" />
      <TweakToggle
        label="Scroll hint"
        value={t.showScrollHint}
        onChange={(v) => setTweak('showScrollHint', v)}
      />
    </TweaksPanel>
  );
}

// Mount
const tweakRoot = document.createElement('div');
tweakRoot.id = 'tweak-root';
document.body.appendChild(tweakRoot);
ReactDOM.createRoot(tweakRoot).render(<PortfolioTweaks />);
