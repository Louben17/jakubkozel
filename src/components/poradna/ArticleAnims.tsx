"use client";

import { memo, type ReactNode } from 'react';
import { useLoop, ramp, easeOut, easeInOut, easeBack, lerp } from '../home/loop';

const INK = '#1d1d24';
const ORANGE = '#F29E4C';
const ORANGE_INK = '#A3570C';
const TEAL = '#2BB39A';
const CREAM = '#FFF7EE';
const SOFT = '#5d6070';

// Rámeček animované ilustrace v článku (popisek čte i čtečka obrazovky, SVG je dekorativní)
export function AnimFigure({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="art-anim">
      <div className="art-anim-stage">{children}</div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* A4 v pixelech – výřez listu pod lupou při 72, 150 a 300 DPI          */
/* ------------------------------------------------------------------ */

// barva bodu motivu v souřadnicích výřezu 0..1 (kus oranžového kruhu a tyrkysové vlny)
function sample(x: number, y: number) {
  if (Math.hypot(x - 0.62, y - 0.42) < 0.38) return ORANGE;
  if (y > 0.78 + 0.08 * Math.sin(x * 6)) return TEAL;
  return CREAM;
}

const STEPS = [
  { n: 6, dpi: 72, px: '595 × 842 px', a: 0.18, b: 0.4 },
  { n: 12, dpi: 150, px: '1240 × 1754 px', a: 0.4, b: 0.6 },
  { n: 28, dpi: 300, px: '2480 × 3508 px', a: 0.6, b: 0.88 },
];

// memo: mřížka se překreslí jen při prolínání, ne v každém snímku smyčky
const PixelGrid = memo(function PixelGrid({ n, opacity }: { n: number; opacity: number }) {
  if (opacity <= 0.01) return null;
  const s = 220 / n;
  const cells = [];
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      cells.push(<rect key={`${i}-${j}`} x={i * s} y={j * s} width={s + 0.4} height={s + 0.4} fill={sample((i + 0.5) / n, (j + 0.5) / n)} />);
  return (
    <g opacity={opacity}>
      {cells}
      {n < 20 && (
        <g stroke="#fff" strokeOpacity={0.55} strokeWidth={0.8}>
          {Array.from({ length: n - 1 }, (_, k) => (
            <g key={k}>
              <line x1={(k + 1) * s} y1={0} x2={(k + 1) * s} y2={220} />
              <line x1={0} y1={(k + 1) * s} x2={220} y2={(k + 1) * s} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
});

export function PixelAnim() {
  const [ref, t] = useLoop<SVGSVGElement>(10, 0.8);
  const out = 1 - ramp(t, 0.92, 0.98);
  const sheet = easeOut(ramp(t, 0, 0.08));
  const lens = easeBack(ramp(t, 0.08, 0.16));
  const panel = easeOut(ramp(t, 0.12, 0.2));
  const active = [...STEPS].reverse().find((s) => t >= s.a) ?? STEPS[0];

  return (
    <svg ref={ref} viewBox="0 0 600 300" className="illu" aria-hidden="true">
      <g opacity={out}>
        {/* list A4 s motivem */}
        <g transform={`translate(30 ${lerp(70, 40, sheet)})`} opacity={sheet}>
          <rect width={156} height={220} rx={3} fill="#fff" stroke={INK} strokeOpacity={0.12} />
          <clipPath id="pa-sheet">
            <rect width={156} height={220} rx={3} />
          </clipPath>
          <g clipPath="url(#pa-sheet)">
            <circle cx={96} cy={78} r={52} fill={ORANGE} />
            <path d="M0 170 Q40 150 80 168 T156 160 V220 H0 Z" fill={TEAL} />
            <rect x={18} y={190} width={60} height={5} rx={2.5} fill="#fff" opacity={0.8} />
          </g>
          <text x={78} y={240} textAnchor="middle" fontSize={12} fontWeight={700} fill={SOFT}>
            A4 · 210 × 297 mm
          </text>
          {/* lupa nad hranou kruhu */}
          <g transform={`translate(70 40) scale(${lens})`} opacity={lens}>
            <rect x={-6} y={-6} width={48} height={48} rx={6} fill="none" stroke={INK} strokeWidth={2.5} />
          </g>
        </g>

        {/* spojnice lupa → výřez */}
        <g stroke={INK} strokeOpacity={0.18 * panel} strokeDasharray="3 4">
          <line x1={136} y1={74} x2={230} y2={40} />
          <line x1={136} y1={116} x2={230} y2={260} />
        </g>

        {/* zvětšený výřez */}
        <g transform="translate(230 40)" opacity={panel}>
          <clipPath id="pa-zoom">
            <rect width={220} height={220} rx={10} />
          </clipPath>
          <g clipPath="url(#pa-zoom)">
            <rect width={220} height={220} fill={CREAM} />
            {STEPS.map((s, i) => {
              const next = STEPS[i + 1];
              const op = easeInOut(ramp(t, s.a, s.a + 0.05)) * (next ? 1 - easeInOut(ramp(t, next.a, next.a + 0.05)) : 1);
              return <PixelGrid key={s.n} n={s.n} opacity={op} />;
            })}
          </g>
          <rect width={220} height={220} rx={10} fill="none" stroke={INK} strokeOpacity={0.15} />
        </g>

        {/* DPI a počet pixelů A4 */}
        <g transform="translate(472 80)" opacity={panel}>
          {STEPS.map((s) => {
            const on = s === active && t >= STEPS[0].a;
            return (
              <g key={s.dpi} transform={`translate(0 ${STEPS.indexOf(s) * 62})`}>
                <text fontSize={22} fontWeight={800} fill={on ? ORANGE_INK : INK} opacity={on ? 1 : 0.25}>
                  {s.dpi}
                </text>
                <text y={18} fontSize={10.5} fontWeight={600} fill={SOFT} opacity={on ? 1 : 0.35}>
                  DPI · {s.px}
                </text>
              </g>
            );
          })}
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Obálky – A4 se přeloží na třetiny a zajede do obálky DL             */
/* ------------------------------------------------------------------ */
export function EnvelopeAnim() {
  const [ref, t] = useLoop<SVGSVGElement>(10, 0.86);
  const out = 1 - ramp(t, 0.92, 0.98);
  const letterIn = easeOut(ramp(t, 0, 0.07));
  const foldBottom = easeInOut(ramp(t, 0.1, 0.22));
  const foldTop = easeInOut(ramp(t, 0.24, 0.36));
  const envIn = easeOut(ramp(t, 0.36, 0.45));
  const over = easeInOut(ramp(t, 0.46, 0.55)); // přesun nad obálku
  const down = easeInOut(ramp(t, 0.55, 0.64)); // zasunutí shora
  const flap = easeInOut(ramp(t, 0.66, 0.76));

  // dopis 140 × 198 (A4 v měřítku), třetiny po 66; obálka DL 147 × 73
  const sB = 1 - 2 * foldBottom; // spodní třetina se přehne nahoru
  const sT = 1 - 2 * foldTop; // horní třetina se přehne dolů
  const EX = 380;
  const EY = 150;
  // složený dopis = střední třetina (y 66..132 v souřadnicích dopisu)
  const lx = lerp(100, EX + 3.5, over);
  const ly = lerp(lerp(30, EY - 150, over), EY + 4 - 66, down) - (1 - letterIn) * 30;
  const label = down > 0.98 ? 'v obálce DL 110 × 220 mm' : foldTop > 0.98 ? 'na třetiny: 99 × 210 mm' : 'A4 · 210 × 297 mm';
  const envT = `translate(0 ${(1 - envIn) * 14})`;
  const sF = 1 - 2 * flap; // chlopeň: otevřená nahoru (1) → zavřená dolů (−1)
  const flapEl = (
    <g transform={`${envT} translate(0 ${EY}) scale(1 ${sF}) translate(0 ${-EY})`} opacity={envIn}>
      <path d={`M${EX} ${EY} L${EX + 73.5} ${EY - 40} L${EX + 147} ${EY} Z`} fill={sF < 0 ? ORANGE : '#F4E3CF'} stroke={ORANGE} strokeOpacity={0.5} />
    </g>
  );

  const lines = (y0: number, n: number) =>
    Array.from({ length: n }, (_, i) => <rect key={i} x={16} y={y0 + i * 10} width={i === n - 1 ? 60 : 108} height={3.5} rx={1.75} fill={INK} opacity={0.14} />);

  return (
    <svg ref={ref} viewBox="0 0 600 300" className="illu" aria-hidden="true">
      <g opacity={out}>
        {/* obálka – zadní stěna a otevřená chlopeň (za dopisem) */}
        <g transform={envT} opacity={envIn}>
          <rect x={EX} y={EY} width={147} height={73} rx={3} fill="#F4E3CF" />
        </g>
        {sF >= 0 && flapEl}

        {/* dopis */}
        <g transform={`translate(${lx} ${ly})`} opacity={letterIn}>
          <rect x={0} y={66} width={140} height={66} fill="#fff" stroke={INK} strokeOpacity={0.12} />
          {lines(78, 4)}
          {/* spodní třetina – přehnutí kolem y = 132 */}
          <g transform={`translate(0 132) scale(1 ${sB}) translate(0 -132)`}>
            <rect x={0} y={132} width={140} height={66} fill={sB > 0 ? '#fff' : '#F1F1F5'} stroke={INK} strokeOpacity={0.12} />
            {sB > 0 && lines(142, 4)}
          </g>
          {/* horní třetina – přehnutí kolem y = 66; na rubu je adresa, která skončí v okénku */}
          <g transform={`translate(0 66) scale(1 ${sT}) translate(0 -66)`}>
            <rect x={0} y={0} width={140} height={66} fill={sT > 0 ? '#fff' : '#FAFAFC'} stroke={INK} strokeOpacity={0.12} />
            {sT > 0 ? (
              <>
                <circle cx={22} cy={18} r={7} fill={ORANGE} />
                {lines(36, 2)}
              </>
            ) : (
              <g transform="translate(0 66) scale(1 -1)">
                <rect x={20} y={32} width={46} height={4} rx={2} fill={INK} opacity={0.5} />
                <rect x={20} y={40} width={34} height={4} rx={2} fill={INK} opacity={0.32} />
                <rect x={20} y={48} width={40} height={4} rx={2} fill={INK} opacity={0.32} />
              </g>
            )}
          </g>
        </g>

        {/* obálka – přední stěna s okénkem (evenodd = díra), zavřená chlopeň před dopisem */}
        <g transform={envT} opacity={envIn}>
          <path
            d={`M${EX} ${EY + 10} H${EX + 147} V${EY + 73} H${EX} Z M${EX + 13} ${EY + 32} h60 v30 h-60 Z`}
            fillRule="evenodd"
            fill="#FBEBD7"
            stroke={ORANGE}
            strokeOpacity={0.5}
          />
          <rect x={EX + 13} y={EY + 32} width={60} height={30} rx={2} fill="none" stroke={ORANGE} strokeOpacity={0.6} />
        </g>
        {sF < 0 && flapEl}

        <text x={300} y={284} textAnchor="middle" fontSize={14} fontWeight={700} fill={ORANGE_INK}>
          {label}
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Formáty B – A3 až A6 do sebe, úhlopříčka 1 : √2, pak B4 a C4        */
/* ------------------------------------------------------------------ */
const K = 0.6; // px na mm
const OX = 70;
const OY = 280;
const SHEETS = [
  { name: 'A3', w: 297, h: 420, c: INK, dash: '', a: 0.02 },
  { name: 'A4', w: 210, h: 297, c: INK, dash: '', a: 0.1 },
  { name: 'A5', w: 148, h: 210, c: INK, dash: '', a: 0.18 },
  { name: 'A6', w: 105, h: 148, c: INK, dash: '', a: 0.26 },
  { name: 'B4', w: 250, h: 353, c: ORANGE, dash: '6 4', a: 0.5 },
  { name: 'C4', w: 229, h: 324, c: TEAL, dash: '2 3', a: 0.62 },
];

export function FormatsAnim() {
  const [ref, t] = useLoop<SVGSVGElement>(10, 0.85);
  const out = 1 - ramp(t, 0.92, 0.98);
  const diag = easeInOut(ramp(t, 0.36, 0.46));
  const dLen = Math.hypot(297, 420) * K * 1.08;

  return (
    <svg ref={ref} viewBox="0 0 600 300" className="illu" aria-hidden="true">
      <g opacity={out}>
        {SHEETS.map((s) => {
          const p = easeInOut(ramp(t, s.a, s.a + 0.1));
          const per = 2 * (s.w + s.h) * K;
          const lab = easeOut(ramp(t, s.a + 0.06, s.a + 0.12));
          const isA = s.name.startsWith('A');
          return (
            <g key={s.name}>
              <rect
                x={OX}
                y={OY - s.h * K}
                width={s.w * K}
                height={s.h * K}
                fill={isA ? '#fff' : s.c}
                fillOpacity={isA ? 0.6 * p : 0.08 * p}
                stroke={s.c}
                strokeOpacity={isA ? 0.55 : 1}
                strokeWidth={isA ? 1.3 : 2}
                strokeDasharray={s.dash || per}
                strokeDashoffset={s.dash ? 0 : per * (1 - p)}
                opacity={s.dash ? p : 1}
              />
              <text
                x={isA ? OX + s.w * K - 6 : OX + 6}
                y={isA ? OY - s.h * K + 15 : OY - s.h * K - 5}
                textAnchor={isA ? 'end' : 'start'}
                fontSize={isA ? 12 : 13}
                fontWeight={800}
                fill={isA ? INK : s.c === ORANGE ? ORANGE_INK : '#1D7968'}
                opacity={lab}
              >
                {s.name}
              </text>
            </g>
          );
        })}

        {/* úhlopříčka přes pravé horní rohy – všechny formáty mají stejný poměr stran */}
        <line
          x1={OX}
          y1={OY}
          x2={OX + 297 * K * 1.08}
          y2={OY - 420 * K * 1.08}
          stroke="#6C7BD0"
          strokeWidth={1.5}
          strokeDasharray={dLen}
          strokeDashoffset={dLen * (1 - diag)}
        />

        {/* legenda */}
        <g transform="translate(330 70)">
          {[
            { text: 'Řada A: každý další formát je polovina', c: INK, a: 0.06 },
            { text: 'Rohy leží na jedné přímce: poměr 1 : √2', c: '#4957C0', a: 0.4 },
            { text: 'B4 250 × 353 mm: mezi A4 a A3', c: ORANGE_INK, a: 0.54 },
            { text: 'C4 229 × 324 mm: obálka na A4', c: '#1D7968', a: 0.66 },
          ].map((l, i) => {
            const o = easeOut(ramp(t, l.a, l.a + 0.06));
            return (
              <text key={l.text} x={lerp(12, 0, o)} y={i * 36} fontSize={13.5} fontWeight={700} fill={l.c} opacity={o}>
                {l.text}
              </text>
            );
          })}
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* QR kód – telefon couvá, kód roste: velikost = vzdálenost / 10       */
/* ------------------------------------------------------------------ */

// pevný „QR“ 21 × 21 (verze 1): tři hledací čtverce + pseudonáhodné moduly (deterministicky kvůli hydrataci)
const QR_N = 21;
const QR_CELLS = (() => {
  const cells: [number, number][] = [];
  let seed = 7;
  const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
  for (let y = 0; y < QR_N; y++) for (let x = 0; x < QR_N; x++) if (!inFinder(x, y) && rnd() < 0.48) cells.push([x, y]);
  return cells;
})();

const QrGlyph = memo(function QrGlyph() {
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <path d={`M${x} ${y}h7v7h-7Z M${x + 1} ${y + 1}v5h5v-5Z`} fillRule="evenodd" fill={INK} />
      <rect x={x + 2} y={y + 2} width={3} height={3} fill={INK} />
    </g>
  );
  return (
    <g>
      <rect x={-1} y={-1} width={QR_N + 2} height={QR_N + 2} fill="#fff" />
      {finder(0, 0)}
      {finder(14, 0)}
      {finder(0, 14)}
      {QR_CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1.04} height={1.04} fill={INK} />
      ))}
    </g>
  );
});

export function QrAnim() {
  const [ref, t] = useLoop<SVGSVGElement>(10, 0.84);
  const out = 1 - ramp(t, 0.92, 0.98);
  const intro = easeOut(ramp(t, 0, 0.07));
  const d = 30 + 70 * easeInOut(ramp(t, 0.28, 0.38)) + 100 * easeInOut(ramp(t, 0.58, 0.68)); // cm
  const s = d * 0.8; // strana kódu v px (svisle zveličeno, poměr drží popisky)
  const QX = 400;
  const CY = 140;
  const px = QX - d * 1.6;
  const dist = d < 99.5 ? `${Math.round(d)} cm` : `${(d / 100).toFixed(1).replace('.', ',')} m`;
  const size = `${Math.round(d / 10)} cm`;

  return (
    <svg ref={ref} viewBox="0 0 600 300" className="illu" aria-hidden="true">
      <g opacity={out * intro}>
        <text x={24} y={34} fontSize={15} fontWeight={800} fill={INK}>
          Vzdálenost : velikost = 10 : 1
        </text>
        <text x={24} y={54} fontSize={11.5} fontWeight={600} fill={SOFT}>
          Telefon vidí kód pořád stejně velký
        </text>

        {/* zorný kužel z telefonu na hrany kódu */}
        <path d={`M${px} ${CY} L${QX} ${CY - s / 2} L${QX} ${CY + s / 2} Z`} fill={ORANGE} fillOpacity={0.12} />
        <g stroke={ORANGE} strokeWidth={1.4} strokeDasharray="4 4">
          <line x1={px} y1={CY} x2={QX} y2={CY - s / 2} />
          <line x1={px} y1={CY} x2={QX} y2={CY + s / 2} />
        </g>

        {/* telefon */}
        <g transform={`translate(${px - 24} ${CY - 22})`}>
          <rect width={24} height={44} rx={5} fill={INK} />
          <rect x={2.5} y={4} width={19} height={34} rx={2.5} fill={TEAL} opacity={0.85} />
          <rect x={7} y={14} width={10} height={10} rx={1} fill="#fff" />
        </g>

        {/* kód */}
        <g transform={`translate(${QX} ${CY - s / 2}) scale(${s / QR_N})`}>
          <QrGlyph />
        </g>
        <rect x={QX} y={CY - s / 2} width={s} height={s} fill="none" stroke={INK} strokeOpacity={0.15} />
        <text x={QX + s / 2} y={CY - s / 2 - 10} textAnchor="middle" fontSize={15} fontWeight={800} fill={ORANGE_INK}>
          {size}
        </text>

        {/* vzdálenost */}
        <g stroke={SOFT} strokeOpacity={0.6} strokeWidth={1.2}>
          <line x1={px - 12} y1={262} x2={QX} y2={262} />
          <line x1={px - 12} y1={256} x2={px - 12} y2={268} />
          <line x1={QX} y1={256} x2={QX} y2={268} />
        </g>
        <text x={(px - 12 + QX) / 2} y={284} textAnchor="middle" fontSize={14} fontWeight={800} fill={INK}>
          {dist}
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Velikost písma – kuželka, verzálka, x-výška; stejné body, jiná x-výška */
/* ------------------------------------------------------------------ */
export function TypeSizeAnim() {
  const [ref, t] = useLoop<SVGSVGElement>(10, 0.86);
  const out = 1 - ramp(t, 0.92, 0.98);
  const box = easeOut(ramp(t, 0, 0.1));
  const H = easeOut(ramp(t, 0.08, 0.18));
  const X = easeOut(ramp(t, 0.16, 0.26));
  const cmp = easeOut(ramp(t, 0.52, 0.62));
  const bars = easeInOut(ramp(t, 0.64, 0.74));
  const per = 2 * (210 + 200);

  // kuželka 200 px (y 40–240), účaří y 200, verzálka 70 % (y 60), x-výška 50 % (y 100)
  const lines = [
    { y: 60, label: 'výška verzálky ≈ 70 %', a: 0.28 },
    { y: 100, label: 'x-výška', a: 0.34 },
    { y: 200, label: 'účaří', a: 0.4 },
  ];
  const xs = [
    { x: 410, xh: 0.44 },
    { x: 500, xh: 0.56 },
  ];

  return (
    <svg ref={ref} viewBox="0 0 600 300" className="illu" aria-hidden="true">
      <g opacity={out}>
        {/* kuželka */}
        <rect
          x={40}
          y={40}
          width={210}
          height={200}
          fill="#fff"
          fillOpacity={0.7 * box}
          stroke={INK}
          strokeOpacity={0.35}
          strokeWidth={1.3}
          strokeDasharray={per}
          strokeDashoffset={per * (1 - box)}
        />
        <text x={145} y={262} textAnchor="middle" fontSize={12} fontWeight={700} fill={SOFT} opacity={box}>
          kuželka = velikost písma v bodech
        </text>

        {/* H a x poskládané z tahů, aby přesně seděly na linky */}
        <g fill={INK} opacity={H} transform={`translate(0 ${(1 - H) * 10})`}>
          <rect x={62} y={60} width={20} height={140} />
          <rect x={132} y={60} width={20} height={140} />
          <rect x={62} y={121} width={90} height={18} />
        </g>
        <clipPath id="ts-x">
          <rect x={164} y={100} width={74} height={100} />
        </clipPath>
        <g opacity={X} transform={`translate(0 ${(1 - X) * 10})`}>
          <g clipPath="url(#ts-x)" stroke={INK} strokeWidth={19}>
            <line x1={170} y1={94} x2={232} y2={206} />
            <line x1={232} y1={94} x2={170} y2={206} />
          </g>
        </g>

        {lines.map((l) => {
          const o = easeOut(ramp(t, l.a, l.a + 0.06));
          return (
            <g key={l.y} opacity={o}>
              <line x1={40} y1={l.y} x2={lerp(40, 340, o)} y2={l.y} stroke={ORANGE} strokeWidth={1.4} strokeDasharray="5 4" />
              <text x={262} y={l.y - 6} fontSize={11.5} fontWeight={700} fill={ORANGE_INK}>
                {l.label}
              </text>
            </g>
          );
        })}

        {/* stejných 12 bodů, jiná x-výška */}
        <g opacity={cmp} transform={`translate(${(1 - cmp) * 16} 0)`}>
          <text x={490} y={104} textAnchor="middle" fontSize={13} fontWeight={800} fill={INK}>
            obě 12 bodů
          </text>
          {xs.map((p) => {
            const h = p.xh * 100;
            return (
              <g key={p.x}>
                <rect x={p.x - 10} y={120} width={80} height={100} fill="none" stroke={INK} strokeOpacity={0.25} strokeDasharray="3 3" />
                <rect x={p.x - 6} y={200 - h * bars} width={4} height={h * bars} rx={2} fill={TEAL} />
                <clipPath id={`ts-c${p.x}`}>
                  <rect x={p.x + 2} y={200 - h} width={h} height={h} />
                </clipPath>
                <g clipPath={`url(#ts-c${p.x})`} stroke={INK} strokeWidth={h * 0.18}>
                  <line x1={p.x + 5} y1={196 - h} x2={p.x + h - 1} y2={204} />
                  <line x1={p.x + h - 1} y1={196 - h} x2={p.x + 5} y2={204} />
                </g>
                <text x={p.x + 30} y={238} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#1D7968" opacity={bars}>
                  x-výška {Math.round(p.xh * 100)} %
                </text>
              </g>
            );
          })}
        </g>

        <text x={490} y={276} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ORANGE_INK} opacity={easeOut(ramp(t, 0.44, 0.5))}>
          1 bod = 0,353 mm
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Roll-up – vytažení z kazety, člověk pro měřítko, zóny viditelnosti   */
/* ------------------------------------------------------------------ */
const RU_FLOOR = 272;
const ru = (cm: number) => RU_FLOOR - cm * 1.1; // výška nad zemí v cm → y

export function RollupAnim() {
  const [ref, t] = useLoop<SVGSVGElement>(10, 0.86);
  const out = 1 - ramp(t, 0.92, 0.98);
  const cas = easeOut(ramp(t, 0, 0.06));
  const ext = easeInOut(ramp(t, 0.06, 0.3));
  const person = easeOut(ramp(t, 0.28, 0.36));
  const eye = easeOut(ramp(t, 0.36, 0.42));
  const table = easeOut(ramp(t, 0.64, 0.72));
  const BX = 153;
  const BW = 94;
  const top = ru(7) - 220 * ext;
  const zones = [
    { from: 140, to: 207, c: TEAL, label: '140–200 cm: logo, sdělení', ink: '#1D7968', a: 0.44 },
    { from: 80, to: 140, c: ORANGE, label: '80–140 cm: text, QR kód', ink: ORANGE_INK, a: 0.52 },
    { from: 7, to: 80, c: SOFT, label: 'pod 80 cm: schová stůl', ink: SOFT, a: 0.6 },
  ];

  return (
    <svg ref={ref} viewBox="0 0 600 300" className="illu" aria-hidden="true">
      <g opacity={out}>
        <line x1={40} y1={RU_FLOOR} x2={560} y2={RU_FLOOR} stroke={INK} strokeOpacity={0.15} />

        {/* banner se vysouvá z kazety: obsah jede nahoru s horní hranou */}
        <clipPath id="ru-banner">
          <rect x={BX} y={top} width={BW} height={Math.max(0, ru(7) - top)} />
        </clipPath>
        <g clipPath="url(#ru-banner)">
          <g transform={`translate(0 ${top - ru(207)})`}>
            <rect x={BX} y={ru(207)} width={BW} height={220} fill="#fff" />
            <circle cx={BX + 72} cy={ru(186)} r={30} fill={ORANGE} />
            <rect x={BX + 12} y={ru(172)} width={50} height={7} rx={3.5} fill={INK} opacity={0.75} />
            <rect x={BX + 12} y={ru(162)} width={36} height={5} rx={2.5} fill={INK} opacity={0.4} />
            <path d={`M${BX} ${ru(60)} Q${BX + 40} ${ru(90)} ${BX + BW} ${ru(70)} V${ru(0)} H${BX} Z`} fill={TEAL} />
            <rect x={BX + 12} y={ru(118)} width={60} height={4} rx={2} fill={INK} opacity={0.3} />
            <rect x={BX + 12} y={ru(111)} width={48} height={4} rx={2} fill={INK} opacity={0.3} />
            <rect x={BX + 60} y={ru(104)} width={22} height={22} rx={2} fill={INK} opacity={0.7} />
          </g>
          {zones.map((z) => (
            <rect
              key={z.from}
              x={BX}
              y={ru(z.to)}
              width={BW}
              height={(z.to - z.from) * 1.1}
              fill={z.c}
              opacity={0.22 * easeOut(ramp(t, z.a, z.a + 0.06))}
            />
          ))}
        </g>
        <rect x={BX - 2} y={top - 3} width={BW + 4} height={4} rx={2} fill="#B9BCC6" opacity={cas} />
        {/* kazeta */}
        <rect x={BX - 6} y={ru(7)} width={BW + 12} height={RU_FLOOR - ru(7)} rx={3} fill="#C9CCD4" opacity={cas} />

        {/* člověk 175 cm */}
        <g opacity={person} fill={SOFT} fillOpacity={0.45} transform={`translate(0 ${(1 - person) * 8})`}>
          <circle cx={292} cy={ru(164)} r={11} />
          <rect x={276} y={ru(150)} width={32} height={60 * 1.1} rx={12} />
          <rect x={279} y={ru(95)} width={11} height={95 * 1.1} rx={5} />
          <rect x={294} y={ru(95)} width={11} height={95 * 1.1} rx={5} />
        </g>
        <text x={292} y={ru(180)} textAnchor="middle" fontSize={11} fontWeight={700} fill={SOFT} opacity={person}>
          175 cm
        </text>

        {/* výška očí */}
        <g opacity={eye}>
          <line x1={112} y1={ru(160)} x2={lerp(112, 316, eye)} y2={ru(160)} stroke={INK} strokeOpacity={0.5} strokeDasharray="3 4" />
          <text x={108} y={ru(160) + 4} textAnchor="end" fontSize={11} fontWeight={700} fill={INK}>
            oči 160 cm
          </text>
        </g>

        {/* stůl před roll-upem */}
        <g opacity={table} transform={`translate(0 ${(1 - table) * 10})`}>
          <rect x={118} y={ru(75)} width={150} height={8} rx={2} fill="#E7DCCD" />
          <rect x={124} y={ru(75) + 8} width={138} height={75 * 1.1 - 8} fill="#F4EDE3" stroke="#E7DCCD" />
        </g>

        {/* legenda zón */}
        {zones.map((z, i) => {
          const o = easeOut(ramp(t, z.a, z.a + 0.06));
          return (
            <g key={z.label} opacity={o} transform={`translate(${lerp(388, 380, o)} ${[92, 160, 228][i]})`}>
              <rect x={-16} y={-10} width={10} height={10} rx={2} fill={z.c} opacity={0.6} />
              <text fontSize={12} fontWeight={700} fill={z.ink}>
                {z.label}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* AI ve firmě – smyčka jako u vývojářů: zadání, kontext, návrh, kontrola */
/* ------------------------------------------------------------------ */
const VIOLET = '#9B5DE5';
const VIOLET_INK = '#6B2FB3';
const AG_Y = 120;
const AG_X = [80, 225, 370, 515];
const quad = (p: number, a: number[], c: number[], b: number[]) => [
  (1 - p) * (1 - p) * a[0] + 2 * (1 - p) * p * c[0] + p * p * b[0],
  (1 - p) * (1 - p) * a[1] + 2 * (1 - p) * p * c[1] + p * p * b[1],
];

export function AgentLoopAnim() {
  const [ref, t] = useLoop<SVGSVGElement>(12, 0.86);
  const out = 1 - ramp(t, 0.92, 0.98);
  const st = (a: number) => easeBack(ramp(t, a, a + 0.06));
  const labels = ['Zadání', 'Kontext', 'Návrh', 'Kontrola'];
  const appear = [0, 0.1, 0.24, 0.36];

  // cesta žetonu: 0→1→2→3, vrácení obloukem 3→2, znovu 2→3
  const seg = (a: number, b: number) => easeInOut(ramp(t, a, b));
  let tok: number[];
  if (t < 0.12) tok = [AG_X[0], AG_Y];
  else if (t < 0.24) tok = [lerp(AG_X[0], AG_X[1], seg(0.12, 0.2)), AG_Y];
  else if (t < 0.36) tok = [lerp(AG_X[1], AG_X[2], seg(0.24, 0.32)), AG_Y];
  else if (t < 0.5) tok = [lerp(AG_X[2], AG_X[3], seg(0.38, 0.46)), AG_Y];
  else if (t < 0.62) {
    const [x, y] = quad(seg(0.52, 0.6), [AG_X[3], AG_Y + 74], [442, 262], [AG_X[2], AG_Y + 74]);
    tok = [x, y - 40 + 40];
  } else tok = [lerp(AG_X[2], AG_X[3], seg(0.64, 0.72)), AG_Y];
  const onArc = t >= 0.5 && t < 0.62;

  const ctx = ['ceník', 'e-maily', 'postupy'];
  const draft = easeOut(ramp(t, 0.3, 0.38));
  const fixed = ramp(t, 0.6, 0.64);
  const no = easeBack(ramp(t, 0.46, 0.5)) * (1 - ramp(t, 0.52, 0.56));
  const yes = easeInOut(ramp(t, 0.73, 0.79));
  const done = easeOut(ramp(t, 0.78, 0.84));
  const back = easeInOut(ramp(t, 0.5, 0.56)) * (1 - ramp(t, 0.66, 0.72));

  return (
    <svg ref={ref} viewBox="0 0 600 300" className="illu" aria-hidden="true">
      <g opacity={out}>
        <text x={300} y={26} textAnchor="middle" fontSize={13} fontWeight={700} fill={VIOLET_INK} opacity={easeOut(ramp(t, 0.02, 0.08))}>
          AI dělá návrh, člověk rozhoduje
        </text>

        {/* spojnice */}
        {[0, 1, 2].map((i) => (
          <line
            key={i}
            x1={AG_X[i] + 48}
            y1={AG_Y}
            x2={AG_X[i + 1] - 48}
            y2={AG_Y}
            stroke={INK}
            strokeOpacity={0.25}
            strokeWidth={2}
            strokeDasharray="4 5"
            opacity={ramp(t, appear[i + 1], appear[i + 1] + 0.04)}
          />
        ))}

        {/* vrácení k opravě */}
        <path d={`M${AG_X[3]} ${AG_Y + 74} Q442 262 ${AG_X[2]} ${AG_Y + 74}`} fill="none" stroke={CORAL} strokeWidth={2} strokeDasharray="5 5" opacity={back} />
        <text x={442} y={252} textAnchor="middle" fontSize={13} fontWeight={700} fill="#B8313B" opacity={back}>
          vrátit k opravě
        </text>

        {/* stanice */}
        {labels.map((l, i) => (
          <g key={l} transform={`translate(${AG_X[i]} ${AG_Y}) scale(${st(appear[i])})`}>
            <rect x={-46} y={-30} width={92} height={60} rx={14} fill="#fff" stroke={INK} strokeWidth={1.6} />
            <text y={54} textAnchor="middle" fontSize={14} fontWeight={700} fill={INK}>
              {l}
            </text>
          </g>
        ))}

        {/* zadání: řádky úkolu */}
        <g opacity={st(0)}>
          <rect x={AG_X[0] - 32} y={AG_Y - 16} width={64} height={7} rx={3.5} fill={VIOLET} />
          <rect x={AG_X[0] - 32} y={AG_Y - 3} width={50} height={4} rx={2} fill={INK} opacity={0.3} />
          <rect x={AG_X[0] - 32} y={AG_Y + 6} width={58} height={4} rx={2} fill={INK} opacity={0.3} />
        </g>

        {/* kontext: podklady firmy */}
        {ctx.map((c, i) => {
          const k = easeBack(ramp(t, 0.16 + i * 0.03, 0.21 + i * 0.03));
          return (
            <g key={c} transform={`translate(${AG_X[1] + (i - 1) * 58} ${AG_Y - 62}) scale(${k})`}>
              <rect x={-27} y={-11} width={54} height={22} rx={6} fill={[ORANGE, TEAL, '#FFE66D'][i]} fillOpacity={0.6} stroke={INK} strokeWidth={1} />
              <text y={4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INK}>
                {c}
              </text>
            </g>
          );
        })}
        <g opacity={ramp(t, 0.2, 0.26)}>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={AG_X[1] - 30} y={AG_Y - 14 + i * 10} width={60 - i * 10} height={5} rx={2.5} fill={i === 0 ? VIOLET : INK} opacity={i === 0 ? 0.8 : 0.25} />
          ))}
        </g>

        {/* návrh: prostřední řádek je chybný, po opravě zezelená */}
        {[0.9, 0.7, 0.8].map((w, i) => (
          <rect
            key={i}
            x={AG_X[2] - 32}
            y={AG_Y - 14 + i * 11}
            width={64 * w * draft}
            height={5}
            rx={2.5}
            fill={i === 1 ? (fixed > 0.5 ? TEAL : CORAL) : INK}
            opacity={i === 1 ? 0.9 : 0.3}
          />
        ))}

        {/* kontrola: člověk */}
        <g transform={`translate(${AG_X[3]} ${AG_Y}) scale(${st(0.36)})`}>
          <circle cy={-6} r={9} fill={TEAL} stroke={INK} strokeWidth={1.4} />
          <path d="M-15 19 C-13 6 13 6 15 19" fill={TEAL} stroke={INK} strokeWidth={1.4} />
        </g>
        <g transform={`translate(${AG_X[3] + 40} ${AG_Y - 30}) scale(${no})`}>
          <circle r={12} fill="#fff" stroke="#B8313B" strokeWidth={2} />
          <path d="M-5 -5 L5 5 M5 -5 L-5 5" stroke="#B8313B" strokeWidth={2.4} strokeLinecap="round" />
        </g>
        <g transform={`translate(${AG_X[3] + 40} ${AG_Y - 30})`} opacity={yes > 0 ? 1 : 0}>
          <circle r={12} fill="#fff" stroke="#1D7968" strokeWidth={2} />
          <path
            d="M-5.5 0 L-1.5 4.5 L6 -5"
            fill="none"
            stroke="#1D7968"
            strokeWidth={2.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={20}
            strokeDashoffset={20 * (1 - yes)}
          />
        </g>
        <text x={AG_X[3]} y={AG_Y + 76} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1D7968" opacity={done}>
          schváleno
        </text>

        {/* žeton práce: nad stanicemi, při vracení po oblouku */}
        <circle
          cx={tok[0]}
          cy={onArc ? tok[1] : tok[1] - 44}
          r={7}
          fill={VIOLET}
          stroke={INK}
          strokeWidth={1.4}
          opacity={t > 0.04 && t < 0.76 ? 1 : 0}
        />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Vazby – řez hřbetem: V1 sešitá, V2 lepená, V4 šitá, V8 tuhé desky   */
/* ------------------------------------------------------------------ */
const INDIGO = '#6C7BD0';
const CORAL = '#FF6B73';
const BD_X = [75, 215, 355, 495];

function Fold({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  // přeložený arch v řezu: ⊂
  return <path d={`M${x + w} ${y - h} H${x + h} A${h} ${h} 0 0 0 ${x + h} ${y + h} H${x + w}`} fill="none" stroke={INK} strokeWidth={1.2} />;
}

export function BindingAnim() {
  const [ref, t] = useLoop<SVGSVGElement>(11, 0.86);
  const out = 1 - ramp(t, 0.92, 0.98);
  const k = (i: number, a = 0) => easeOut(ramp(t, 0.03 + i * 0.18 + a, 0.12 + i * 0.18 + a));
  const names = ['V1 sešitá', 'V2 lepená', 'V4 šitá nití', 'V8 tuhé desky'];
  const notes = ['spony v přehybu', 'lepidlo ve hřbetu', 'složky sešité nití', 'blok v deskách'];
  const Y = 140;

  return (
    <svg ref={ref} viewBox="0 0 600 300" className="illu" aria-hidden="true">
      <g opacity={out}>
        <text x={300} y={30} textAnchor="middle" fontSize={12} fontWeight={700} fill={SOFT} opacity={easeOut(ramp(t, 0.02, 0.08))}>
          řez hřbetem, pohled shora
        </text>

        {/* V1: archy vložené do sebe + spona */}
        <g opacity={k(0)} transform={`translate(${(1 - k(0)) * -20} 0)`}>
          {[0, 1, 2, 3, 4].map((j) => (
            <Fold key={j} x={BD_X[0] - 40 + j * 2} y={Y} w={80} h={30 - j * 5} />
          ))}
          <path d={`M${BD_X[0] + 42} ${Y - 33} H${BD_X[0] - 9} A33 33 0 0 0 ${BD_X[0] - 9} ${Y + 33} H${BD_X[0] + 42}`} fill="none" stroke={INDIGO} strokeWidth={3} />
          <rect x={BD_X[0] - 46} y={Y - 2} width={34} height={4} rx={2} fill="#8b8e99" opacity={k(0, 0.06)} />
        </g>

        {/* V2: volné listy, lepidlo, obálka */}
        <g opacity={k(1)}>
          {Array.from({ length: 11 }, (_, j) => (
            <line
              key={j}
              x1={BD_X[1] - 34 + (1 - k(1, 0.02 + j * 0.004)) * 30}
              y1={Y - 25 + j * 5}
              x2={BD_X[1] + 44}
              y2={Y - 25 + j * 5}
              stroke={INK}
              strokeWidth={1.2}
            />
          ))}
          <rect x={BD_X[1] - 40} y={Y - 28} width={6} height={56} rx={2} fill="#FFE66D" stroke={INK} strokeWidth={0.8} opacity={k(1, 0.05)} />
          <path d={`M${BD_X[1] + 46} ${Y - 31} H${BD_X[1] - 43} V${Y + 31} H${BD_X[1] + 46}`} fill="none" stroke={INDIGO} strokeWidth={3} opacity={k(1, 0.08)} />
        </g>

        {/* V4: složky sešité nití */}
        <g opacity={k(2)}>
          {[0, 1, 2].map((s) =>
            [0, 1, 2].map((j) => <Fold key={`${s}${j}`} x={BD_X[2] - 36 + j * 2} y={Y - 19 + s * 19} w={78} h={8 - j * 2.5} />),
          )}
          <path d={`M${BD_X[2] - 38} ${Y - 30} V${Y + 30}`} stroke={CORAL} strokeWidth={2} strokeDasharray="6 4" opacity={k(2, 0.05)} />
          <path d={`M${BD_X[2] + 44} ${Y - 31} H${BD_X[2] - 43} V${Y + 31} H${BD_X[2] + 44}`} fill="none" stroke={INDIGO} strokeWidth={3} opacity={k(2, 0.08)} />
        </g>

        {/* V8: blok v tuhých deskách */}
        <g opacity={k(3)}>
          {[0, 1, 2].map((s) =>
            [0, 1, 2].map((j) => <Fold key={`${s}${j}`} x={BD_X[3] - 30 + j * 2} y={Y - 19 + s * 19} w={72} h={8 - j * 2.5} />),
          )}
          <path d={`M${BD_X[3] - 32} ${Y - 30} V${Y + 30}`} stroke={CORAL} strokeWidth={2} strokeDasharray="6 4" opacity={k(3, 0.03)} />
          <rect x={BD_X[3] - 34} y={Y - 42 - (1 - k(3, 0.05)) * 18} width={86} height={9} rx={1.5} fill={INDIGO} stroke={INK} strokeWidth={1} />
          <rect x={BD_X[3] - 34} y={Y + 33 + (1 - k(3, 0.05)) * 18} width={86} height={9} rx={1.5} fill={INDIGO} stroke={INK} strokeWidth={1} />
          <path
            d={`M${BD_X[3] - 34} ${Y - 40} C${BD_X[3] - 64} ${Y - 36} ${BD_X[3] - 64} ${Y + 36} ${BD_X[3] - 34} ${Y + 40}`}
            fill="none"
            stroke={INDIGO}
            strokeWidth={4}
            opacity={k(3, 0.09)}
          />
        </g>

        {names.map((n, i) => (
          <g key={n} opacity={k(i, 0.04)}>
            <text x={BD_X[i]} y={232} textAnchor="middle" fontSize={15} fontWeight={800} fill={INK}>
              {n}
            </text>
            <text x={BD_X[i]} y={252} textAnchor="middle" fontSize={11.5} fill={SOFT}>
              {notes[i]}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Obrázky pro web – jeden originál, tři velikosti, každé zařízení svou */
/* ------------------------------------------------------------------ */
function Snap({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={3} fill="#CFEFF2" stroke={INK} strokeWidth={1.2} />
      <circle cx={x + w * 0.74} cy={y + h * 0.3} r={h * 0.12} fill="#FFE66D" />
      <path
        d={`M${x} ${y + h} L${x + w * 0.35} ${y + h * 0.42} L${x + w * 0.58} ${y + h * 0.75} L${x + w * 0.75} ${y + h * 0.55} L${x + w} ${y + h} Z`}
        fill={TEAL}
      />
    </g>
  );
}

export function SrcsetAnim() {
  const [ref, t] = useLoop<SVGSVGElement>(10, 0.8);
  const out = 1 - ramp(t, 0.92, 0.98);
  const orig = easeOut(ramp(t, 0, 0.08));
  const versions = [
    { w: 40, label: '640 px', kb: '≈ 25 kB', dev: 'mobil' },
    { w: 64, label: '1280 px', kb: '≈ 100 kB', dev: 'notebook' },
    { w: 88, label: '1920 px', kb: '≈ 220 kB', dev: 'velký monitor' },
  ];
  const vy = [62, 136, 216];

  return (
    <svg ref={ref} viewBox="0 0 600 300" className="illu" aria-hidden="true">
      <g opacity={out}>
        <g opacity={orig}>
          <Snap x={24} y={96} w={120} h={80} />
          <text x={84} y={198} textAnchor="middle" fontSize={13} fontWeight={800} fill={INK}>
            originál 6000 px
          </text>
          <text x={84} y={216} textAnchor="middle" fontSize={12} fill="#B8313B" fontWeight={700}>
            ≈ 10 MB
          </text>
        </g>

        {versions.map((v, i) => {
          const a = easeOut(ramp(t, 0.12 + i * 0.07, 0.22 + i * 0.07));
          const d = easeOut(ramp(t, 0.42 + i * 0.1, 0.5 + i * 0.1));
          const h = (v.w * 2) / 3;
          const x = 222;
          return (
            <g key={v.label}>
              <path
                d={`M150 136 C186 136 186 ${vy[i]} ${x - 8} ${vy[i]}`}
                fill="none"
                stroke={INK}
                strokeOpacity={0.25}
                strokeWidth={1.5}
                strokeDasharray="4 4"
                opacity={a}
              />
              <g opacity={a} transform={`translate(${(1 - a) * -30} 0)`}>
                <Snap x={x} y={vy[i] - h / 2} w={v.w} h={h} />
                <text x={x + v.w + 10} y={vy[i] - 2} fontSize={13} fontWeight={800} fill={INK}>
                  {v.label}
                </text>
                <text x={x + v.w + 10} y={vy[i] + 14} fontSize={11.5} fill={SOFT}>
                  WebP {v.kb}
                </text>
              </g>
              <line x1={384} y1={vy[i]} x2={lerp(384, 446, d)} y2={vy[i]} stroke={TEAL} strokeWidth={2.4} strokeLinecap="round" opacity={d} />
              <g opacity={d} transform={`translate(510 ${vy[i]})`}>
                {i === 0 && <rect x={-11} y={-20} width={22} height={40} rx={4} fill="#fff" stroke={INK} strokeWidth={1.6} />}
                {i === 1 && (
                  <g>
                    <rect x={-30} y={-20} width={60} height={36} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
                    <path d="M-38 19 H38" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
                  </g>
                )}
                {i === 2 && (
                  <g>
                    <rect x={-42} y={-28} width={84} height={50} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
                    <path d="M0 22 V30 M-14 31 H14" stroke={INK} strokeWidth={2} strokeLinecap="round" />
                  </g>
                )}
                <text x={i === 0 ? 20 : 0} y={i === 0 ? 4 : i === 2 ? 46 : 36} textAnchor={i === 0 ? 'start' : 'middle'} fontSize={11.5} fontWeight={700} fill={INK}>
                  {v.dev}
                </text>
              </g>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Prompty – krátké zadání dá obecný výsledek, doplněné zadání přesný  */
/* ------------------------------------------------------------------ */
const PROMPT_CHIPS = [
  { label: 'pro koho', c: '#FF6B73' },
  { label: 'cíl', c: '#F29E4C' },
  { label: 'fakta', c: '#FFE66D' },
  { label: 'tón', c: '#4ECDC4' },
  { label: 'délka', c: '#6C7BD0' },
];

export function PromptAnim() {
  const [ref, t] = useLoop<SVGSVGElement>(11, 0.82);
  const out = 1 - ramp(t, 0.92, 0.98);
  const first = easeOut(ramp(t, 0.02, 0.1));
  const blob = easeOut(ramp(t, 0.12, 0.22));
  const chipsIn = (i: number) => easeBack(ramp(t, 0.3 + i * 0.05, 0.36 + i * 0.05));
  const grown = easeInOut(ramp(t, 0.3, 0.58));
  const sharp = easeOut(ramp(t, 0.6, 0.72));
  const score = Math.round(lerp(2, 9, grown * 0.6 + sharp * 0.4));

  return (
    <svg ref={ref} viewBox="0 0 600 300" className="illu" aria-hidden="true">
      <g opacity={out}>
        {/* zadání */}
        <text x={40} y={40} fontSize={12} fontWeight={800} fill={SOFT} opacity={first}>
          ZADÁNÍ
        </text>
        <g opacity={first}>
          <rect x={40} y={52} width={240} height={lerp(48, 196, grown)} rx={14} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <rect x={58} y={70} width={150} height={7} rx={3.5} fill={VIOLET} />
          {PROMPT_CHIPS.map((c, i) => {
            const k = chipsIn(i);
            return (
              <g key={c.label} transform={`translate(${58} ${96 + i * 28})`} opacity={k}>
                <rect width={64} height={20} rx={10} fill={c.c} fillOpacity={0.55} stroke={INK} strokeWidth={1} transform={`scale(${k})`} />
                <text x={32 * k} y={14} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INK} opacity={k > 0.6 ? 1 : 0}>
                  {c.label}
                </text>
                <rect x={74} y={7} width={(100 - i * 12) * k} height={5} rx={2.5} fill={INK} opacity={0.25} />
              </g>
            );
          })}
        </g>

        {/* šipka */}
        <path d="M296 150 H330" stroke={INK} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="4 4" opacity={blob} />
        <path d="M326 144 L334 150 L326 156" fill="none" stroke={INK} strokeOpacity={0.5} strokeWidth={2} opacity={blob} />

        {/* výsledek */}
        <text x={346} y={40} fontSize={12} fontWeight={800} fill={SOFT} opacity={blob}>
          VÝSLEDEK
        </text>
        <g opacity={blob}>
          <rect x={346} y={52} width={214} height={196} rx={14} fill="#fff" stroke={INK} strokeWidth={1.6} />
          {Array.from({ length: 7 }, (_, i) => {
            const vague = 1 - sharp;
            const w = [0.92, 0.84, 0.95, 0.7, 0.88, 0.62, 0.8][i];
            return (
              <rect
                key={i}
                x={364}
                y={74 + i * 22}
                width={178 * w}
                height={i === 0 ? 8 : 6}
                rx={3}
                fill={i === 0 ? (sharp > 0.5 ? TEAL : INK) : i === 3 && sharp > 0.5 ? '#FFE66D' : INK}
                opacity={i === 0 ? 0.85 : lerp(0.12, 0.3, sharp) + 0.06 * vague}
              />
            );
          })}
        </g>

        {/* hodnocení */}
        <g opacity={blob} transform="translate(453 274)">
          <rect x={-107} y={-12} width={214} height={10} rx={5} fill="#eeeef3" />
          <rect x={-107} y={-12} width={214 * (score / 10)} height={10} rx={5} fill={score >= 7 ? TEAL : score >= 4 ? ORANGE : CORAL} />
          <text x={0} y={16} textAnchor="middle" fontSize={12} fontWeight={800} fill={INK}>
            {score >= 7 ? 'použitelný text' : score >= 4 ? 'ujde' : 'obecné řeči'}
          </text>
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Data do AI – co projde, co se upraví, co se zastaví                 */
/* ------------------------------------------------------------------ */
const DC_ITEMS = [
  { label: 'text webu', c: TEAL, fate: 'pass' },
  { label: 'ceník', c: TEAL, fate: 'pass' },
  { label: 'jméno zákazníka', c: ORANGE, fate: 'mask' },
  { label: 'heslo', c: CORAL, fate: 'stop' },
  { label: 'smlouva', c: ORANGE, fate: 'mask' },
];

export function DataFilterAnim() {
  const [ref, t] = useLoop<SVGSVGElement>(11, 0.84);
  const out = 1 - ramp(t, 0.92, 0.98);
  const gate = easeOut(ramp(t, 0, 0.06));
  const GX = 300;

  return (
    <svg ref={ref} viewBox="0 0 600 300" className="illu" aria-hidden="true">
      <g opacity={out}>
        {/* okno AI */}
        <g opacity={gate}>
          <rect x={430} y={56} width={140} height={188} rx={16} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <rect x={448} y={74} width={50} height={8} rx={4} fill={VIOLET} />
          <text x={500} y={272} textAnchor="middle" fontSize={13} fontWeight={800} fill={INK}>
            AI asistent
          </text>
        </g>
        {/* brána */}
        <g opacity={gate}>
          <rect x={GX - 6} y={40} width={12} height={220} rx={6} fill={VIOLET} opacity={0.25} />
          <rect x={GX - 2} y={40} width={4} height={220} rx={2} fill={VIOLET} />
          <text x={GX} y={30} textAnchor="middle" fontSize={12} fontWeight={800} fill={VIOLET_INK}>
            pravidla
          </text>
        </g>

        {DC_ITEMS.map((it, i) => {
          const a = 0.06 + i * 0.13;
          const go = easeInOut(ramp(t, a, a + 0.12));
          const after = easeInOut(ramp(t, a + 0.12, a + 0.2));
          const y = 70 + i * 36;
          const stop = it.fate === 'stop';
          const mask = it.fate === 'mask';
          const slot = DC_ITEMS.slice(0, i).filter((x) => x.fate !== 'stop').length;
          let x = lerp(30, GX - 110, go);
          let yy = y;
          let sc = 1;
          if (go >= 1) {
            if (stop) x = lerp(GX - 110, GX - 140, after);
            else {
              x = lerp(GX - 110, 444, after);
              yy = lerp(y, 96 + slot * 30, after);
              sc = lerp(1, 0.9, after);
            }
          }
          const appear = easeOut(ramp(t, a - 0.04, a));
          return (
            <g key={it.label} opacity={appear * (stop ? 1 - ramp(t, a + 0.24, a + 0.3) : 1)}>
              <g transform={`translate(${x} ${yy}) scale(${sc})`}>
                <rect width={104} height={24} rx={12} fill={it.c} fillOpacity={0.5} stroke={INK} strokeWidth={1} />
                <text x={52} y={16} textAnchor="middle" fontSize={11} fontWeight={700} fill={INK}>
                  {mask && after > 0.3 ? (it.label === 'smlouva' ? 'smlouva ███' : 'Zákazník A') : it.label}
                </text>
              </g>
              {stop && go >= 1 && (
                <g transform={`translate(${GX - 18} ${y + 12})`} opacity={1 - ramp(t, a + 0.24, a + 0.3)}>
                  <circle r={10} fill="#fff" stroke="#B8313B" strokeWidth={2} />
                  <path d="M-4 -4 L4 4 M4 -4 L-4 4" stroke="#B8313B" strokeWidth={2.2} strokeLinecap="round" />
                </g>
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
