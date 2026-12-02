"use client";

import { useState } from 'react';
import { num } from '@/content/paper';

const WEEKS = 4.33; // průměrný počet týdnů v měsíci

type Task = { id: string; label: string; n: number; before: number; after: number };

// Výchozí hodnoty jsou modelový odhad pro malou firmu, ne naměřená data. Návštěvník je přepíše podle sebe.
const TASKS: Task[] = [
  { id: 'doklady', label: 'Přepis objednávek a faktur z PDF do systému', n: 30, before: 6, after: 1.5 },
  { id: 'popisky', label: 'Popisky produktů z tabulky parametrů', n: 10, before: 25, after: 6 },
  { id: 'nabidky', label: 'Cenové nabídky podle ceníku', n: 6, before: 40, after: 15 },
  { id: 'report', label: 'Pravidelný report z tabulek', n: 1, before: 120, after: 25 },
  { id: 'smernice', label: 'Dohledání ve smlouvách a směrnicích', n: 15, before: 10, after: 3 },
  { id: 'preklady', label: 'Překlady produktových listů a návodů', n: 5, before: 45, after: 12 },
];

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

const days = (d: number) => (d === 1 ? 'pracovní den' : d > 1 && d < 5 ? 'pracovní dny' : 'pracovních dní');
// Zaokrouhlení na krok bez „−0“
const round = (n: number, step = 1) => Math.round(n / step) * step || 0;
const months = (m: number) => (m === 1 ? 'měsíc' : m < 5 ? 'měsíce' : 'měsíců');

