import Link from 'next/link';
import SpineCalc from '@/components/poradna/SpineCalc';
import { AnimFigure, BindingAnim } from '@/components/poradna/ArticleAnims';
import { Callout, Photo } from './parts';

const BINDINGS = [
  { id: 'V1', name: 'Sešitá', how: 'archy vložené do sebe, spony v přehybu', use: 'brožury, programy, časopisy, menu', pages: 'násobek 4, zhruba do 64' },
  { id: 'V2', name: 'Lepená', how: 'listy slepené ve hřbetu, měkká obálka', use: 'katalogy, výroční zprávy, paperbacky', pages: 'od zhruba 40' },
  { id: 'V4', name: 'Šitá nití', how: 'složky sešité nití, měkká obálka', use: 'knihy a katalogy, které se hodně listují', pages: 'po složkách, ideálně 16 stran' },
  { id: 'V7', name: 'Poloplátěná', how: 'tuhé desky, hřbet z plátna, zbytek papír', use: 'kroniky, pamětní knihy', pages: 'od zhruba 48' },
  { id: 'V8', name: 'Tuhé desky', how: 'desky potažené jedním materiálem', use: 'knihy, fotoknihy, reprezentativní katalogy', pages: 'od zhruba 48' },
];

export default function VazbaBrozury() {
  return (
    <>
      <ul className="toc" aria-label="Obsah článku">
        <li>
          <a href="#prehled">Přehled vazeb</a>
        </li>
        <li>
          <a href="#v1">V1 sešitá</a>
        </li>
        <li>
          <a href="#v2">V2 lepená</a>
        </li>
        <li>
          <a href="#sita">Šité a tuhé vazby</a>
        </li>
        <li>
          <a href="#hrbet">Šířka hřbetu</a>
        </li>
        <li>
          <a href="#data">Tisková data</a>
        </li>
      </ul>

      <p>
        Brožuru do zhruba 64 stran vám tiskárna nejčastěji <strong>sešije sponkami (V1)</strong>. Silnější katalog nebo
        výroční zpráva se <strong>lepí do obálky (V2)</strong> a dostane rovný hřbet. Kniha, která se bude hodně
        listovat, se šije nití, s měkkou obálkou (V4), nebo v tuhých deskách (V7, V8). Označení V1 až V8 používají české
        tiskárny a knihárny, takže v poptávce stačí napsat třeba „A4, 48 stran, V1“.
      </p>

      <AnimFigure caption="Řez hřbetem: u sešité vazby jsou archy vložené do sebe, u lepené slepené volné listy, u šité složky spojené nití.">
        <BindingAnim />
      </AnimFigure>

      <h2 id="prehled">Druhy vazeb V1 až V8</h2>
      <div className="table-wrap">
        <table className="fmt-table">
          <caption>Nejčastější vazby tiskovin</caption>
          <thead>
            <tr>
              <th scope="col">Vazba</th>
              <th scope="col">Jak se dělá</th>
              <th scope="col">Na co se hodí</th>
              <th scope="col">Počet stran</th>
            </tr>
          </thead>
          <tbody>
            {BINDINGS.map((b) => (
              <tr key={b.id}>
                <th scope="row">
                  {b.id}
                  <small>{b.name}</small>
                </th>
                <td>{b.how}</td>
                <td>{b.use}</td>
                <td>{b.pages}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Hranice počtu stran jsou orientační a záleží na papíru. Tenký ofset se sešije i v osmdesáti stranách, silná
        křída sotva ve čtyřiceti. Mimo tohle značení stojí kroužková vazba (spirála, drátěná Wire-O). Hodí se na kalendáře a pracovní sešity,
        které musí ležet naplocho.
      </p>

      <h2 id="v1">Sešitá vazba V1</h2>
      <p>
        Archy se přeloží, vloží do sebe a v přehybu se sešijí dvěma kovovými sponkami. Je to nejlevnější a nejrychlejší
        vazba. Brožura se dobře otevírá a obrázek přes dvoustranu ve středu brožury navazuje bez přerušení.
      </p>
      <ul>
        <li>
          Počet stran musí být <strong>násobek čtyř</strong>, včetně obálky. Brožura může mít 12 nebo 16 stran, ale ne
          14. Když vám dvě strany chybí, přidejte obsah, nebo prázdnou stranu na poznámky.
        </li>
        <li>
          U silnějších brožur vnitřní listy vylézají ven. Po oříznutí jsou pak užší a text blízko vnějšího okraje se může
          dostat pod nůž. Tiskárna to vyrovnává posunem stran. Vy nechte u vnějšího okraje aspoň 5 mm volného místa.
        </li>
        <li>
          Obálka může být ze stejného papíru jako vnitřek (tzv. samoobálka), nebo silnější, obvykle 200 až 300 g.
        </li>
      </ul>
      <Photo
        src="/poradna/vazba-brozury-2.webp"
        alt="Detail rozevřené sešité brožury: v přehybu prostřední dvoustrany jsou vidět dvě kovové spony"
        caption="Uprostřed sešité brožury jsou vidět spony. Obrázek přes tuto dvoustranu navazuje bez přerušení."
      />

      <h2 id="v2">Lepená vazba V2</h2>
      <p>
        Listy se ve hřbetu zfrézují a slepí, blok se vlepí do obálky a ze tří stran ořízne. Výsledek má rovný hřbet, na
        který jde napsat název. Text na hřbet se vejde zhruba od 5 mm šířky. Lepená vazba se používá na katalogy,
        výroční zprávy a paperbacky.
      </p>
      <p>
        Lepená brožura se neotevře úplně naplocho. Část strany u hřbetu zmizí v lepidle a v ohybu, proto potřebuje
        vnitřní okraj aspoň 15 mm. Obrázek přes dvoustranu v lepené vazbě vždycky trochu ztratí uprostřed. Tváře
        a text do středu dvoustrany nedávejte.
      </p>
      <Callout title="PUR, nebo klasické lepidlo?">
        <p>
          Klasické tavné lepidlo je levnější, ale v mrazu křehne, v horku měkne a listy z bloku vypadávají, hlavně
          u křídového papíru. PUR lepidlo je pevnější a pružnější a kniha se s ním lépe otevírá. Na katalog, který se
          bude hodně listovat, se vyplatí.
        </p>
      </Callout>

      <h2 id="sita">Šitá vazba V4 a tuhé desky V7, V8</h2>
      <p>
        U šité vazby se vnitřek skládá ze složek, obvykle po 16 stranách. Každá složka se sešije nití a složky se spojí
        dohromady. Vazba V4 má měkkou obálku, V7 a V8 tuhé desky. Šitý blok vydrží nejvíc, listy nevypadávají a kniha
        zůstane otevřená sama.
      </p>
      <p>
        Desky knihy přesahují blok o 2 až 3 mm na každé straně a mají vlastní hřbet. Kniha v deskách se proto připravuje
        jinak než brožura: obálka je potah, který se přehne přes lepenku, a potřebuje přesah 15 až 20 mm kolem dokola.
        Šablonu potahu vám připraví knihárna podle skutečné tloušťky bloku. Bez ní data nezačínejte.
      </p>
      <Photo
        src="/poradna/vazba-brozury-3.webp"
        alt="Knihařka měří posuvným měřítkem tloušťku stohu složek, vedle leží hotová kniha v tuhých deskách s indigovým a korálovým potahem"
        caption="Přesnou tloušťku bloku změří knihárna na vzorku papíru. Podle ní připraví šablonu obálky nebo potahu."
      />

      <h2 id="hrbet">Jak spočítat šířku hřbetu</h2>
      <p>
        Šířka hřbetu je tloušťka bloku plus obálka. Tloušťka bloku je počet listů krát tloušťka jednoho listu. Jeden
        list má dvě strany, takže 96 stran je 48 listů. Tloušťku listu spočítáte z gramáže a objemu papíru:
      </p>
      <p className="formula">tloušťka listu (mm) = gramáž × objem / 1000</p>
      <p>
        Objem udává, jak je papír nadýchaný. Lesklá křída má asi 0,85, matná 1,0, ofset 1,25 a objemové knižní papíry
        1,6 až 2. Stejná gramáž tak může dát hřbet o polovinu širší. Proto si objem vždycky ověřte u tiskárny nebo
        v technickém listu papíru.
      </p>
      <SpineCalc />
      <p>
        Jak gramáž ovlivní tuhost a vzhled tiskoviny, popisuje článek{' '}
        <Link href="/poradna/gramaz-papiru">Gramáž papíru</Link>.
      </p>

      <h2 id="data">Na co myslet v tiskových datech</h2>
      <ul>
        <li>
          Vnitřek posílejte jako jednotlivé strany v pořadí od 1 do konce, ne jako dvoustrany nebo vyřazené archy.
          Vyřazení na arch si udělá tiskárna.
        </li>
        <li>
          Obálku lepené a šité brožury posílejte jako jeden rozložený soubor: zadní strana, hřbet, přední strana. Šířka
          hřbetu musí přesně odpovídat počtu stran a papíru, proto ji doplňte až nakonec.
        </li>
        <li>
          Všechny strany i obálka potřebují spadávku, obvykle 3 mm. Co to je, vysvětluje článek{' '}
          <Link href="/poradna/spadavka">Spadávka</Link>.
        </li>
        <li>
          Text na hřbetu se píše odspodu nahoru, nebo shora dolů. V Česku se používají obě varianty. Shora dolů je
          běžnější u nových knih a jde přečíst, když kniha leží na stole přední stranou nahoru.
        </li>
      </ul>
      <p>
        Kompletní kontrolu před odesláním najdete v článku{' '}
        <Link href="/poradna/tiskova-data">Jak připravit tisková data</Link>.
      </p>
    </>
  );
}
