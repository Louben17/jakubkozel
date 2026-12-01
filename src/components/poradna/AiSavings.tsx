"use client";

import { useState } from 'react';
import { num } from '@/content/paper';

const WEEKS = 4.33; // průměrný počet týdnů v měsíci

const TASKS = [
  { label: 'E-maily a odpovědi zákazníkům', h: 4 },
  { label: 'Texty, nabídky, popisky', h: 3 },
  { label: 'Hledání v dokumentech', h: 2 },
  { label: 'Zápisy z porad', h: 1.5 },
  { label: 'Překlady', h: 1 },
];

const SAVINGS = [10, 20, 30, 40];

function Num({
  label,
  value,
  set,
  min = 0,
  max,
  step = 1,
}: {
  label: string;
  value: number;
  set: (v: number) => void;
  min?: number;
  max: number;
  step?: number;
}) {
  return (
    <label className="calc-field">
      <span>{label}</span>
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => set(Math.min(max, Math.max(min, Number(e.target.value) || 0)))}
      />
    </label>
  );
}

// Lidé × hodiny týdně × úspora → ušetřený čas a peníze proti ceně licencí a zaučení
export default function AiSavings() {
  const [people, setPeople] = useState(5);
  const [tasks, setTasks] = useState<string[]>([TASKS[0].label, TASKS[1].label]);
  const [extra, setExtra] = useState(0);
  const [saving, setSaving] = useState(20);
  const [rate, setRate] = useState(450);
  const [licence, setLicence] = useState(600);
  const [training, setTraining] = useState(6);

  const toggle = (l: string) => setTasks((ts) => (ts.includes(l) ? ts.filter((x) => x !== l) : [...ts, l]));
  const hoursWeek = TASKS.filter((t) => tasks.includes(t.label)).reduce((a, t) => a + t.h, 0) + extra;

  const savedMonth = people * hoursWeek * WEEKS * (saving / 100);
  const value = savedMonth * rate;
  const cost = people * licence;
  const net = value - cost;
  const setup = people * training * rate;
  const payback = net > 0 ? setup / net : Infinity;

  return (
    <div className="calc">
      <fieldset className="calc-field">
        <legend>Na co chcete AI používat (hodin týdně na člověka)</legend>
        <div className="calc-presets">
          {TASKS.map((t) => {
            const on = tasks.includes(t.label);
            return (
              <button key={t.label} type="button" className={`calc-chip ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => toggle(t.label)}>
                {t.label} · {num(t.h, 1)} h
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="calc-inputs">
        <Num label="Lidí v týmu" value={people} set={setPeople} min={1} max={500} />
        <Num label="Další hodiny týdně" value={extra} set={setExtra} max={40} step={0.5} />
        <Num label="Cena hodiny práce (Kč)" value={rate} set={setRate} max={5000} step={50} />
        <Num label="Licence na osobu / měsíc (Kč)" value={licence} set={setLicence} max={10000} step={50} />
        <Num label="Zaučení na osobu (h)" value={training} set={setTraining} max={80} />
      </div>

      <fieldset className="calc-field">
        <legend>Kolik času AI na těch úlohách ušetří</legend>
        <div className="calc-seg">
          {SAVINGS.map((s) => (
            <button key={s} type="button" className={saving === s ? 'on' : ''} aria-pressed={saving === s} onClick={() => setSaving(s)}>
              {s} %
            </button>
          ))}
        </div>
      </fieldset>

      <div className="calc-out" aria-live="polite">
        <dl className="calc-grid ais-grid">
          <div className="main">
            <dt>Ušetřený čas</dt>
            <dd>{num(Math.round(savedMonth))} h měsíčně</dd>
          </div>
          <div>
            <dt>Hodnota času</dt>
            <dd>{num(Math.round(value / 100) * 100)} Kč</dd>
          </div>
          <div>
            <dt>Licence</dt>
            <dd>{num(cost)} Kč</dd>
          </div>
          <div>
            <dt>Čistý přínos</dt>
            <dd className={net < 0 ? 'neg' : undefined}>{num(Math.round(net / 100) * 100)} Kč</dd>
          </div>
        </dl>
        <div className="ais-bar" aria-hidden="true">
          <span className="cost" style={{ width: `${Math.min(100, (cost / Math.max(value, cost, 1)) * 100)}%` }} />
          <span className="val" style={{ width: `${Math.min(100, (value / Math.max(value, cost, 1)) * 100)}%` }} />
        </div>
        <p className="calc-note">
          {hoursWeek === 0
            ? 'Vyberte aspoň jednu úlohu nebo doplňte hodiny.'
            : net <= 0
              ? 'Při těchhle číslech se licence pro všechny nevyplatí. Začněte s menší skupinou lidí, kteří na takových úlohách tráví nejvíc času.'
              : `Zaučení (${num(people * training)} h práce týmu) se vrátí asi za ${payback < 1 ? 'necelý měsíc' : `${num(Math.ceil(payback))} ${Math.ceil(payback) < 5 ? 'měsíce' : 'měsíců'}`}.`}{' '}
          Odhad počítá jen s časem. Na začátku volte spíš nižší úsporu: lidé se s AI teprve učí a část času padne na
          kontrolu výsledků.
        </p>
      </div>
    </div>
  );
}
