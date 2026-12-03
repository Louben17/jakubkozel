"use client";

import { useState } from 'react';

type Item = { id: string; l: string; w: number; fix: string };

const GROUPS: { t: string; items: Item[] }[] = [
  {
    t: 'Účty a nástroje',
    items: [
      { id: 'biz', l: 'Lidé pracují ve firemním tarifu, ne na osobních účtech', w: 3, fix: 'Pořiďte firemní tarif lidem, kteří AI používají, a osobní účty na pracovní data zakažte.' },
      { id: 'list', l: 'Je jasné, které AI nástroje a doplňky se smí používat', w: 2, fix: 'Sepište krátký seznam povolených nástrojů a doplňků do prohlížeče. Co na něm není, se neinstaluje.' },
      { id: 'mfa', l: 'Přihlášení přes firemní účet a dvoufázové ověření', w: 2, fix: 'Zapněte dvoufázové ověření a přihlašování firemním účtem, ať odchozí zaměstnanec nemá přístup dál.' },
    ],
  },
  {
    t: 'Data',
    items: [
      { id: 'rules', l: 'Lidé vědí, co do AI nevkládat', w: 3, fix: 'Rozdejte semafor na jednu stránku: co klidně, co jen bez jmen a čísel, co nikdy.' },
      { id: 'perm', l: 'Oprávnění k dokumentům odpovídají tomu, kdo je má vidět', w: 3, fix: 'Než pustíte asistenta k disku nebo SharePointu, projděte složky sdílené celé firmě nebo komukoli s odkazem.' },
    ],
  },
  {
    t: 'Asistenti a automatizace',
    items: [
      { id: 'least', l: 'Asistent má jen oprávnění, která nutně potřebuje', w: 3, fix: 'Dejte asistentovi jen čtení tam, kde nemusí zapisovat, a jen ty složky a schránky, které k práci potřebuje.' },
      { id: 'human', l: 'Odeslání, platbu nebo smazání potvrzuje člověk', w: 3, fix: 'Nastavte, aby každé odeslání ven, platba nebo mazání čekalo na potvrzení člověkem.' },
      { id: 'split', l: 'Asistent, který čte cizí e-maily a weby, nemá přístup k citlivým datům', w: 3, fix: 'Oddělte asistenta, který čte obsah zvenku, od toho, který vidí citlivá data a může odesílat.' },
    ],
  },
  {
    t: 'Lidé a provoz',
    items: [
      { id: 'train', l: 'Lidé prošli školením o rizicích AI', w: 2, fix: 'Krátké školení: kde AI chybuje, co do ní nepatří a jak vypadá podvržený pokyn v dokumentu.' },
      { id: 'review', l: 'Výstup AI před odesláním ven čte člověk', w: 2, fix: 'Zaveďte pravidlo, že nic od AI neodchází k zákazníkovi bez přečtení. Čísla a ceny se ověřují.' },
      { id: 'incident', l: 'Víte, co dělat, když něco unikne', w: 1, fix: 'Domluvte jednoho člověka, kterému se únik hlásí, a postup: změnit hesla, smazat konverzaci, posoudit hlášení podle GDPR.' },
    ],
  },
];

const ALL = GROUPS.flatMap((g) => g.items);
const TOTAL = ALL.reduce((s, i) => s + i.w, 0);

export default function AiRiskCheck() {
  const [on, setOn] = useState<Set<string>>(() => new Set(['biz', 'review']));
  const toggle = (id: string) =>
    setOn((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const covered = ALL.filter((i) => on.has(i.id)).reduce((s, i) => s + i.w, 0);
  const pct = Math.round((covered / TOTAL) * 100);
  const missing = ALL.filter((i) => !on.has(i.id)).sort((a, b) => b.w - a.w);
  const level = pct >= 80 ? { t: 'Nízké riziko', c: 'ok' } : pct >= 50 ? { t: 'Střední riziko', c: 'warn' } : { t: 'Vysoké riziko', c: 'no' };

  return (
    <div className="calc">
      <div className="rc-groups">
        {GROUPS.map((g) => (
          <fieldset key={g.t} className="calc-field">
            <legend>{g.t}</legend>
            <div className="rc-items">
              {g.items.map((i) => (
                <label key={i.id} className={`rc-item ${on.has(i.id) ? 'on' : ''}`}>
                  <input type="checkbox" checked={on.has(i.id)} onChange={() => toggle(i.id)} />
                  <span>{i.l}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="calc-out" aria-live="polite">
        <div className={`rc-head dc-${level.c}`}>
          <span className="dc-badge">{level.t}</span>
          <span className="rc-pct">Pokryto {pct} % opatření podle váhy</span>
        </div>
        <div className="rc-bar" aria-hidden="true">
          <span className={`dc-${level.c}`} style={{ width: `${pct}%` }} />
        </div>
        {missing.length > 0 ? (
          <>
            <p className="ap-kicker">Začněte tímhle</p>
            <ol className="rc-fixes">
              {missing.slice(0, 3).map((i) => (
                <li key={i.id}>{i.fix}</li>
              ))}
            </ol>
          </>
        ) : (
          <p className="calc-note">Máte pokryté všechno ze seznamu. Jednou za půl roku projděte, jestli to pořád platí, hlavně u nových asistentů.</p>
        )}
      </div>
    </div>
  );
}
