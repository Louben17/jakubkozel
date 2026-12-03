"use client";

import { useState } from 'react';
import { num } from '@/content/paper';

type Opt = { l: string; v: number };
type Q = { id: string; label: string; opts: Opt[] };

// Vhodnost procesu pro automatizaci: frekvence, podoba vstupu, jasnost pravidel, cena chyby
const QS: Q[] = [
  {
    id: 'freq',
    label: 'Jak často se úloha dělá',
    opts: [
      { l: 'Desítkykrát denně', v: 3 },
      { l: 'Denně', v: 2 },
      { l: 'Týdně', v: 1 },
      { l: 'Párkrát do měsíce', v: 0 },
    ],
  },
  {
    id: 'input',
    label: 'V jaké podobě přichází vstup',
    opts: [
      { l: 'Pořád stejný formulář nebo systém', v: 3 },
      { l: 'E-maily a PDF, pokaždé trochu jiné', v: 2 },
      { l: 'Papír, fotky, telefonáty', v: 1 },
    ],
  },
  {
    id: 'rules',
    label: 'Jak se rozhoduje',
    opts: [
      { l: 'Podle jasných pravidel', v: 3 },
      { l: 'Většinou jasně, občas výjimka', v: 2 },
      { l: 'Podle zkušenosti a citu', v: 0 },
    ],
  },
  {
    id: 'risk',
    label: 'Co se stane při chybě',
    opts: [
      { l: 'Nic vážného, snadno se opraví', v: 3 },
      { l: 'Nepříjemnost, zákazník si všimne', v: 2 },
      { l: 'Peníze, smlouva nebo zákon', v: 0 },
    ],
  },
];

const VERDICTS = [
  {
    min: 10,
    t: 'Plná automatizace',
    c: 'ok',
    d: 'Úloha se opakuje, vstup je předvídatelný a chyba nebolí. Nechte ji běžet sama a člověk ať kontroluje namátkou, třeba každý desátý případ.',
  },
  {
    min: 7,
    t: 'Automatizace s kontrolou člověka',
    c: 'ok',
    d: 'AI připraví výsledek a člověk ho jedním kliknutím schválí. Sporné případy, kde si AI není jistá, jdou rovnou k němu.',
  },
  {
    min: 4,
    t: 'AI jako pomocník v chatu',
    c: 'warn',
    d: 'Na plnou automatizaci je úloha moc nepravidelná. Ušetří ale dobrá šablona zadání, se kterou ji člověk udělá rychleji.',
  },
  {
    min: -1,
    t: 'Zatím nechte lidem',
    c: 'no',
    d: 'Úloha je vzácná, rozhoduje cit, nebo je chyba drahá. Automatizace by stála víc času, než ušetří.',
  },
];

function Num({ label, value, set, max, step = 1 }: { label: string; value: number; set: (v: number) => void; max: number; step?: number }) {
  return (
    <label className="calc-field">
      <span>{label}</span>
      <input type="number" min={0} max={max} step={step} value={value} onChange={(e) => set(Math.min(max, Math.max(0, Number(e.target.value) || 0)))} />
    </label>
  );
}

const months = (m: number) => (m === 1 ? 'měsíc' : m < 5 ? 'měsíce' : 'měsíců');
const kc = (n: number) => `${num(Math.round(n / 100) * 100 || 0).replace('-', '−')} Kč`;

export default function AutomationCalc() {
  const [ans, setAns] = useState<Record<string, number>>({ freq: 2, input: 2, rules: 2, risk: 2 });
  const [count, setCount] = useState(400);
  const [before, setBefore] = useState(4);
  const [after, setAfter] = useState(0.5);
  const [rate, setRate] = useState(450);
  const [build, setBuild] = useState(24);
  const [tools, setTools] = useState(1500);

  const score = QS.reduce((s, q) => s + (ans[q.id] ?? 0), 0);
  const veto = ans.risk === 0 && ans.rules === 0;
  const v = veto ? VERDICTS[3] : VERDICTS.find((x) => score >= x.min)!;

  const savedH = (count * (before - after)) / 60;
  const value = savedH * rate;
  const net = value - tools;
  const setup = build * rate;
  const payback = net > 0 ? setup / net : Infinity;
  const year = net * 12 - setup;

  return (
    <div className="calc">
      <div className="ac-qs">
        {QS.map((q) => (
          <fieldset key={q.id} className="calc-field">
            <legend>{q.label}</legend>
            <div className="calc-seg">
              {q.opts.map((o) => (
                <button
                  key={o.l}
                  type="button"
                  className={ans[q.id] === o.v ? 'on' : undefined}
                  aria-pressed={ans[q.id] === o.v}
                  onClick={() => setAns((a) => ({ ...a, [q.id]: o.v }))}
                >
                  {o.l}
                </button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div className={`ac-verdict dc-${v.c}`} aria-live="polite">
        <span className="dc-badge">{v.t}</span>
        <p>{v.d}</p>
      </div>

      <div className="calc-inputs">
        <Num label="Případů měsíčně" value={count} set={setCount} max={100000} step={10} />
        <Num label="Minut ručně na jeden" value={before} set={setBefore} max={600} step={0.5} />
        <Num label="Minut kontroly po automatizaci" value={after} set={setAfter} max={600} step={0.5} />
        <Num label="Cena hodiny práce (Kč)" value={rate} set={setRate} max={5000} step={50} />
        <Num label="Sestavení a ladění (h)" value={build} set={setBuild} max={1000} />
        <Num label="Nástroje a AI měsíčně (Kč)" value={tools} set={setTools} max={100000} step={100} />
      </div>

      <div className="calc-out">
        <dl className="calc-grid">
          <div className="main">
            <dt>{savedH < 0 ? 'Práce navíc' : 'Ušetřený čas'}</dt>
            <dd className={savedH < 0 ? 'neg' : undefined}>{num(Math.abs(Math.round(savedH * 10) / 10), 1)} h měsíčně</dd>
          </div>
          <div>
            <dt>Čistě za měsíc</dt>
            <dd className={net < 0 ? 'neg' : undefined}>{kc(net)}</dd>
          </div>
          <div>
            <dt>Sestavení</dt>
            <dd>{kc(setup)}</dd>
          </div>
          <div>
            <dt>První rok celkem</dt>
            <dd className={year < 0 ? 'neg' : undefined}>{kc(year)}</dd>
          </div>
        </dl>
        <p className="calc-note">
          {savedH <= 0
            ? 'Kontrola po automatizaci by trvala stejně nebo déle než ruční práce. Tady se automatizace nevyplatí.'
            : net <= 0
              ? 'Ušetřený čas nepokryje ani měsíční náklady na nástroje. Hledejte úlohu, která se opakuje častěji.'
              : `Sestavení se vrátí ${payback < 1 ? 'během prvního měsíce' : `asi za ${num(Math.ceil(payback))} ${months(Math.ceil(payback))}`}.${v.c === 'no' ? ' Čísla vycházejí, ale podle odpovědí nahoře bych úlohu nechal lidem, nebo jen s důslednou kontrolou.' : ''}`}{' '}
          Do minut kontroly započítejte i opravy případů, které automatizace nezvládne.
        </p>
      </div>
    </div>
  );
}
