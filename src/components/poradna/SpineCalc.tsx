"use client";

import { useState } from 'react';
import { num } from '@/content/paper';

// objem papíru (cm³/g): tloušťka listu v mm = gramáž × objem / 1000
const PAPERS = [
  { id: 'lesk', label: 'Křída lesklá', vol: 0.85 },
  { id: 'mat', label: 'Křída matná', vol: 1.0 },
  { id: 'ofset', label: 'Ofset', vol: 1.25 },
  { id: 'objem', label: 'Objemový (knižní)', vol: 1.8 },
];
const GSM = [70, 80, 90, 100, 115, 135, 150, 170];

type Bind = 'V1' | 'V2' | 'V4' | 'V8';
const BINDS: { id: Bind; label: string }[] = [
  { id: 'V1', label: 'V1 sešitá' },
  { id: 'V2', label: 'V2 lepená' },
  { id: 'V4', label: 'V4 šitá nití' },
  { id: 'V8', label: 'V8 tuhé desky' },
];

const COVER = 0.25; // mm – obálka 250–300 g
const BOARD = 2; // mm – knižní lepenka

// Počet stran + papír + vazba → tloušťka bloku a šířka hřbetu pro obálku
export default function SpineCalc() {
  const [pages, setPages] = useState(96);
  const [paper, setPaper] = useState('mat');
  const [gsm, setGsm] = useState(115);
  const [bind, setBind] = useState<Bind>('V2');

  const vol = PAPERS.find((p) => p.id === paper)!.vol;
  const sheet = (gsm * vol) / 1000; // mm na list
  const even = Math.ceil(pages / 2) * 2;
  const block = (even / 2) * sheet;
  const spine = bind === 'V8' ? block + 2 * BOARD + 1 : bind === 'V1' ? 0 : block + 2 * COVER;
  const step = bind === 'V1' ? 4 : bind === 'V2' ? 2 : 16;
  const fixed = Math.ceil(pages / step) * step;

  const warn =
    bind === 'V1' && block > 5
      ? 'Na sešitou vazbu je blok moc silný: brožura se špatně zavírá a vnitřní listy vylézají ven. Zvolte V2, nebo tenčí papír.'
      : bind === 'V2' && spine < 3
        ? 'Hřbet pod 3 mm většina tiskáren lepenou vazbou nezpracuje. Přidejte strany, zvolte silnější papír, nebo sešitou vazbu.'
        : bind === 'V4' && spine < 4
          ? 'Tak tenký blok se nití obvykle nešije. Na brožuru stačí V1 nebo V2.'
          : null;

  // náhled hřbetu: 4 px na mm, u silných knih se zmenší, aby se vešel
  const mm = bind === 'V1' ? block : spine;
  const S = Math.min(4, 55 / Math.max(mm, 1));
  const w = Math.max(mm * S, 2);

  return (
    <div className="calc">
      <fieldset className="calc-field">
        <legend>Vazba</legend>
        <div className="calc-seg">
          {BINDS.map((b) => (
            <button key={b.id} type="button" className={bind === b.id ? 'on' : ''} aria-pressed={bind === b.id} onClick={() => setBind(b.id)}>
              {b.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="calc-field">
        <legend>Papír vnitřního bloku</legend>
        <div className="calc-presets">
          {PAPERS.map((p) => (
            <button key={p.id} type="button" className={`calc-chip ${paper === p.id ? 'on' : ''}`} aria-pressed={paper === p.id} onClick={() => setPaper(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="calc-inputs">
        <label className="calc-field">
          <span>Počet stran</span>
          <input type="number" min={4} max={1200} value={pages} onChange={(e) => setPages(Math.min(1200, Math.max(0, Number(e.target.value) || 0)))} />
        </label>
        <label className="calc-field">
          <span>Gramáž (g/m²)</span>
          <select value={gsm} onChange={(e) => setGsm(Number(e.target.value))}>
            {GSM.map((g) => (
              <option key={g} value={g}>
                {g} g
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="calc-out sp-out" aria-live="polite">
        <figure className="sp-fig" aria-hidden="true">
          <svg viewBox="0 0 200 150" width={200} height={150}>
            <rect x={60} y={14} width={110} height={122} rx={2} className="sp-page" />
            <rect x={60 - w} y={14} width={w} height={122} rx={bind === 'V8' ? 3 : 1} className={`sp-spine ${bind === 'V8' ? 'hard' : ''}`} />
            {bind === 'V1' && <path d="M58 50 v10 M58 90 v10" className="sp-staple" />}
            {bind === 'V4' && <path d={`M${60 - w / 2} 30 v90`} className="sp-thread" />}
            <text x={60 - w / 2} y={148} textAnchor="middle" className="sp-label">
              {bind === 'V1' ? `${num(block, 1)} mm` : `${num(spine, 1)} mm`}
            </text>
          </svg>
          <figcaption>náhled hřbetu</figcaption>
        </figure>
        <div className="sp-info">
          <dl className="calc-grid sp-grid">
            <div className="main">
              <dt>{bind === 'V1' ? 'Tloušťka v přehybu' : 'Šířka hřbetu'}</dt>
              <dd>{num(bind === 'V1' ? block : spine, 1)} mm</dd>
            </div>
            <div>
              <dt>Blok</dt>
              <dd>{num(block, 1)} mm</dd>
            </div>
            <div>
              <dt>Jeden list</dt>
              <dd>{num(sheet * 1000)} µm</dd>
            </div>
            <div>
              <dt>Počet stran</dt>
              <dd>{fixed === pages ? `${num(pages)} ✓` : `doplnit na ${num(fixed)}`}</dd>
            </div>
          </dl>
          <p className="calc-note">
            {warn ? `${warn} ` : ''}
            {bind === 'V1'
              ? 'Sešitá vazba hřbet nemá, počet stran musí být násobek 4.'
              : bind === 'V2'
                ? 'K bloku je přičtená obálka. Přesnou šířku hřbetu si vždycky potvrďte u tiskárny, papíry stejné gramáže se liší.'
                : bind === 'V4'
                  ? 'Šije se po složkách, ideálně po 16 stranách. Nitě přidají zlomek milimetru.'
                  : 'Hřbet desek je orientační: blok, dvě lepenky po 2 mm a rezerva. Přesný rozměr potahu dá knihárna.'}
          </p>
        </div>
      </div>
    </div>
  );
}
