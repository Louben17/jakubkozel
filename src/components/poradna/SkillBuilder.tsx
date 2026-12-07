"use client";

import { useState } from 'react';

type Preset = { id: string; label: string; name: string; what: string; when: string; steps: string; rules: string; check: string };

const PRESETS: Preset[] = [
  {
    id: 'nabidka',
    label: 'Cenová nabídka',
    name: 'Cenová nabídka',
    what: 'Sestaví cenovou nabídku z poptávky a ceníku.',
    when: 'uživatel vloží poptávku, chce nacenit zakázku nebo připravit nabídku',
    steps: 'Vypiš z poptávky položky, počty, rozměry a termín.\nKdyž chybí údaj, který mění cenu, zeptej se.\nSpočítej tabulku podle souboru cenik.md.\nNapiš nabídku podle souboru vzor-nabidky.md.',
    rules: 'Ceny jen z ceníku, co v něm není, označ „doplnit“.\nSlevu nenabízej, rozhoduje o ní obchodník.\nPlatnost nabídky je 14 dní.',
    check: 'Sedí součty?\nOdpovídá nabídka na každý bod poptávky?',
  },
  {
    id: 'popisek',
    label: 'Popisek produktu',
    name: 'Popisek produktu',
    what: 'Napíše popisek produktu do e-shopu z tabulky parametrů.',
    when: 'uživatel chce popisek, text k produktu nebo naskladňuje nové zboží',
    steps: 'Přečti parametry produktu a tři vzory ze souboru vzory.md.\nV první větě napiš, pro koho produkt je.\nVe druhém odstavci odpověz na otázku, kterou zákazníci řeší nejčastěji.\nPod text dej čtyři odrážky s parametry.',
    rules: 'Vycházej jen z parametrů, nic si nedomýšlej.\nNepoužívej slova „prémiový“, „jedinečný“ a „objevte“.\nVykáme, bez vykřičníků.',
    check: 'Je každé číslo v popisku i v parametrech?\nMá text do 90 slov?',
  },
  {
    id: 'reklamace',
    label: 'Odpověď na reklamaci',
    name: 'Odpověď na reklamaci',
    what: 'Připraví koncept odpovědi zákazníkovi, který reklamuje zboží.',
    when: 'uživatel vloží reklamaci, stížnost nebo e-mail nespokojeného zákazníka',
    steps: 'Vypiš, co zákazník reklamuje, co požaduje a kdy zboží koupil.\nNajdi v souboru reklamacni-rad.md, co pro takový případ platí.\nNapiš odpověď: co se stane dál, do kdy a co má zákazník udělat.\nNavrhni, jestli má případ převzít vedoucí.',
    rules: 'Nic neslibuj, co není v reklamačním řádu.\nNevymlouvej se a neobviňuj zákazníka.\nOdpověď nikdy neodesílej, jen ji připrav.',
    check: 'Je v odpovědi konkrétní termín?\nVí zákazník, co má udělat?',
  },
  {
    id: 'pravidla',
    label: 'Pravidla celé firmy',
    name: 'Pravidla pro AI',
    what: 'Jsme rodinný e-shop s vybavením pro zahradu, 6 lidí. Zákazníci jsou hlavně majitelé rodinných domů.',
    when: '',
    steps: 'Vykáme, píšeme krátce a bez odborných slov.\nCeny uvádíme s DPH, ve tvaru 1 290 Kč.\nKdyž si nejsi jistý, zeptej se, než začneš.',
    rules: 'Nic neodesílej zákazníkům bez schválení.\nNemaž a nepřepisuj původní soubory.\nNepoužívej osobní údaje zákazníků, nahraď je zástupným jménem.',
    check: 'ceny: složka cenik, platí nejnovější soubor\nvzory textů: složka vzory\nreklamační řád: soubor reklamacni-rad.md',
  },
];

const slug = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 64)
    .replace(/^-+|-+$/g, '');
const lines = (s: string) =>
  s
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
const bullets = (s: string) => lines(s).map((l) => `- ${l}`).join('\n');
const numbered = (s: string) => lines(s).map((l, i) => `${i + 1}. ${l}`).join('\n');
const section = (title: string, body: string) => (body ? `## ${title}\n${body}` : '');

