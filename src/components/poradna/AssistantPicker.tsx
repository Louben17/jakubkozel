"use client";

import { useState } from 'react';

type Choice = { id: string; l: string };
type Q = { id: 'who' | 'where' | 'size' | 'act'; label: string; opts: Choice[] };

const QS: Q[] = [
  {
    id: 'who',
    label: 'Kdo se bude ptát',
    opts: [
      { id: 'team', l: 'Zaměstnanci' },
      { id: 'public', l: 'Zákazníci na webu' },
    ],
  },
  {
    id: 'where',
    label: 'Kde máte dokumenty',
    opts: [
      { id: 'm365', l: 'Microsoft 365' },
      { id: 'google', l: 'Google Workspace' },
      { id: 'other', l: 'Jinde (disk, intranet, e-mail)' },
    ],
  },
  {
    id: 'size',
    label: 'Kolik dokumentů',
    opts: [
      { id: 's', l: 'Do dvaceti' },
      { id: 'm', l: 'Desítky až stovky' },
      { id: 'l', l: 'Tisíce' },
    ],
  },
  {
    id: 'act',
    label: 'Má asistent i něco dělat',
    opts: [
      { id: 'no', l: 'Jen odpovídat' },
      { id: 'yes', l: 'Zjistit stav, vyplnit, odeslat' },
    ],
  },
];

type Rec = { t: string; d: string; plus: string; watch: string; effort: string };

const RECS: Record<string, Rec> = {
  project: {
    t: 'Projekt nebo vlastní asistent v ChatGPT, Claude či Gemini',
    d: 'Dokumenty nahrajete do Projektu v ChatGPT nebo Claude, do vlastního GPT nebo Gemu a napíšete pokyny, jak má odpovídat.',
    plus: 'Hotové za den, bez programování, stačí firemní tarif.',
    watch: 'Dokumenty se neaktualizují samy. Když změníte ceník, musíte ho nahrát znovu.',
    effort: 'den až dva',
  },
  m365: {
    t: 'Agent v Microsoft 365 Copilot',
    d: 'Asistent čte dokumenty ze SharePointu a OneDrivu a odpovídá jen z toho, k čemu má tazatel přístup.',
    plus: 'Data zůstávají v Microsoft 365 a dokumenty se aktualizují samy.',
    watch: 'Copilot najde i soubory, které jsou omylem sdílené celé firmě. Nejdřív zkontrolujte oprávnění.',
    effort: 'pár dní včetně úklidu oprávnění',
  },
  google: {
    t: 'Gemini ve Workspace nebo NotebookLM',
    d: 'NotebookLM odpovídá ze sady dokumentů z Disku a u každé odpovědi ukáže zdroj. Gemini pracuje přímo v Gmailu a Dokumentech.',
    plus: 'Odpovědi s odkazem na konkrétní místo v dokumentu, data zůstávají ve Workspace.',
    watch: 'Hlídejte, které dokumenty do sady patří. Starý ceník vedle nového asistenta mate.',
    effort: 'den až dva',
  },
  custom: {
    t: 'Vlastní asistent přes API (RAG)',
    d: 'Dokumenty se rozdělí na kousky a uloží do vyhledávací databáze. Asistent ke každé otázce dohledá relevantní pasáže a odpoví z nich.',
    plus: 'Zvládne tisíce dokumentů, web pro zákazníky i napojení na vaše systémy.',
    watch: 'Potřebuje sadu testovacích otázek, záznam konverzací a jasné hranice, co smí udělat sám.',
    effort: 'několik týdnů a platba za provoz podle použití',
  },
};

export default function AssistantPicker() {
  const [a, setA] = useState({ who: 'team', where: 'm365', size: 'm', act: 'no' });

  const needsCustom = a.who === 'public' || a.act === 'yes' || a.size === 'l';
  const main = needsCustom ? 'custom' : a.where === 'm365' ? 'm365' : a.where === 'google' ? 'google' : 'project';
  const rec = RECS[main];
  const why = [
    a.who === 'public' && 'asistent odpovídá zákazníkům na webu',
    a.act === 'yes' && 'má pracovat ve vašich systémech',
    a.size === 'l' && 'dokumentů jsou tisíce',
  ].filter(Boolean) as string[];
  const pilot = needsCustom && a.who === 'team' ? RECS[a.where === 'm365' ? 'm365' : a.where === 'google' ? 'google' : 'project'] : null;

  return (
    <div className="calc">
      <div className="ac-qs">
        {QS.map((q) => (
          <fieldset key={q.id} className="calc-field">
            <legend>{q.label}</legend>
            <div className="calc-seg">
              {q.opts.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  className={a[q.id] === o.id ? 'on' : undefined}
                  aria-pressed={a[q.id] === o.id}
                  onClick={() => setA((s) => ({ ...s, [q.id]: o.id }))}
                >
                  {o.l}
                </button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="calc-out ap-out" aria-live="polite">
        <p className="ap-kicker">Doporučení</p>
        <p className="ap-title">{rec.t}</p>
        {why.length > 0 && <p className="calc-note">Vlastní řešení proto, že {why.join(' a ')}.</p>}
        <p>{rec.d}</p>
        <dl className="ap-grid">
          <div>
            <dt>Výhoda</dt>
            <dd>{rec.plus}</dd>
          </div>
          <div>
            <dt>Na co si dát pozor</dt>
            <dd>{rec.watch}</dd>
          </div>
          <div>
            <dt>Náročnost</dt>
            <dd>{rec.effort}</dd>
          </div>
        </dl>
        {pilot && (
          <p className="calc-note">
            Než se do toho pustíte, vyzkoušejte otázky a dokumenty na jednodušší variantě: {pilot.t.charAt(0).toLowerCase() + pilot.t.slice(1)}. Za
            pár dní uvidíte, jestli asistent odpovídá dobře a jestli jsou podklady v pořádku.
          </p>
        )}
        {a.who === 'public' && (
          <p className="calc-note">
            Chatbot pro zákazníky musí podle AI Actu dát najevo, že jde o AI. A potřebuje cestu k člověku, když si neví rady.
          </p>
        )}
      </div>
    </div>
  );
}
