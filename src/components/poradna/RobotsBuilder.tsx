"use client";

import { useState } from 'react';

const SEARCH = ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot'];
const USER = ['ChatGPT-User', 'Claude-User', 'Perplexity-User'];
const TRAIN = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'meta-externalagent', 'CCBot'];

type Key = 'search' | 'user' | 'train';
const GROUPS: { id: Key; label: string; hint: string }[] = [
  { id: 'search', label: 'AI vyhledávače', hint: 'ChatGPT, Claude a Perplexity vás můžou citovat' },
  { id: 'user', label: 'Návštěvy na pokyn člověka', hint: 'někdo v chatu pošle odkaz na váš web' },
  { id: 'train', label: 'Trénování modelů', hint: 'vaše texty se použijí k učení' },
];

// Generátor robots.txt. Povolení roboti spadají pod „*“, vlastní skupinu dostanou jen zakázaní:
// robot se jménem v souboru totiž obecná pravidla „*“ ignoruje.
export default function RobotsBuilder() {
  const [shop, setShop] = useState(false);
  const [allow, setAllow] = useState<Record<Key, boolean>>({ search: true, user: true, train: true });
  const [domain, setDomain] = useState('www.vasefirma.cz');
  const [copied, setCopied] = useState(false);

  const host = domain.trim().replace(/^https?:\/\//i, '').replace(/[\s/].*$/, '') || 'www.vasefirma.cz';
  const deny = (names: string[]) => `${names.map((n) => `User-agent: ${n}`).join('\n')}\nDisallow: /`;

  const text = [
    `# Všichni, kdo nejsou zakázaní níže\nUser-agent: *\n${shop ? 'Disallow: /kosik/\nDisallow: /objednavka/\nDisallow: /ucet/' : 'Disallow:'}`,
    !allow.search && `# AI vyhledávače\n${deny(SEARCH)}`,
    !allow.user && `# Návštěvy na pokyn člověka\n${deny(USER)}`,
    !allow.train && `# Trénování modelů\n${deny(TRAIN)}`,
    `Sitemap: https://${host}/sitemap.xml`,
  ]
    .filter(Boolean)
    .join('\n\n');

  const verdict = !allow.search
    ? { c: 'no', t: 'Zmizíte z AI vyhledávání', d: 'ChatGPT, Claude ani Perplexity vás nebudou citovat jako zdroj. Pro firmu, která hledá zákazníky, to většinou nedává smysl.' }
    : !allow.user
      ? { c: 'warn', t: 'Funguje jen napůl', d: 'Claude zákaz dodrží, ChatGPT a Perplexity ho dodržovat nemusí. A kdo se AI zeptá přímo na vaši stránku, nemusí dostat odpověď.' }
      : !allow.train
        ? { c: 'ok', t: 'Vidět ano, trénovat ne', d: 'Rozumný kompromis pro autorský obsah. Zákaz Google-Extended se týká i odpovědí v aplikaci Gemini, pokud v ní chcete být, řádek smažte.' }
        : { c: 'ok', t: 'Nejlepší viditelnost', d: 'Vhodné pro většinu firemních webů a e-shopů, které chtějí, aby o nich AI věděla.' };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="calc">
      <div className="calc-inputs">
        <fieldset className="calc-field">
          <legend>Co provozujete</legend>
          <div className="calc-seg">
            {[false, true].map((v) => (
              <button
                key={String(v)}
                type="button"
                className={shop === v ? 'on' : undefined}
                aria-pressed={shop === v}
                onClick={() => {
                  setShop(v);
                  setCopied(false);
                }}
              >
                {v ? 'E-shop' : 'Firemní web'}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="calc-field rb-domain">
          <span>Doména</span>
          <input
            type="text"
            inputMode="url"
            spellCheck={false}
            value={domain}
            onChange={(e) => {
              setDomain(e.target.value);
              setCopied(false);
            }}
          />
        </label>
      </div>

      <div className="rc-items">
        {GROUPS.map((g) => (
          <label key={g.id} className={`rc-item ${allow[g.id] ? 'on' : ''}`}>
            <input
              type="checkbox"
              checked={allow[g.id]}
              onChange={() => {
                setAllow((s) => ({ ...s, [g.id]: !s[g.id] }));
                setCopied(false);
              }}
            />
            <span>
              <b>Povolit: {g.label}</b>
              <br />
              {g.hint}
            </span>
          </label>
        ))}
      </div>

      <div className="calc-out">
        <div className={`rc-head dc-${verdict.c}`} aria-live="polite">
          <span className="dc-badge">{verdict.t}</span>
          <span className="rc-pct rb-desc">{verdict.d}</span>
        </div>
        <div className="pb-head rb-file">
          <span className="tp-name">robots.txt</span>
          <button type="button" className="calc-chip on" onClick={copy}>
            {copied ? 'Zkopírováno ✓' : 'Zkopírovat'}
          </button>
        </div>
        <pre className="pb-prompt pb-code">{text}</pre>
        <p className="calc-note">
          {shop ? 'Cesty ke košíku a účtu upravte podle svého e-shopu. ' : ''}
          Než stávající soubor přepíšete, podívejte se, co v něm je. Na hotových platformách se upravuje v administraci,
          nebo ho spravuje poskytovatel.
        </p>
      </div>
    </div>
  );
}
