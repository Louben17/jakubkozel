import Link from 'next/link';
import WebImageSize from '@/components/poradna/WebImageSize';
import { AnimFigure, SrcsetAnim } from '@/components/poradna/ArticleAnims';
import { Callout, Photo } from './parts';

const ROWS = [
  { where: 'Fotka přes celou šířku stránky', css: '1440–1920 px', file: '1920–2560 px', kb: 'do 350 kB' },
  { where: 'Obrázek v textu článku', css: '700–800 px', file: '1400–1600 px', kb: 'do 150 kB' },
  { where: 'Karta nebo fotka ve mřížce', css: '300–400 px', file: '600–800 px', kb: 'do 80 kB' },
  { where: 'Malý náhled, avatar', css: '100–200 px', file: '200–400 px', kb: 'do 30 kB' },
  { where: 'Logo v hlavičce', css: '120–200 px', file: 'SVG', kb: 'do 10 kB' },
  { where: 'Náhled pro sdílení (og:image)', css: '–', file: '1200 × 630 px', kb: 'do 300 kB' },
];

const FORMATS = [
  { f: 'WebP', use: 'Fotky i grafika, výchozí volba', note: 'Asi o třetinu menší než JPEG, umí průhlednost.' },
  { f: 'AVIF', use: 'Fotky, kde záleží na každém kB', note: 'Ještě menší než WebP, pomalejší export.' },
  { f: 'JPEG', use: 'Fotky, když jiný formát nejde', note: 'Funguje všude, ale je největší.' },
  { f: 'PNG', use: 'Snímky obrazovky, grafika s průhledností', note: 'Na fotky nevhodný, soubory jsou obří.' },
  { f: 'SVG', use: 'Loga, ikony, jednoduché ilustrace', note: 'Vektor, ostrý v jakékoli velikosti.' },
];

