"use client";

import { useState } from 'react';

const TASKS = [
  {
    id: 'mail',
    label: 'Odpověď zákazníkovi',
    task: 'Napiš odpověď na e-mail zákazníka.',
    who: 'zákazník, který si stěžuje na zpožděnou dodávku',
    goal: 'aby zákazník zůstal a věděl, kdy zboží dostane',
    facts: 'zboží odešlo dnes, doručení do 2 dnů, jako omluvu dostane dopravu zdarma na příští objednávku',
  },
  {
    id: 'product',
    label: 'Popis produktu',
    task: 'Napiš popis produktu do e-shopu.',
    who: 'lidé, kteří hledají dárek a produkt neznají',
    goal: 'aby z popisu poznali, pro koho je a proč ho koupit',
    facts: 'ručně šitá kožená peněženka, 8 přihrádek na karty, vyrobeno v Česku, záruka 3 roky',
  },
  {
    id: 'post',
    label: 'Příspěvek na sociální sítě',
    task: 'Napiš příspěvek na Facebook a Instagram.',
    who: 'stálí zákazníci kavárny z okolí',
    goal: 'aby přišli ochutnat nové podzimní menu',
    facts: 'od pondělí dýňový koláč a horká čokoláda s chilli, v úterý ochutnávka zdarma 14–17 h',
  },
  {
    id: 'offer',
    label: 'Cenová nabídka',
    task: 'Napiš průvodní text k cenové nabídce.',
    who: 'majitel restaurace, který poptává nový web',
    goal: 'aby rozuměl, co dostane, a ozval se',
    facts: 'web s menu a rezervacemi, hotovo do 6 týdnů, cena v příloze, první konzultace zdarma',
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
  const [taskId, setTaskId] = useState('mail');
  const t = TASKS.find((x) => x.id === taskId)!;
  const [who, setWho] = useState(t.who);
  const [goal, setGoal] = useState(t.goal);
  const [facts, setFacts] = useState(t.facts);
  const [tone, setTone] = useState('přátelský');
  const [len, setLen] = useState('kratky');
  const [avoid, setAvoid] = useState('frází jako „Vážený zákazníku“ a vykřičníků');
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