// Generátor skillu: z postupu a pravidel složí soubor SKILL.md, nebo firemní AGENTS.md
export default function SkillBuilder() {
  const [f, setF] = useState<Preset>(PRESETS[0]);
  const [copied, setCopied] = useState(false);
  const isRules = f.id === 'pravidla';

  const set = (k: keyof Preset) => (v: string) => {
    setF((s) => ({ ...s, [k]: v }));
    setCopied(false);
  };

  const name = slug(f.name);
  const when = f.when.trim().replace(/\.$/, '');
  const desc = [f.what.trim(), when && `Použij, když ${when}.`].filter(Boolean).join(' ');

  const file = isRules
    ? [`# ${f.name.trim() || 'Pravidla pro AI'}`, f.what.trim(), section('Jak pracujeme', bullets(f.steps)), section('Kde co je', bullets(f.check)), section('Nikdy', bullets(f.rules))]
    : [
        // JSON řetězec je zároveň platný YAML v uvozovkách
        `---\nname: ${name || 'nazev-skillu'}\ndescription: ${JSON.stringify(desc)}\n---`,
        `# ${f.name.trim() || 'Název skillu'}`,
        section('Postup', numbered(f.steps)),
        section('Pravidla', bullets(f.rules)),
        section('Než odevzdáš', bullets(f.check)),
      ];
  const text = file.filter(Boolean).join('\n\n') + '\n';
  const fileName = isRules ? 'AGENTS.md' : 'SKILL.md';

  const checks = isRules
    ? [
        { ok: f.what.trim().length > 20, l: 'AI ví, kdo jste' },
        { ok: lines(f.rules).length > 0, l: 'má jasné zákazy' },
        { ok: text.split('\n').length <= 200, l: 'vejde se do 200 řádků' },
      ]
    : [
        { ok: name.length > 2, l: 'má název' },
        { ok: when.length > 15, l: 'je jasné, kdy se použije' },
        { ok: desc.length <= 1024, l: 'popis do 1024 znaků' },
        { ok: lines(f.steps).length >= 2, l: 'má postup' },
        { ok: lines(f.check).length > 0, l: 'kontroluje po sobě' },
      ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const input = (label: string, k: keyof Preset, wide = false) => (
    <label className={`calc-field brief-field ${wide ? 'pb-wide' : ''}`}>
      <span>{label}</span>
      <input type="text" value={f[k]} onChange={(e) => set(k)(e.target.value)} />
    </label>
  );
  const area = (label: string, k: keyof Preset, rows: number, wide = false) => (
    <label className={`calc-field brief-field ${wide ? 'pb-wide' : ''}`}>
      <span>{label}</span>
      <textarea rows={rows} value={f[k]} onChange={(e) => set(k)(e.target.value)} />
    </label>
  );

  return (
    <div className="calc">
      <fieldset className="calc-field">
        <legend>Co má AI umět</legend>
        <div className="calc-presets">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`calc-chip ${f.id === p.id ? 'on' : ''}`}
              aria-pressed={f.id === p.id}
              onClick={() => {
                setF(p);
                setCopied(false);
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="pb-fields">
        {input('Název', 'name', isRules)}
        {!isRules && input('Co skill dělá', 'what')}
        {isRules ? area('Kdo jste', 'what', 4, true) : input('Použij, když…', 'when', true)}
        {area(isRules ? 'Jak pracujete (co řádek, to pravidlo)' : 'Postup (co řádek, to krok)', 'steps', 6, true)}
        {area(isRules ? 'Co AI nikdy nesmí' : 'Pravidla', 'rules', 5)}
        {area(isRules ? 'Kde co je' : 'Kontrola na konci', 'check', 5)}
      </div>

      <div className="calc-out">
        <div className="pb-head">
          <span className="tp-name">{isRules ? 'AGENTS.md' : `${name || 'nazev-skillu'}/SKILL.md`}</span>
          <span className="sb-actions">
            <button type="button" className="calc-chip on" onClick={copy}>
              {copied ? 'Zkopírováno ✓' : 'Zkopírovat'}
            </button>
            <button type="button" className="calc-chip sb-dl" onClick={download}>
              Stáhnout
            </button>
          </span>
        </div>
        <ul className="sb-checks" aria-live="polite">
          {checks.map((c) => (
            <li key={c.l} className={c.ok ? 'ok' : 'no'}>
              <span aria-hidden="true">{c.ok ? '✓' : '!'}</span>
              <span className="sr-only">{c.ok ? 'Splněno: ' : 'Chybí: '}</span>
              {c.l}
            </li>
          ))}
        </ul>
        <pre className="pb-prompt pb-code">{text}</pre>
        <p className="calc-note">
          {isRules
            ? 'Soubor uložte do hlavní složky, se kterou AI pracuje. Pro Claude Code ho můžete pojmenovat CLAUDE.md. V chatu jeho text vložte do pokynů projektu.'
            : `Soubor uložte do složky s názvem ${name || 'nazev-skillu'}. Pokud se postup odkazuje na ceník nebo vzory, přidejte je vedle.`}
        </p>
      </div>
    </div>
  );
}
