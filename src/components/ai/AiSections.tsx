"use client";

import Link from 'next/link';
import { useEffect, useState, type CSSProperties } from 'react';
import AiQuickForm from './AiQuickForm';
import { motion } from 'framer-motion';
import { FaChalkboardTeacher, FaUserTie, FaUsers } from 'react-icons/fa';
import { useLoop, ramp, easeOut, easeInOut, easeBack, lerp } from '../home/loop';

const EASE = [0.22, 1, 0.36, 1] as const;
const VIOLET = '#9B5DE5';
const VIOLET_INK = '#6B2FB3';
const INK = '#1d1d24';
const SOFT = '#5d6070';
const TEAL = '#2BB39A';
const CORAL = '#FF6B73';

const VARS = { '--accent': VIOLET, '--bg': '#EFE3FB', '--ink-accent': VIOLET_INK } as CSSProperties;

/* ------------------------------------------------------------------ */
/* Kde začít – situace firmy → doporučený první krok                   */
/* ------------------------------------------------------------------ */
type Path = {
  id: string;
  pain: string;
  title: string;
  steps: string[];
  time: string;
  get: string;
  article: { href: string; label: string };
};

const PATHS: Path[] = [
  {
    id: 'nevim',
    pain: 'Nevíme, kde by nám AI pomohla',
    title: 'Mapa opakované práce',
    steps: [
      'Projdu s lidmi z každého oddělení, co dělají každý týden pořád stejně.',
      'U každé úlohy zapíšeme, jak často se dělá, kolik minut trvá a jak velká je cena chyby.',
      'Seřadíme je podle přínosu a vybereme jednu, na které AI vyzkoušíme.',
    ],
    time: 'zhruba týden',
    get: 'Seznam úloh s časem a doporučením, kde začít a co nechat lidem.',
    article: { href: '/poradna/ai-ve-firme', label: 'AI ve firmě: kde ušetří čas' },
  },
  {
    id: 'chaos',
    pain: 'Každý používá AI po svém, nebo vůbec',
    title: 'Školení a pravidla pro celý tým',
    steps: [
      'Krátký průzkum: kdo co používá, na čem a na jakém účtu.',
      'Workshop, na kterém si každý vyzkouší AI na své opakované úloze.',
      'Pravidla na jednu stránku, firemní účty a sdílená zadání, která fungují.',
    ],
    time: '1–2 týdny',
    get: 'Proškolený tým, pravidla používání a sadu ověřených zadání pro vaši práci.',
    article: { href: '/poradna/jak-psat-prompty', label: 'Jak psát prompty, které fungují' },
  },
  {
    id: 'prepis',
    pain: 'Pořád něco přepisujeme a kopírujeme',
    title: 'Automatizace s kontrolou člověka',
    steps: [
      'Změříme úlohu a projdeme dvacet skutečných dokladů, e-mailů nebo objednávek.',
      'Postavím pilot v nástroji, který už máte, s místem, kde člověk sporné případy schválí.',
      'Měsíc běží naostro a počítáme ušetřený čas i chyby.',
    ],
    time: 'pilot 2–4 týdny',
    get: 'Fungující automatizaci, návod pro lidi a srovnání čísel před a po.',
    article: { href: '/poradna/automatizace-s-ai', label: 'Automatizace s AI: co se vyplatí' },
  },
  {
    id: 'dotazy',
    pain: 'Lidé se pořád ptají na totéž',
    title: 'Firemní asistent nad vašimi dokumenty',
    steps: [
      'Vybereme a uklidíme podklady: ceníky, směrnice, postupy, vzory.',
      'Nastavím asistenta a otestujeme ho na třiceti otázkách, které u vás opravdu padají.',
      'Zaučím tým a domluvíme, kdo podklady aktualizuje.',
    ],
    time: '2–3 týdny',
    get: 'Asistenta, který odpovídá z vašich podkladů a ukáže, odkud odpověď vzal.',
    article: { href: '/poradna/firemni-ai-asistent', label: 'Firemní AI asistent nad dokumenty' },
  },
  {
    id: 'bezpecnost',
    pain: 'Bojíme se o data a nevíme, co smíme',
    title: 'Audit používání AI a bezpečnost',
    steps: [
      'Zmapujeme, jaké nástroje, účty a doplňky lidé ve firmě používají.',
      'Zkontroluji nastavení tarifů, oprávnění k dokumentům a napojení na e-mail a systémy.',
      'Pravidla, krátké školení o rizicích a postup pro případ, že něco unikne.',
    ],
    time: '1–2 týdny',
    get: 'Přehled rizik seřazený podle závažnosti a pravidla, která lidé dodrží.',
    article: { href: '/poradna/bezpecnost-ai-ve-firme', label: 'Bezpečnost AI ve firmě' },
  },
];

