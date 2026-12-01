"use client";

import { useState } from 'react';
import { num } from '@/content/paper';

const PLACES = [
  { label: 'Fotka přes celou šířku', css: 1440, budget: 350 },
  { label: 'Obrázek v textu', css: 800, budget: 150 },
  { label: 'Karta ve mřížce', css: 400, budget: 80 },
  { label: 'Náhled', css: 200, budget: 30 },
];

const RATIOS = [
  { label: '16 : 9', r: 16 / 9 },
  { label: '3 : 2', r: 3 / 2 },
  { label: '4 : 3', r: 4 / 3 },
  { label: '1 : 1', r: 1 },
];

// orientační bajty na pixel u běžné fotky při kvalitě kolem 75
const FORMATS = [
  { id: 'jpg', label: 'JPEG', bpp: 0.13 },
  { id: 'webp', label: 'WebP', bpp: 0.085 },
  { id: 'avif', label: 'AVIF', bpp: 0.06 },
];

const MAX_W = 2560;

// Šířka na stránce × hustota displeje → rozměr souboru a odhad velikosti v kB
export default function WebImageSize() {
  const [css, setCss] = useState(800);
  const [dpr, setDpr] = useState(2);
  const [ratio, setRatio] = useState(RATIOS[1].r);

  const budget = PLACES.find((p) => p.css === css)?.budget ?? (css >= 1200 ? 350 : css >= 600 ? 150 : 80);
  const w = Math.min(MAX_W, Math.round(css * dpr));
  const h = Math.round(w / ratio);
  const sizes = FORMATS.map((f) => ({ ...f, kb: Math.round((w * h * f.bpp) / 1024 / 5) * 5 }));
  const top = Math.max(...sizes.map((s) => s.kb), budget);
  const small = Math.round(Math.min(css, 480) * 2); // mobil s hustotou 2×

  return (
    <div className="calc">
      <fieldset className="calc-field">
        <legend>Kde bude obrázek</legend>
        <div className="calc-presets">
          {PLACES.map((p) => (
            <button key={p.label} type="button" className={`calc-chip ${p.css === css ? 'on' : ''}`} aria-pressed={p.css === css} onClick={() => setCss(p.css)}>
              {p.label} · {num(p.css)} px
            </button>
          ))}
        </div>
      </fieldset>

      <div className="calc-inputs">
        <label className="calc-field">
          <span>Šířka na stránce (px)</span>
          <input type="number" min={50} max={2560} value={css} onChange={(e) => setCss(Math.min(2560, Math.max(0, Number(e.target.value) || 0)))} />
        </label>
        <fieldset className="calc-field">
          <legend>Displej</legend>
          <div className="calc-seg">
            {[1, 2, 3].map((d) => (
              <button key={d} type="button" className={dpr === d ? 'on' : ''} aria-pressed={dpr === d} onClick={() => setDpr(d)}>
                {d}×
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="calc-field">
          <legend>Poměr stran</legend>
          <div className="calc-seg">
            {RATIOS.map((r) => (
              <button key={r.label} type="button" className={ratio === r.r ? 'on' : ''} aria-pressed={ratio === r.r} onClick={() => setRatio(r.r)}>
                {r.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="calc-out" aria-live="polite">
        <dl className="calc-grid wis-grid">
          <div className="main">
            <dt>Rozměr souboru</dt>
            <dd>
              {num(w)} × {num(h)} px
            </dd>
          </div>
          <div>
            <dt>Menší verze pro mobil</dt>
            <dd>
              {num(Math.min(small, w))} × {num(Math.round(Math.min(small, w) / ratio))} px
            </dd>
          </div>
          <div>
            <dt>Rozumný limit</dt>
            <dd>do {num(budget)} kB</dd>
          </div>
        </dl>
        <ul className="wis-bars">
          {sizes.map((s) => (
            <li key={s.id} className={s.kb <= budget ? 'ok' : 'over'}>
              <span className="wis-name">{s.label}</span>
              <span className="wis-track">
                <span className="wis-fill" style={{ width: `${(s.kb / top) * 100}%` }} />
                <span className="wis-limit" style={{ left: `${(budget / top) * 100}%` }} aria-hidden="true" />
              </span>
              <span className="wis-kb">≈ {num(Math.max(5, s.kb))} kB</span>
            </li>
          ))}
        </ul>
        <p className="calc-note">
          {css * dpr > MAX_W
            ? `Víc než ${num(MAX_W)} px na šířku nemá smysl, rozdíl na displeji nikdo nepozná. `
            : ''}
          Velikosti jsou odhad pro běžnou fotku při kvalitě kolem 75. Hladké nebe vyjde menší, tráva nebo listí větší. Svislá
          čárka je limit, nad kterým už obrázek znatelně zpomalí načítání na mobilu.
        </p>
      </div>
    </div>
  );
}
