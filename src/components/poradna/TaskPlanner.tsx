"use client";

import { useState } from 'react';

type Step = { n: string; p: string; check: string };
type Job = { id: string; label: string; goal: string; input: string; done: string; steps: Step[] };

const JOBS: Job[] = [
  {
    id: 'nabidka',
    label: 'Cenová nabídka',
    goal: 'Cenová nabídka, kterou můžeme poslat zákazníkovi.',
    input: '[poptávka zákazníka] a [ceník]',
    done: 'nabídka odpovídá na každý bod poptávky a u každé ceny je řádek ceníku, ze kterého pochází.',
    steps: [
      { n: 'Vypsat požadavky', p: 'Přečti poptávku a vypiš, co zákazník chce: položky, počty, rozměry, termín a místo dodání. Ceny zatím neřeš.', check: 'Je v seznamu všechno z poptávky a nic navíc?' },
      { n: 'Najít mezery', p: 'Co v poptávce chybí, abychom mohli dát přesnou cenu? Napiš nejvýš pět otázek a seřaď je podle vlivu na cenu.', check: 'Na co umíte odpovědět sami, napište rovnou do chatu.' },
      { n: 'Spočítat tabulku', p: 'Sestav tabulku: položka, počet, cena za kus, celkem. Ke každé ceně uveď řádek ceníku. Co v ceníku není, označ „doplnit“.', check: 'Přepočítejte součty v Excelu.' },
      { n: 'Napsat nabídku', p: 'Ze schválené tabulky napiš nabídku: dvě věty úvodem, tabulka, termín dodání a platnost 14 dní. Čísla neměň.', check: 'Pochopí nabídku někdo, kdo váš obor nezná?' },
    ],
  },
  {
    id: 'popisky',
    label: 'Sto popisků produktů',
    goal: 'Popisky všech produktů z tabulky ve stejném stylu.',
    input: '[tabulka s parametry] a [pět povedených popisků]',
    done: 'má každý řádek tabulky popisek, žádný neobsahuje údaj, který v tabulce není, a chybějící parametry jsou vypsané zvlášť.',
    steps: [
      { n: 'Popsat styl', p: 'Přečti pět popisků, které se nám povedly. Popiš jejich stavbu, délku a tón v osmi bodech.', check: 'Poznáváte v bodech svůj styl? Opravte, co nesedí.' },
      { n: 'Zkusit tři', p: 'Podle těchto bodů napiš popisky prvních tří produktů z tabulky. Vycházej jen z jejich parametrů.', check: 'Popisky ručně upravte a opravené vložte zpátky jako vzor.' },
      { n: 'První desítka', p: 'Drž se opravených vzorů a napiš dalších deset. Když parametr chybí, vynech ho a na konci vypiš, u kterého produktu.', check: 'Porovnejte tři náhodné popisky s tabulkou.' },
      { n: 'Zbytek po dávkách', p: 'Pokračuj dalšími dvaceti produkty podle stejných pravidel. Výstup dej do tabulky: kód produktu, popisek.', check: 'Z každé dávky zkontrolujte dva kusy.' },
    ],
  },
  {
    id: 'report',
    label: 'Měsíční report',
    goal: 'Report na jednu stránku pro vedení.',
    input: '[tabulka prodejů za tento a minulý měsíc]',
    done: 'je u každého čísla uvedený sloupec, ze kterého vychází, a domněnky jsou označené.',
    steps: [
      { n: 'Zkontrolovat data', p: 'Projdi tabulku a vypiš, co v ní nesedí: prázdné buňky, dvojité řádky, čísla mimo obvyklý rozsah. Nic neopravuj.', check: 'Opravte data v původní tabulce a nahrajte ji znovu.' },
      { n: 'Spočítat čísla', p: 'Spočítej tržby, počet objednávek a průměrnou objednávku za tento a minulý měsíc. Napiš, ze kterých sloupců.', check: 'Aspoň jedno číslo si ověřte v Excelu.' },
      { n: 'Vybrat změny', p: 'Vyber tři změny, o kterých má vedení vědět. Ke každé uveď číslo a možné vysvětlení označené jako domněnka.', check: 'Které vysvětlení platí, víte vy. Doplňte ho.' },
      { n: 'Napsat stránku', p: 'Napiš report na jednu stránku: co se změnilo, proč a kde je potřeba rozhodnout. Použij jen schválená čísla.', check: 'Dá se report přečíst za dvě minuty?' },
    ],
  },
  {
    id: 'clanek',
    label: 'Článek na web',
    goal: 'Článek, který odpoví na otázky zákazníků.',
    input: '[téma] a [otázky, které vám zákazníci posílají]',
    done: 'článek odpovídá na všechny vybrané otázky a každý příklad i číslo v něm pochází od nás.',
    steps: [
      { n: 'Sepsat otázky', p: 'Vypiš deset otázek, které si k tématu klade zákazník, který se v oboru nevyzná. Seřaď je podle toho, jak často padají.', check: 'Škrtněte, na co se vás nikdo neptá, a doplňte, co chybí.' },
      { n: 'Navrhnout osnovu', p: 'Z vybraných otázek sestav osnovu. Ke každé kapitole napiš jednou větou, co se v ní čtenář dozví.', check: 'Jde některá kapitola vynechat?' },
      { n: 'Posbírat příklady', p: 'Ke každé kapitole se mě zeptej na jeden příklad nebo číslo z naší praxe. Ptej se po jedné otázce.', check: 'Díky vašim odpovědím nebude článek znít jako všechny ostatní.' },
      { n: 'Psát po kapitolách', p: 'Napiš první kapitolu. Použij moje příklady, nic si nedomýšlej a vynech obecný úvod. Pak počkej.', check: 'Opravte tón v první kapitole, další se ho budou držet.' },
    ],
  },
];

