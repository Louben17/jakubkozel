"use client";

import { useState } from 'react';

type Plan = 'free' | 'off' | 'biz';
type Verdict = 'ok' | 'warn' | 'no';

const PLANS: { id: Plan; label: string }[] = [
  { id: 'free', label: 'Bezplatný nebo osobní účet' },
  { id: 'off', label: 'Osobní účet s vypnutým tréninkem' },
  { id: 'biz', label: 'Firemní tarif' },
];

// verdikt podle tarifu: [bezplatný, osobní s vypnutým tréninkem, firemní]
const ITEMS: { id: string; label: string; v: [Verdict, Verdict, Verdict]; tip: string }[] = [
  { id: 'web', label: 'Texty z vlastního webu, letáky', v: ['ok', 'ok', 'ok'], tip: 'Veřejné informace můžete do AI dát kdykoli.' },
  { id: 'internal', label: 'Interní postupy, ceníky, nabídky', v: ['warn', 'ok', 'ok'], tip: 'Na bezplatném účtu můžou posloužit k tréninku. Vypněte ho, nebo použijte firemní tarif.' },
  { id: 'names', label: 'Jména a e-maily zákazníků', v: ['no', 'warn', 'warn'], tip: 'Jde o osobní údaje podle GDPR. Pokud to jde, nahraďte je zástupným textem („Zákazník A“). U firemního tarifu potřebujete zpracovatelskou smlouvu s poskytovatelem.' },
  { id: 'special', label: 'Rodná čísla, zdravotní údaje', v: ['no', 'no', 'warn'], tip: 'Zvláštní kategorie údajů. Jen s právním základem, zpracovatelskou smlouvou a jen když to opravdu potřebujete. Většinou se dají vynechat.' },
  { id: 'contracts', label: 'Smlouvy, data pod NDA', v: ['no', 'warn', 'warn'], tip: 'Nejdřív zkontrolujte, co vám smlouva o mlčenlivosti dovoluje. Jména stran a částky se dají začernit.' },
  { id: 'finance', label: 'Účetnictví, mzdy, výkazy', v: ['no', 'warn', 'ok'], tip: 'Mzdy jsou osobní údaje zaměstnanců. Souhrnná čísla firmy na firemním tarifu nevadí.' },
  { id: 'code', label: 'Zdrojový kód, know-how', v: ['no', 'warn', 'ok'], tip: 'Tady skončil Samsung v roce 2023. Firemní tarif nebo nástroj, který neukládá a netrénuje.' },
  { id: 'secrets', label: 'Hesla, přístupové klíče, čísla karet', v: ['no', 'no', 'no'], tip: 'Nikdy a nikam. Když už se to stane, heslo nebo klíč hned změňte.' },
];

const WORD: Record<Verdict, string> = { ok: 'Můžete', warn: 'S opatrností', no: 'Nevkládat' };

// Typ dat + typ účtu → co do AI smí, co jen upravené a co vůbec
export default function DataCheck() {
  const [plan, setPlan] = useState<Plan>('free');
  const [sel, setSel] = useState<string[]>(['web', 'names', 'secrets']);
  const idx = PLANS.findIndex((p) => p.id === plan);
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const chosen = ITEMS.filter((i) => sel.includes(i.id));
  const reds = chosen.filter((i) => i.v[idx] === 'no').length;

  return (
    <div className="calc">
      <fieldset className="calc-field">
        <legend>Jaký účet používáte</legend>
        <div className="calc-seg">
          {PLANS.map((p) => (
            <button key={p.id} type="button" className={plan === p.id ? 'on' : ''} aria-pressed={plan === p.id} onClick={() => setPlan(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="calc-field">
        <legend>Co chcete do AI vložit</legend>
        <div className="calc-presets">
          {ITEMS.map((i) => (
            <button key={i.id} type="button" className={`calc-chip ${sel.includes(i.id) ? 'on' : ''}`} aria-pressed={sel.includes(i.id)} onClick={() => toggle(i.id)}>
              {i.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="calc-out" aria-live="polite">
        {chosen.length === 0 ? (
          <p className="calc-note">Vyberte, co chcete do AI vložit.</p>
        ) : (
          <>
            <ul className="dc-list">
              {chosen.map((i) => (
                <li key={i.id} className={`dc-${i.v[idx]}`}>
                  <span className="dc-badge">{WORD[i.v[idx]]}</span>
                  <strong>{i.label}</strong>
                  <span className="dc-tip">{i.tip}</span>
                </li>
              ))}
            </ul>
            <p className="calc-note">
              {reds > 0
                ? `${reds === 1 ? 'Jedna věc' : `${reds} ${reds < 5 ? 'věci' : 'věcí'}`} z výběru do tohohle účtu nepatří.`
                : 'S tímhle účtem a výběrem je to v pořádku, pokud dodržíte poznámky.'}{' '}
              Jde o obecné doporučení, ne o právní radu. Rozhodují podmínky vašeho tarifu.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
