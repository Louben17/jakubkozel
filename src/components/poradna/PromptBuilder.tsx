"use client";

import { useState } from 'react';

const TASKS = [
  {
    id: 'product',
    label: 'Popis produktu',
    task: 'Napiš popis produktu do e-shopu.',
    who: 'rodič, který hledá pláštěnku pro dítě do školky',
    goal: 'aby poznal, jestli pláštěnka vydrží každodenní nošení a jakou velikost vybrat',
    facts: 'vodní sloupec 5 000 mm, podlepené švy, reflexní pruhy, velikosti 98–128, praní na 30 °C',
  },
  {
    id: 'offer',
    label: 'Cenová nabídka',
    task: 'Z poptávky a ceníku sestav cenovou nabídku s krátkým průvodním textem.',
    who: 'majitel restaurace, který poptává 500 letáků a 2 roll-upy',
    goal: 'aby rozuměl, co za jakou cenu dostane, a nabídku potvrdil',
    facts: 'ceny ber jen z vloženého ceníku, dodání do 10 pracovních dnů, platnost nabídky 14 dní',
  },
  {
    id: 'report',
    label: 'Shrnutí reportu',
    task: 'Z vložené tabulky napiš shrnutí týdenního reportu pro vedení.',
    who: 'majitel firmy, který má na report dvě minuty',
    goal: 'aby věděl, co se proti minulému týdnu změnilo a kde má zasáhnout',
    facts: 'vycházej jen z čísel v tabulce, porovnej s minulým týdnem, zvýrazni položky pod minimem skladu',
  },
  {
    id: 'post',
    label: 'Příspěvek na sociální sítě',
    task: 'Napiš příspěvek na Facebook a Instagram.',
    who: 'stálí zákazníci kavárny z okolí',
    goal: 'aby přišli ochutnat nové podzimní menu',
    facts: 'od pondělí dýňový koláč a horká čokoláda s chilli, v úterý ochutnávka zdarma 14–17 h',
  },
];

const TONES = ['přátelský', 'věcný', 'formální'];
const LENGTHS = [
  { id: 'kratky', label: 'krátký', text: 'nejvýš 4 věty' },
  { id: 'stredni', label: 'střední', text: 'zhruba 100 slov' },
  { id: 'delsi', label: 'delší', text: 'zhruba 250 slov, rozdělený do odstavců' },
];

// Skládačka zadání pro AI: úkol, čtenář, cíl, fakta, tón, délka a co vynechat
export default function PromptBuilder() {
  const [taskId, setTaskId] = useState('product');
  const t = TASKS.find((x) => x.id === taskId)!;
  const [who, setWho] = useState(t.who);
  const [goal, setGoal] = useState(t.goal);
  const [facts, setFacts] = useState(t.facts);
  const [tone, setTone] = useState('přátelský');
  const [len, setLen] = useState('kratky');
  const [avoid, setAvoid] = useState('prázdných frází, superlativů a vykřičníků');
  const [ask, setAsk] = useState(true);
  const [copied, setCopied] = useState(false);

  const pick = (id: string) => {
    const n = TASKS.find((x) => x.id === id)!;
    setTaskId(id);
    setWho(n.who);
    setGoal(n.goal);
    setFacts(n.facts);
    setCopied(false);
  };

  const lines = [
    t.task,
    who.trim() && `Čtenář: ${who.trim()}.`,
    goal.trim() && `Cíl: ${goal.trim()}.`,
    facts.trim() && `Fakta, ze kterých vycházej (nic dalšího si nedomýšlej): ${facts.trim()}.`,
    `Tón: ${tone}. Délka: ${LENGTHS.find((l) => l.id === len)!.text}.`,
    avoid.trim() && `Vyhni se: ${avoid.trim()}.`,
    ask && 'Pokud ti něco chybí, nejdřív se zeptej. Pak napiš dvě varianty.',
  ].filter(Boolean) as string[];
  const prompt = lines.join('\n');

  const score = [who, goal, facts, avoid].filter((x) => x.trim().length > 3).length + 1 + (ask ? 1 : 0);
  const level = score >= 6 ? 'Dobré zadání' : score >= 4 ? 'Ujde, ale AI bude hádat' : 'Slabé zadání, výsledek bude obecný';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const field = (label: string, value: string, set: (v: string) => void, wide = false) => (
    <label className={`calc-field brief-field ${wide ? 'pb-wide' : ''}`}>
      <span>{label}</span>
      <input type="text" value={value} onChange={(e) => (set(e.target.value), setCopied(false))} />
    </label>
  );

  return (
    <div className="calc">
      <fieldset className="calc-field">
        <legend>Co potřebujete napsat</legend>
        <div className="calc-presets">
          {TASKS.map((x) => (
            <button key={x.id} type="button" className={`calc-chip ${taskId === x.id ? 'on' : ''}`} aria-pressed={taskId === x.id} onClick={() => pick(x.id)}>
              {x.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="pb-fields">
        {field('Pro koho to je', who, setWho)}
        {field('Čeho má text dosáhnout', goal, setGoal)}
        {field('Fakta a podklady', facts, setFacts, true)}
        {field('Čemu se vyhnout', avoid, setAvoid, true)}
      </div>

      <div className="calc-inputs">
        <fieldset className="calc-field">
          <legend>Tón</legend>
          <div className="calc-seg">
            {TONES.map((x) => (
              <button key={x} type="button" className={tone === x ? 'on' : ''} aria-pressed={tone === x} onClick={() => setTone(x)}>
                {x}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="calc-field">
          <legend>Délka</legend>
          <div className="calc-seg">
            {LENGTHS.map((x) => (
              <button key={x.id} type="button" className={len === x.id ? 'on' : ''} aria-pressed={len === x.id} onClick={() => setLen(x.id)}>
                {x.label}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="pb-check">
          <input type="checkbox" checked={ask} onChange={(e) => setAsk(e.target.checked)} />
          Ať se AI nejdřív doptá
        </label>
      </div>

      <div className="calc-out" aria-live="polite">
        <div className="pb-head">
          <span className={`pb-score s${Math.min(6, score)}`}>
            {level} · {score}/6
          </span>
          <button type="button" className="calc-chip on" onClick={copy}>
            {copied ? 'Zkopírováno ✓' : 'Zkopírovat zadání'}
          </button>
        </div>
        <pre className="pb-prompt">{prompt}</pre>
        <p className="calc-note">
          Zadání vložte do ChatGPT, Claude, Gemini nebo Copilota. Fakta si upravte podle sebe. AI z nich bude vycházet a
          nebude si vymýšlet ceny ani termíny.
        </p>
      </div>
    </div>
  );
}