const LIMITS = [
  { id: 'send', l: 'Nic neposílat ven', t: 'Nic neodesílej ani nezveřejňuj.' },
  { id: 'files', l: 'Neměnit původní soubory', t: 'Původní soubory neměň, výsledek ulož jako nový.' },
  { id: 'pay', l: 'Nic neplatit', t: 'Nic neobjednávej a neplať.' },
  { id: 'web', l: 'Jen moje podklady', t: 'Vycházej jen z přiložených podkladů, na webu nehledej.' },
];

// Plánovač úkolu: prompty po krocích pro chat, nebo jedno zadání s hranicemi pro agenta
export default function TaskPlanner() {
  const [jobId, setJobId] = useState('nabidka');
  const [mode, setMode] = useState<'chat' | 'agent'>('chat');
  const [limits, setLimits] = useState<Set<string>>(() => new Set(['send', 'files']));
  const [copied, setCopied] = useState('');
  const job = JOBS.find((j) => j.id === jobId)!;

  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
    } catch {
      setCopied('');
    }
  };
  const toggle = (id: string) => {
    setCopied('');
    setLimits((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  };

  const prompts = job.steps.map((s, i) => {
    const intro = i === 0 ? `Podklady: ${job.input}\nCo bude výsledkem: ${job.goal}\nPůjdeme na to po krocích.\n\n` : '';
    const wait = i < job.steps.length - 1 && !s.p.endsWith('počkej.') ? ' Pak počkej na další pokyn.' : '';
    return `${intro}${i === 0 ? 'Krok 1: ' : ''}${s.p}${wait}`;
  });

  const bounds = LIMITS.filter((l) => limits.has(l.id)).map((l) => l.t);
  const brief = [
    `Cíl: ${job.goal}`,
    `Podklady: ${job.input}`,
    bounds.length > 0 && `Hranice: ${bounds.join(' ')}`,
    `Hotovo, když: ${job.done}`,
    'Když ti chybí údaj, který mění výsledek, zeptej se. U drobností rozhodni sám a na konci napiš, jak.',
    'Nakonec výsledek porovnej s řádkem „Hotovo, když“ a vypiš, co se nepovedlo.',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="calc">
      <fieldset className="calc-field">
        <legend>Co potřebujete udělat</legend>
        <div className="calc-presets">
          {JOBS.map((j) => (
            <button
              key={j.id}
              type="button"
              className={`calc-chip ${jobId === j.id ? 'on' : ''}`}
              aria-pressed={jobId === j.id}
              onClick={() => {
                setJobId(j.id);
                setCopied('');
              }}
            >
              {j.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="calc-field">
        <legend>Komu to zadáte</legend>
        <div className="calc-seg">
          <button type="button" className={mode === 'chat' ? 'on' : undefined} aria-pressed={mode === 'chat'} onClick={() => setMode('chat')}>
            Chatu, po krocích
          </button>
          <button type="button" className={mode === 'agent' ? 'on' : undefined} aria-pressed={mode === 'agent'} onClick={() => setMode('agent')}>
            Agentovi, najednou
          </button>
        </div>
      </fieldset>

      {mode === 'chat' ? (
        <ol className="tp-steps">
          {job.steps.map((s, i) => (
            <li key={s.n} className="tp-step">
              <div className="pb-head">
                <span className="tp-name">
                  <span className="tp-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  {s.n}
                </span>
                <button type="button" className="calc-chip on" onClick={() => copy(s.n, prompts[i])} aria-label={`Zkopírovat krok ${i + 1}: ${s.n}`}>
                  {copied === s.n ? 'Zkopírováno ✓' : 'Zkopírovat'}
                </button>
              </div>
              <pre className="pb-prompt">{prompts[i]}</pre>
              <p className="tp-check">
                <b>Vy:</b> {s.check}
              </p>
            </li>
          ))}
        </ol>
      ) : (
        <>
          <fieldset className="calc-field">
            <legend>Hranice</legend>
            <div className="calc-presets">
              {LIMITS.map((l) => (
                <button key={l.id} type="button" className={`calc-chip ${limits.has(l.id) ? 'on' : ''}`} aria-pressed={limits.has(l.id)} onClick={() => toggle(l.id)}>
                  {l.l}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="calc-out">
            <div className="pb-head">
              <span className="tp-name">Zadání pro agenta</span>
              <button type="button" className="calc-chip on" onClick={() => copy('brief', brief)}>
                {copied === 'brief' ? 'Zkopírováno ✓' : 'Zkopírovat zadání'}
              </button>
            </div>
            <pre className="pb-prompt">{brief}</pre>
            <p className="calc-note">
              Hranice v textu jsou prosba. Co agent opravdu nesmí, zakažte i v jeho nastavení a oprávněních.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