function StartPicker({ id, setId }: { id: string; setId: (id: string) => void }) {
  const p = PATHS.find((x) => x.id === id)!;
  return (
    <section className="ai-sec" id="kde-zacit">
      <div className="section-head">
        <p className="eyebrow">Kde začít</p>
        <h2 className="section-title">Co vás teď trápí nejvíc?</h2>
      </div>
      <div className="ai-start">
        <div className="ai-pains" role="tablist" aria-label="Situace ve firmě">
          {PATHS.map((x) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={x.id === id}
              aria-controls="ai-path"
              className={x.id === id ? 'on' : undefined}
              onClick={() => setId(x.id)}
            >
              {x.pain}
            </button>
          ))}
        </div>
        <motion.div
          key={p.id}
          id="ai-path"
          role="tabpanel"
          className="ai-path"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <p className="ai-path-kicker">Doporučený první krok</p>
          <h3>{p.title}</h3>
          <ol>
            {p.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <dl className="ai-path-meta">
            <div>
              <dt>Jak dlouho</dt>
              <dd>{p.time}</dd>
            </div>
            <div>
              <dt>Co odnesete</dt>
              <dd>{p.get}</dd>
            </div>
          </dl>
          <div className="ai-path-links">
            <a href="#rychly-kontakt" className="svc-link" style={{ background: '#B48AF0' }}>
              Probrat to nezávazně <span aria-hidden="true">→</span>
            </a>
            <Link href={p.article.href} className="ai-path-art">
              Poradna: {p.article.label}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Postup spolupráce – animace: hodiny týdně klesají s každým krokem   */
/* ------------------------------------------------------------------ */
const STEPS = [
  { t: 'Mapa úloh', d: 'Zapíšeme, co se opakuje, jak často a kolik minut to trvá. To je výchozí číslo.' },
  { t: 'Pilot', d: 'Jedna úloha, skutečná data a člověk, který výsledek schvaluje. Zbytek firmy zatím pracuje postaru.' },
  { t: 'Školení a pravidla', d: 'Tým se učí na úloze z pilotu. K tomu pravidla, co do AI patří a kdo co kontroluje.' },
  { t: 'Měření po měsíci', d: 'Stejné měření jako na začátku. Podle čísel rozhodneme, co rozšířit a co zrušit.' },
];

const PX = [70, 230, 390, 550];
const BARS = [12, 9, 6, 4.5]; // hodiny týdně po jednotlivých krocích (modelový příklad)

function ProcessAnim() {
  const [ref, t] = useLoop<SVGSVGElement>(10, 0.86);
  const out = 1 - ramp(t, 0.93, 0.99);
  const reach = (i: number) => easeOut(ramp(t, 0.06 + i * 0.2, 0.14 + i * 0.2));
  const dotX = (() => {
    for (let i = 3; i >= 1; i--) {
      const k = easeInOut(ramp(t, 0.14 + (i - 1) * 0.2, 0.06 + i * 0.2));
      if (k > 0) return lerp(PX[i - 1], PX[i], k);
    }
    return PX[0];
  })();
  return (
    <svg ref={ref} viewBox="0 0 620 300" className="illu" aria-hidden="true">
      <g opacity={out}>
        <line x1={PX[0]} y1={70} x2={PX[3]} y2={70} stroke={INK} strokeOpacity={0.15} strokeWidth={4} strokeLinecap="round" />
        <line x1={PX[0]} y1={70} x2={dotX} y2={70} stroke={VIOLET} strokeWidth={4} strokeLinecap="round" />
        {STEPS.map((s, i) => {
          const k = reach(i);
          return (
            <g key={s.t} transform={`translate(${PX[i]} 70)`}>
              <circle r={18} fill="#fff" stroke={k > 0.5 ? VIOLET : '#c9cad3'} strokeWidth={3} />
              <circle r={18 * easeBack(k)} fill={VIOLET} opacity={k} />
              <text y={5} textAnchor="middle" fontSize={14} fontWeight={800} fill={k > 0.5 ? '#fff' : SOFT}>
                {i + 1}
              </text>
              <text y={-30} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INK}>
                {s.t}
              </text>
            </g>
          );
        })}
        <circle cx={dotX} cy={70} r={7} fill="#fff" stroke={VIOLET} strokeWidth={3} />

        {/* hodiny týdně na opakované úloze */}
        <text x={40} y={130} fontSize={11.5} fontWeight={800} fill={SOFT} letterSpacing="0.08em">
          HODIN TÝDNĚ NA OPAKOVANÉ ÚLOZE
        </text>
        <line x1={40} y1={270} x2={600} y2={270} stroke={INK} strokeOpacity={0.2} strokeWidth={1.5} />
        {BARS.map((h, i) => {
          const k = reach(i);
          const H = h * 8 * easeOut(k);
          const done = i === 3 && k > 0.9;
          return (
            <g key={i} transform={`translate(${PX[i]} 270)`} opacity={lerp(0.2, 1, k)}>
              <rect x={-34} y={-H} width={68} height={H} rx={10} fill={i === 0 ? '#c9cad3' : done ? TEAL : VIOLET} opacity={i === 0 ? 1 : 0.85} />
              <text y={-H - 10} textAnchor="middle" fontSize={15} fontWeight={800} fill={INK} opacity={k}>
                {i === 0 ? 'dnes ' : ''}
                {String(h).replace('.', ',')} h
              </text>
            </g>
          );
        })}
        <g opacity={easeOut(ramp(t, 0.74, 0.8))} transform="translate(475 168)">
          <rect x={-58} y={-16} width={116} height={30} rx={15} fill={TEAL} fillOpacity={0.18} stroke={TEAL} strokeWidth={1.5} />
          <text y={4} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1D7968">
            −7,5 h týdně
          </text>
        </g>
      </g>
    </svg>
  );
}

function Process() {
  return (
    <section className="ai-sec" id="postup">
      <div className="section-head">
        <p className="eyebrow">Postup</p>
        <h2 className="section-title">Nejdřív čísla, pak nástroje.</h2>
      </div>
      <div className="ai-process">
        <figure className="ai-process-anim">
          <ProcessAnim />
          <figcaption>Modelový příklad: úloha, která zabírala 12 hodin týdně, po pilotu a zaškolení zabere 4,5 hodiny.</figcaption>
        </figure>
        <ol className="ai-steps">
          {STEPS.map((s, i) => (
            <motion.li
              key={s.t}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ delay: i * 0.08, duration: 0.55, ease: EASE }}
            >
              <span className="ai-step-no">{i + 1}</span>
              <div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Školení – tři úrovně                                                */
/* ------------------------------------------------------------------ */
const LEVELS = [
  {
    icon: <FaUsers />,
    who: 'Celý tým',
    len: 'půldenní workshop',
    items: [
      'Jak AI funguje a proč si občas vymýšlí',
      'Zadání, která fungují, rovnou na vašich úlohách',
      'Co do AI nevkládat a jak nastavit účet',
      'Jak výstup zkontrolovat, než odejde ven',
    ],
  },
  {
    icon: <FaChalkboardTeacher />,
    who: 'Klíčoví lidé',
    len: 'celodenní pokročilý kurz',
    items: [
      'Šablony a vlastní asistenti (Projekty, GPTs, Gemy)',
      'Práce s dokumenty, tabulkami a daty',
      'První automatizace bez programování',
      'Jak měřit, kolik AI opravdu ušetřila',
    ],
  },
  {
    icon: <FaUserTie />,
    who: 'Vedení',
    len: 'dvouhodinové setkání',
    items: [
      'Kde AI firmě ušetří a kde jen přidá práci',
      'Rizika, odpovědnost a co žádá AI Act',
      'Kdo ve firmě AI vlastní a hlídá pravidla',
      'Plán na prvních 90 dní',
    ],
  },
];

function Training() {
  return (
    <section className="ai-sec" id="skoleni">
      <div className="section-head">
        <p className="eyebrow">Školení AI pro firmy</p>
        <h2 className="section-title">Každý se učí to, co bude dělat.</h2>
      </div>
      <div className="ai-levels">
        {LEVELS.map((l, i) => (
          <motion.article
            key={l.who}
            className="ai-level"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: EASE }}
          >
            <span className="tile-icon">{l.icon}</span>
            <h3>{l.who}</h3>
            <p className="ai-level-len">{l.len}</p>
            <ul>
              {l.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
      <p className="ai-note">
        Školím česky, u vás ve firmě nebo online. Příklady beru z vaší práce, takže si lidé odnesou zadání, která druhý den
        použijí.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Test připravenosti na AI                                            */
/* ------------------------------------------------------------------ */
const QUESTIONS = [
  {
    q: 'Lidé používají AI na firemních účtech, ne na soukromých.',
    tip: 'Pořiďte firemní tarif aspoň lidem, kteří AI používají nejvíc. Nad soukromými účty nemáte kontrolu.',
  },
  {
    q: 'Máte sepsané, co do AI patří a co ne.',
    tip: 'Stačí jedna stránka jako semafor: co klidně, co jen bez jmen a čísel, co nikdy.',
  },
  {
    q: 'Víte, které úlohy se opakují a kolik času zabírají.',
    tip: 'Týden si zapisujte opakované úlohy a minuty. Bez výchozího čísla nepoznáte, jestli AI pomohla.',
  },
  {
    q: 'Lidé prošli aspoň krátkým školením.',
    tip: 'Půldenní workshop na vlastních úlohách udělá víc než licence pro všechny bez zaučení.',
  },
  {
    q: 'Ceníky, směrnice a vzory máte aktuální a na jednom místě.',
    tip: 'Asistent odpovídá jen tak dobře, jak dobré má podklady. Úklid dokumentů je první krok k firemnímu asistentovi.',
  },
  {
    q: 'Vaše systémy umí export nebo napojení (e-shop, účetnictví, tabulky).',
    tip: 'Zjistěte, jestli vaše systémy mají API nebo aspoň pravidelný export. Bez toho automatizace skončí u kopírování.',
  },
  {
    q: 'Někdo ve firmě má AI na starosti.',
    tip: 'Určete jednoho člověka, který sbírá dotazy, sdílí zadání, která fungují, a hlídá pravidla.',
  },
  {
    q: 'Text od AI vždycky přečte člověk, než odejde k zákazníkovi.',
    tip: 'Zaveďte pravidlo, že nic od AI neodchází ven bez přečtení, a čísla a ceny se ověřují.',
  },
];

const ANSWERS = [
  { v: 2, l: 'Ano' },
  { v: 1, l: 'Částečně' },
  { v: 0, l: 'Ne' },
];

function Readiness({ onResult }: { onResult: (r: string) => void }) {
  const [a, setA] = useState<(number | null)[]>(() => QUESTIONS.map(() => null));
  const answered = a.filter((x) => x !== null).length;
  const score = Math.round((a.reduce<number>((s, x) => s + (x ?? 0), 0) / (QUESTIONS.length * 2)) * 100);
  const gaps = QUESTIONS.map((q, i) => ({ ...q, v: a[i] }))
    .filter((q) => q.v !== null && q.v < 2)
    .sort((x, y) => (x.v ?? 0) - (y.v ?? 0))
    .slice(0, 3);
  const level =
    score < 40
      ? { t: 'Začátek', d: 'Než začnete automatizovat, srovnejte účty, pravidla a základní školení. Jinak AI přidá víc rizik než úspory.', c: CORAL }
      : score < 75
        ? { t: 'Na cestě', d: 'Základ máte. Vyberte jednu opakovanou úlohu, změřte ji a vyzkoušejte na ní pilot.', c: '#F29E4C' }
        : { t: 'Připraveni na automatizaci', d: 'Můžete propojovat AI s vašimi systémy a stavět firemního asistenta.', c: TEAL };
  const summary = answered >= 3 ? `Test připravenosti: ${score} % (${level.t}), zodpovězeno ${answered} z ${QUESTIONS.length}` : '';
  useEffect(() => onResult(summary), [summary, onResult]);
  const R = 52;
  const C = 2 * Math.PI * R;

  return (
    <section className="ai-sec" id="test">
      <div className="section-head">
        <p className="eyebrow">Test za dvě minuty</p>
        <h2 className="section-title">Jak je vaše firma připravená na AI?</h2>
      </div>
      <div className="ai-test">
        <ol className="ai-qs">
          {QUESTIONS.map((q, i) => (
            <li key={q.q}>
              <p id={`aiq-${i}`}>{q.q}</p>
              <div className="ai-ans" role="radiogroup" aria-labelledby={`aiq-${i}`}>
                {ANSWERS.map((x) => (
                  <button
                    key={x.l}
                    type="button"
                    role="radio"
                    aria-checked={a[i] === x.v}
                    className={a[i] === x.v ? `on v${x.v}` : undefined}
                    onClick={() => setA((s) => s.map((y, j) => (j === i ? x.v : y)))}
                  >
                    {x.l}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ol>
        <aside className="ai-result" aria-live="polite">
          <svg viewBox="0 0 140 140" className="ai-gauge" aria-hidden="true">
            <circle cx={70} cy={70} r={R} fill="none" stroke="#eeeef3" strokeWidth={14} />
            <circle
              cx={70}
              cy={70}
              r={R}
              fill="none"
              stroke={answered ? level.c : '#eeeef3'}
              strokeWidth={14}
              strokeLinecap="round"
              strokeDasharray={`${(C * score) / 100} ${C}`}
              transform="rotate(-90 70 70)"
              style={{ transition: 'stroke-dasharray 0.6s cubic-bezier(.22,1,.36,1), stroke 0.4s ease' }}
            />
            <text x={70} y={78} textAnchor="middle" fontSize={28} fontWeight={800} fill={INK}>
              {answered ? `${score} %` : '–'}
            </text>
          </svg>
          {answered < 3 ? (
            <p className="ai-result-hint">Odpovězte aspoň na tři otázky a uvidíte, kde začít.</p>
          ) : (
            <>
              <p className="ai-result-level" style={{ color: level.c === TEAL ? '#1D7968' : level.c === CORAL ? '#B8313B' : '#A3570C' }}>
                {level.t}
              </p>
              <p className="ai-result-text">{level.d}</p>
              {gaps.length > 0 && (
                <>
                  <p className="ai-result-kicker">Začněte tímhle</p>
                  <ul className="ai-gaps">
                    {gaps.map((g) => (
                      <li key={g.q}>{g.tip}</li>
                    ))}
                  </ul>
                </>
              )}
              <a href="#rychly-kontakt" className="svc-link" style={{ background: '#B48AF0' }}>
                Probrat výsledek <span aria-hidden="true">→</span>
              </a>
            </>
          )}
          {answered > 0 && answered < QUESTIONS.length && (
            <p className="ai-result-count">
              Zodpovězeno {answered} z {QUESTIONS.length}
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}

// Doplňkové sekce stránky AI pro firmy (vykresluje je ServicePage jen pro obor „ai“)
export default function AiSections() {
  const [pathId, setPathId] = useState(PATHS[0].id);
  const [result, setResult] = useState('');
  return (
    <div className="ai-extra" style={VARS}>
      <StartPicker id={pathId} setId={setPathId} />
      <Process />
      <Training />
      <Readiness onResult={setResult} />
      <AiQuickForm pathId={pathId} result={result} />
    </div>
  );
}