// Opakované úlohy: kolikrát týdně × (minuty dnes − minuty s AI) → ušetřené hodiny a peníze proti nákladům na AI
export default function AiSavings() {
  const [tasks, setTasks] = useState<Task[]>(TASKS.slice(0, 2));
  const [rate, setRate] = useState(450);
  const [aiCost, setAiCost] = useState(2000);
  const [setupH, setSetupH] = useState(30);

  const toggle = (t: Task) =>
    setTasks((ts) => (ts.some((x) => x.id === t.id) ? ts.filter((x) => x.id !== t.id) : [...ts, t]));
  const edit = (id: string, key: 'n' | 'before' | 'after', v: number) =>
    setTasks((ts) => ts.map((x) => (x.id === id ? { ...x, [key]: v } : x)));

  // Rozdíl může být i záporný: úloha, která s AI trvá déle, ubírá z celkové úspory
  const rows = tasks.map((t) => ({ ...t, saved: (t.n * WEEKS * (t.before - t.after)) / 60 }));
  const savedMonth = rows.reduce((a, r) => a + r.saved, 0);
  const value = savedMonth * rate;
  const net = value - aiCost;
  const setup = setupH * rate;
  const payback = net > 0 ? setup / net : Infinity; // návratnost jen při kladném přínosu
  const sorted = [...rows].sort((a, b) => b.saved - a.saved);
  const top = sorted[0];
  const slower = sorted.filter((r) => r.saved < 0);
  const worst = sorted[sorted.length - 1];
  const yearDays = Math.round((savedMonth * 12) / 8);
  const hours = Math.abs(savedMonth);
  const slowerNote =
    slower.length > 0
      ? ` U úlohy „${slower[slower.length - 1].label}“ ale AI vychází pomaleji než ruční práce. Tu bych zatím nechal na lidech.`
      : '';

  return (
    <div className="calc">
      <fieldset className="calc-field">
        <legend>Které úlohy se u vás opakují</legend>
        <div className="calc-presets">
          {TASKS.map((t) => {
            const on = tasks.some((x) => x.id === t.id);
            return (
              <button key={t.id} type="button" className={`calc-chip ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => toggle(t)}>
                {t.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {rows.length > 0 && (
        <div className="ais-rows">
          <p className="ais-head" aria-hidden="true">
            <span>Úloha</span>
            <span>Kolikrát týdně</span>
            <span>Minut dnes</span>
            <span>Minut s AI vč. kontroly</span>
          </p>
          {rows.map((r) => (
            <fieldset key={r.id} className="ais-row">
              <legend>{r.label}</legend>
              <Num label="Kolikrát týdně" value={r.n} set={(v) => edit(r.id, 'n', v)} max={1000} />
              <Num label="Minut dnes" value={r.before} set={(v) => edit(r.id, 'before', v)} max={600} step={0.5} />
              <Num label="Minut s AI" value={r.after} set={(v) => edit(r.id, 'after', v)} max={600} step={0.5} />
            </fieldset>
          ))}
        </div>
      )}

      <div className="calc-inputs">
        <Num label="Cena hodiny práce (Kč)" value={rate} set={setRate} max={5000} step={50} />
        <Num label="AI nástroje měsíčně (Kč)" value={aiCost} set={setAiCost} max={100000} step={100} />
        <Num label="Nastavení a zaučení (h)" value={setupH} set={setSetupH} max={500} />
      </div>

      <div className="calc-out" aria-live="polite">
        <dl className="calc-grid ais-grid">
          <div className="main">
            <dt>{savedMonth < 0 ? 'Práce navíc' : 'Ušetřený čas'}</dt>
            <dd className={savedMonth < 0 ? 'neg' : undefined}>{num(round(hours, hours < 10 ? 0.1 : 1), 1)} h měsíčně</dd>
          </div>
          <div>
            <dt>Hodnota času</dt>
            <dd className={value < 0 ? 'neg' : undefined}>{num(round(value, 100)).replace('-', '−')} Kč</dd>
          </div>
          <div>
            <dt>AI nástroje</dt>
            <dd>{num(aiCost)} Kč</dd>
          </div>
          <div>
            <dt>Čistý přínos</dt>
            <dd className={net < 0 ? 'neg' : undefined}>{num(round(net, 100)).replace('-', '−')} Kč</dd>
          </div>
        </dl>
        <div className="ais-bar" aria-hidden="true">
          <span className="cost" style={{ width: `${Math.min(100, (aiCost / Math.max(value, aiCost, 1)) * 100)}%` }} />
          <span className="val" style={{ width: `${Math.min(100, (Math.max(0, value) / Math.max(value, aiCost, 1)) * 100)}%` }} />
        </div>
        <p className="calc-note">
          {rows.length === 0
            ? 'Vyberte aspoň jednu úlohu.'
            : savedMonth < 0
              ? `S AI by vybrané úlohy zabraly o ${num(round(hours, 0.1), 1)} h měsíčně víc než dnes. Nejvíc času by stála úloha „${worst.label}“. Tam AI zatím nenasazujte, nebo nejdřív vylaďte zadání a podklady.`
              : savedMonth < 1
                ? `U těchhle čísel AI skoro nic neušetří. Zkuste úlohu, která se opakuje častěji.${slowerNote}`
                : net <= 0
                  ? `Ušetřený čas zatím nepokryje náklady na AI. Začněte jednou úlohou a jen s lidmi, kteří ji dělají nejčastěji.${slowerNote}`
                  : `Za rok je to asi ${num(Math.round(savedMonth * 12))} hodin, tedy ${num(yearDays)} ${days(yearDays)}. Nejvíc přinese ${top.label.charAt(0).toLowerCase() + top.label.slice(1)} (${num(Math.round(top.saved))} h měsíčně). Nastavení a zaučení se vrátí ${payback < 1 ? 'během prvního měsíce' : `asi za ${num(Math.ceil(payback))} ${months(Math.ceil(payback))}`}.${slowerNote}`}{' '}
          Výchozí čísla jsou můj odhad pro malou firmu, přepište je podle sebe. Nejpřesnější je jednu úlohu týden stopovat.
        </p>
      </div>
    </div>
  );
}
