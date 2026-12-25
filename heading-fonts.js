/* Heading fonts for the guest pages (QR save page + client gallery), chosen per event on the booth dashboard.
   All are free fonts (SIL Open Font License); the files live in fonts/. Only the chosen one is downloaded. */
window.HFONTS = {
  inter:      { label: 'Inter — clean (default)',      file: null,                weight: 700, upper: true,  spacing: '-0.01em', scale: 1 },
  playfair:   { label: 'Playfair — classic serif',     file: 'h-playfair.woff2',   weight: 600, upper: false, spacing: '0',       scale: 1.15 },
  cormorant:  { label: 'Cormorant — elegant serif',    file: 'h-cormorant.woff2',  weight: 600, upper: false, spacing: '0',       scale: 1.3 },
  dmserif:    { label: 'DM Serif — bold serif',        file: 'h-dmserif.woff2',    weight: 400, upper: false, spacing: '0',       scale: 1.15 },
  abril:      { label: 'Abril Fatface — editorial',    file: 'h-abril.woff2',      weight: 400, upper: false, spacing: '0.01em',  scale: 1.1 },
  bebas:      { label: 'Bebas Neue — tall & modern',   file: 'h-bebas.woff2',      weight: 400, upper: true,  spacing: '0.03em',  scale: 1.35 },
  josefin:    { label: 'Josefin Sans — minimal',       file: 'h-josefin.woff2',    weight: 600, upper: true,  spacing: '0.08em',  scale: 0.95 },
  greatvibes: { label: 'Great Vibes — script',         file: 'h-greatvibes.woff2', weight: 400, upper: false, spacing: '0',       scale: 1.6 }
};
/* Sets CSS variables on an element (default: the page) for the chosen font:
   --hFamily, --hWeight, --hTransform, --hSpacing, --hScale. base = folder holding the font files. */
window.applyHeadingFont = function (key, el, base) {
  var f = window.HFONTS[key]; el = el || document.documentElement; base = base || 'fonts/';
  if (!f) return false;
  var fam = 'Inter';
  if (f.file) {
    fam = 'H-' + key;
    if (!document.getElementById('hf-' + key)) {
      var st = document.createElement('style'); st.id = 'hf-' + key;
      st.textContent = "@font-face{font-family:'" + fam + "';font-weight:" + f.weight + ";src:url(" + base + f.file + ") format('woff2');font-display:swap}";
      document.head.appendChild(st);
    }
  }
  el.style.setProperty('--hFamily', "'" + fam + "', Inter, Georgia, serif");
  el.style.setProperty('--hWeight', f.weight);
  el.style.setProperty('--hTransform', f.upper ? 'uppercase' : 'none');
  el.style.setProperty('--hSpacing', f.spacing);
  el.style.setProperty('--hScale', f.scale);
  return true;
};