export default function VelikostObrazkuProWeb() {
  return (
    <>
      <ul className="toc" aria-label="Obsah článku">
        <li>
          <a href="#rozmery">Rozměry</a>
        </li>
        <li>
          <a href="#retina">Proč dvojnásobek</a>
        </li>
        <li>
          <a href="#kalkulacka">Kalkulačka</a>
        </li>
        <li>
          <a href="#formaty">Formáty</a>
        </li>
        <li>
          <a href="#zmensit">Jak obrázek zmenšit</a>
        </li>
        <li>
          <a href="#mobil">Mobil a monitor</a>
        </li>
      </ul>

      <p>
        Obrázek na web má mít <strong>dvojnásobek šířky, kterou zabírá na stránce</strong>. Fotka přes celou šířku tedy
        1920 až 2560 px, obrázek v textu článku kolem 1600 px a náhled ve mřížce 600 až 800 px. Fotka z foťáku nebo
        mobilu má 4000 až 6000 px a několik megabajtů. Když ji nahrajete na web bez úprav, stránka se na mobilu načítá
        několik sekund a Google ji v hodnocení rychlosti srazí.
      </p>

      <AnimFigure caption="Z jednoho originálu se připraví několik velikostí. Prohlížeč si sám stáhne tu, která stačí jeho displeji.">
        <SrcsetAnim />
      </AnimFigure>

      <h2 id="rozmery">Jaký rozměr obrázku pro web</h2>
      <div className="table-wrap">
        <table className="fmt-table">
          <caption>Doporučené rozměry obrázků na webu</caption>
          <thead>
            <tr>
              <th scope="col">Kde na stránce</th>
              <th scope="col">Šířka na stránce</th>
              <th scope="col">Rozměr souboru</th>
              <th scope="col">Velikost</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.where}>
                <th scope="row">{r.where}</th>
                <td>{r.css}</td>
                <td>{r.file}</td>
                <td>{r.kb}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Šířku, kterou obrázek na stránce zabírá, zjistíte v prohlížeči: klikněte na obrázek pravým tlačítkem, zvolte
        „Prozkoumat“ a najeďte myší na element. Prohlížeč ukáže rozměr v pixelech. Šablony WordPressu a dalších systémů
        ho uvádějí i v dokumentaci.
      </p>

      <h2 id="retina">Proč dvojnásobek: displeje s vysokou hustotou</h2>
      <p>
        Pixel na stránce není pixel displeje. Mobily, tablety a většina notebooků mají na jeden pixel stránky dva nebo
        tři pixely displeje. Obrázek 800 px široký zobrazený na 800 px je na takovém displeji rozmazaný, protože ho
        prohlížeč musí zvětšit. Soubor dvojnásobné šířky vypadá ostře.
      </p>
      <p>
        Trojnásobek už nemá smysl. Rozdíl mezi dvoj- a trojnásobkem na fotce okem nepoznáte, soubor ale naroste víc
        než dvakrát. Šířku nad 2560 px nepotřebuje ani fotka přes celou šířku velkého monitoru.
      </p>

      <h2 id="kalkulacka">Kalkulačka velikosti obrázku pro web</h2>
      <p>
        Vyberte, kde obrázek bude, nebo zadejte jeho šířku na stránce. Kalkulačka spočítá rozměr souboru a odhadne,
        kolik bude mít kB v různých formátech.
      </p>
      <WebImageSize />

      <h2 id="formaty">Jaký formát obrázku na web</h2>
      <div className="table-wrap">
        <table className="fmt-table">
          <caption>Formáty obrázků pro web</caption>
          <thead>
            <tr>
              <th scope="col">Formát</th>
              <th scope="col">Na co</th>
              <th scope="col">Poznámka</th>
            </tr>
          </thead>
          <tbody>
            {FORMATS.map((r) => (
              <tr key={r.f}>
                <th scope="row">{r.f}</th>
                <td>{r.use}</td>
                <td>{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        WebP i AVIF zobrazí všechny současné prohlížeče. Pokud váš redakční systém AVIF neumí, použijte WebP, rozdíl
        není velký. Logo do JPEG nikdy neukládejte: kolem písmen vzniknou šmouhy a nejde mít průhledné pozadí. Které
        soubory s logem na co patří, popisuje článek <Link href="/poradna/formaty-loga">Formáty loga</Link>.
      </p>
      <Photo
        src="/poradna/velikost-obrazku-pro-web-2.webp"
        alt="Monitor s otevřeným dialogem exportu fotky z grafického programu, náhled krajiny s horami a jezerem a posuvníky kvality"
        caption="Při exportu nastavte rozměr a kvalitu. Kvalita 75 až 80 vypadá na obrazovce skoro stejně jako 100, soubor ale má zhruba třetinu."
      />

      <h2 id="zmensit">Jak obrázek pro web zmenšit</h2>
      <ul>
        <li>
          Zmenšete rozměr na dvojnásobek šířky na stránce. Tím se soubor zmenší nejvíc, často na desetinu.
        </li>
        <li>
          Nastavte kvalitu 75 až 80. Nad 85 roste soubor rychle, ale okem rozdíl nevidíte. U WebP a AVIF stačí i 60 až
          70.
        </li>
        <li>
          Odstraňte metadata: údaje o fotoaparátu, GPS polohu a náhledy. Mají desítky kB a u fotek z mobilu prozradí, kde
          byly pořízené.
        </li>
        <li>
          Bez instalace to zvládne nástroj Squoosh v prohlížeči. Ve Photoshopu, Affinity nebo Lightroomu použijte export
          pro web s nastavením rozměru a kvality.
        </li>
      </ul>
      <p>
        DPI u obrázků pro web neřešte. Prohlížeč počítá jen pixely a údaj 72 nebo 300 DPI v souboru nic nezmění. Proč
        tomu tak je, vysvětluje článek <Link href="/poradna/prevod-px-na-mm">Převod pixelů na milimetry</Link>.
      </p>

      <h2 id="mobil">Různé velikosti pro mobil a monitor</h2>
      <p>
        Mobil nemusí stahovat obrázek určený pro velký monitor. Web může nabídnout několik velikostí stejné fotky
        (atribut <code>srcset</code>) a prohlížeč si vybere nejmenší, která jeho displeji stačí. WordPress tyhle
        velikosti vytváří sám při nahrání. Moderní frameworky jako Next.js je generují automaticky, tenhle web
        například.
      </p>
      <ul>
        <li>
          Každý obrázek má mít uvedenou šířku a výšku. Prohlížeč pak pro něj předem vyhradí místo a text při načítání
          neposkakuje.
        </li>
        <li>
          Obrázky níž na stránce se mají načítat, až když k nim čtenář doroluje (<code>loading=&quot;lazy&quot;</code>).
          Hlavní fotku nahoře naopak načtěte hned, Google podle ní měří, jak rychle se stránka zobrazí.
        </li>
        <li>
          Pojmenujte soubor česky a bez diakritiky (<em>svatebni-oznameni-zlata.webp</em>, ne <em>IMG_4821.jpg</em>) a
          vyplňte alternativní text. Pomůže to čtečkám pro nevidomé i vyhledávání obrázků.
        </li>
      </ul>
      <Photo
        src="/poradna/velikost-obrazku-pro-web-3.webp"
        alt="Fotoaparát, tablet s mřížkou náhledů fotek a vytištěný arch náhledů na dřevěném stole vedle tyrkysového hrnku"
        caption="Z jedné fotky vznikne několik velikostí: velká pro monitor, menší pro mobil, náhled do mřížky."
      />
      <Callout title="Než obrázky nahrajete na web">
        <ul>
          <li>Má každý obrázek nejvýš dvojnásobek své šířky na stránce?</li>
          <li>Je ve WebP nebo AVIF a hlavní fotka má do 350 kB?</li>
          <li>Jsou loga a ikony v SVG?</li>
          <li>Má soubor srozumitelný název a obrázek vyplněný alternativní text?</li>
        </ul>
      </Callout>
      <p>
        Další věci, které rozhodují o tom, jestli web funguje, shrnuje článek{' '}
        <Link href="/poradna/web-pro-zivnostnika">Web pro živnostníka</Link>.
      </p>
    </>
  );
}
