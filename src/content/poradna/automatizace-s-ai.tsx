import Link from 'next/link';
import AutomationCalc from '@/components/poradna/AutomationCalc';
import { AnimFigure, AutomationFlowAnim } from '@/components/poradna/ArticleAnims';
import { Callout, Photo } from './parts';

const FIT = [
  ['Přepis objednávek a faktur z PDF do systému', 'Ano, s kontrolou', 'Dělá se často a údaje jsou pořád stejné. Sporné doklady schválí člověk.'],
  ['Třídění příchozích e-mailů a poptávek', 'Ano', 'Chyba je levná: špatně zařazený e-mail někdo přehodí.'],
  ['Popisky produktů z tabulky parametrů', 'Ano, s kontrolou', 'AI píše rychle, ale parametry a tvrzení musí sedět.'],
  ['Týdenní report z tabulek', 'Ano', 'Stejná data, stejná podoba, každý týden.'],
  ['Odpovědi zákazníkům na běžné dotazy', 'Návrh ano, odeslání po kontrole', 'Hlídat je potřeba tón a sliby, které AI v odpovědi dá.'],
  ['Schvalování plateb, reklamace nad limit', 'Ne', 'Chyba je drahá a odpovědnost nese člověk.'],
  ['Jednorázové projekty', 'Ne', 'Sestavení by zabralo víc času, než kolik ušetří.'],
];

const TOOLS = [
  ['Power Automate', 'Firmy v Microsoft 365', 'Propojí Outlook, SharePoint, Excel a Teams. Základní verze je součástí řady tarifů Microsoft 365.'],
  ['Make', 'Malé firmy bez programátora', 'Scénáře se skládají z bloků na ploše, napojení na stovky služeb. Platí se podle objemu.'],
  ['Zapier', 'Jednoduché toky mezi aplikacemi', 'Nejvíc hotových napojení, rychlé nastavení. Při velkém objemu vychází dráž.'],
  ['n8n', 'Firmy, které chtějí data u sebe', 'Dá se provozovat na vlastním serveru. Potřebuje někoho, kdo se o server postará.'],
  ['Vlastní skript přes API', 'Velké objemy, speciální systémy', 'Nejlevnější provoz a nejvíc volnosti, ale potřebuje programátora a údržbu.'],
];

export default function AutomatizaceSAi() {
  return (
    <>
      <ul className="toc" aria-label="Obsah článku">
        <li>
          <a href="#urovne">Tři úrovně</a>
        </li>
        <li>
          <a href="#co-se-hodi">Co se hodí</a>
        </li>
        <li>
          <a href="#kalkulacka">Vyplatí se to?</a>
        </li>
        <li>
          <a href="#nastroje">Nástroje</a>
        </li>
        <li>
          <a href="#kontrola">Člověk ve smyčce</a>
        </li>
        <li>
          <a href="#pilot">Pilot</a>
        </li>
        <li>
          <a href="#chyby">Chyby</a>
        </li>
      </ul>

      <p>
        Většina firem s AI skončí u chatu. Někdo zkopíruje text do ChatGPT, odpověď zkopíruje zpátky a ušetří pár minut.
        U práce, která se opakuje stokrát měsíčně, je to málo. Když účetní přepisuje 400 objednávek měsíčně a každá jí
        zabere čtyři minuty, je to přes 26 hodin kopírování. Automatizace dělá totéž bez kopírování: e-mail s PDF přijde,
        AI z něj vytáhne údaje, zapíše je do tabulky a člověk schvaluje jen případy, kde si AI není jistá.
      </p>

      <AnimFigure caption="Doklady, u kterých si je AI jistá, jdou rovnou do tabulky. Nejistý případ nejdřív schválí člověk.">
        <AutomationFlowAnim />
      </AnimFigure>

      <h2 id="urovne">Chat, asistent, automatizace: tři úrovně</h2>
      <ol>
        <li>
          Chat. Člověk vloží text, AI odpoví, člověk výsledek použije. Nic se nenastavuje a úspora závisí na tom, jak
          dobře kdo píše zadání.
        </li>
        <li>
          Asistent se šablonou. Uložené zadání, vzory a podklady, třeba Projekt v ChatGPT nebo Claude. Člověk pořád
          kopíruje, ale nemusí pokaždé vysvětlovat, co chce.
        </li>
        <li>
          Automatizace. Úloha se spustí sama, když přijde e-mail, soubor nebo nový řádek v tabulce. AI je jeden krok
          v toku, výsledek se zapíše tam, kam patří, a člověk zasáhne jen u výjimek.
        </li>
      </ol>
      <p>
        Na třetí úroveň se vyplatí jít u úloh, které se dějí denně a pořád stejně. Na ostatní obvykle stačí dobrá
        šablona, jak popisuje článek <Link href="/poradna/jak-psat-prompty">Jak psát prompty</Link>.
      </p>

      <h2 id="co-se-hodi">Které procesy se vyplatí automatizovat</h2>
      <p>
        Rozhodují čtyři věci: jak často se úloha dělá, jestli vstup přichází pokaždé ve stejné podobě, jestli se
        rozhoduje podle pravidel a kolik stojí chyba.
      </p>
      <div className="table-wrap">
        <table className="fmt-table">
          <caption>Běžné firemní procesy a jejich vhodnost pro automatizaci s AI</caption>
          <thead>
            <tr>
              <th scope="col">Proces</th>
              <th scope="col">Hodí se?</th>
              <th scope="col">Proč</th>
            </tr>
          </thead>
          <tbody>
            {FIT.map(([p, f, w]) => (
              <tr key={p}>
                <th scope="row">{p}</th>
                <td>{f}</td>
                <td>{w}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Photo
        src="/poradna/automatizace-s-ai-2.webp"
        alt="Vysoký stoh papírových objednávek vedle notebooku s úhlednou tabulkou, ruka s propiskou kontroluje jeden list"
        caption="Stoh objednávek, které někdo ručně přepisuje, je typický kandidát na automatizaci."
      />

      <h2 id="kalkulacka">Vyplatí se to? Spočítejte si to</h2>
      <p>
        Nahoře popište úlohu, dole doplňte čísla. Kalkulačka ukáže, jaký typ automatizace se hodí a za jak dlouho se
        vrátí čas strávený sestavením.
      </p>
      <AutomationCalc />
      <p>
        Nejčastější chyba v odhadu je podcenit kontrolu. Když automatizace zvládne 90 dokladů ze sta, zbylých deset
        musí někdo opravit ručně a jeho čas patří do výpočtu. I tak to obvykle vychází, jen ne tak růžově jako
        v prezentacích prodejců.
      </p>

      <h2 id="nastroje">Čím automatizovat</h2>
      <p>
        Všechny nástroje v tabulce umí do toku vložit krok s AI, tedy poslat text nebo dokument do modelu od OpenAI,
        Anthropicu nebo Googlu a výsledek zpracovat dál. Liší se tím, kde běží a kolik technických znalostí potřebují.
      </p>
      <div className="table-wrap">
        <table className="fmt-table">
          <caption>Nástroje pro automatizaci s AI</caption>
          <thead>
            <tr>
              <th scope="col">Nástroj</th>
              <th scope="col">Pro koho</th>
              <th scope="col">Poznámka</th>
            </tr>
          </thead>
          <tbody>
            {TOOLS.map(([n, w, d]) => (
              <tr key={n}>
                <th scope="row">{n}</th>
                <td>{w}</td>
                <td>{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Nejlepší nástroj je obvykle ten, který navazuje na systémy, co už máte. Firma, která žije v Outlooku a Excelu,
        začne s Power Automate. E-shop s napojením na účetnictví a sklad spíš sáhne po Make nebo n8n.
      </p>

      <h2 id="kontrola">Člověk ve smyčce: kde má automatizace zastavit</h2>
      <p>
        AI dělá jiné chyby než člověk. Občas s jistotou přečte špatně číslo nebo si doplní údaj, který v dokladu
        chybí. Proto se do toku stavějí pojistky:
      </p>
      <ul>
        <li>AI kromě údajů vrátí i to, co nenašla. Doklad s chybějícím údajem jde k člověku.</li>
        <li>
          Pravidla kontrolují výsledek: součet položek se rovná celku, IČO je v číselníku, datum není v budoucnosti.
        </li>
        <li>Odeslání ven, platba nebo změna v účetnictví čeká na schválení jedním kliknutím.</li>
        <li>Namátkově se kontroluje třeba každý desátý případ, i když prošel.</li>
        <li>Každý krok se zapisuje, takže jde dohledat, kde se chyba stala.</li>
      </ul>
      <Photo
        src="/poradna/automatizace-s-ai-3.webp"
        alt="Žena u notebooku schvaluje položku na obrazovce se zeleným a korálovým tlačítkem, v pozadí pracuje kolega"
        caption="Schválit připravený záznam trvá pár vteřin. Přepsat ho ručně trvá minuty."
      />

      <h2 id="pilot">Pilot za čtyři týdny</h2>
      <ol>
        <li>
          První týden: vyberte jednu úlohu, změřte, kolikrát se dělá a jak dlouho trvá, a posbírejte 20 až 50 skutečných
          příkladů včetně těch ošklivých.
        </li>
        <li>Druhý týden: sestavte tok s kontrolou člověkem a vyzkoušejte ho na posbíraných příkladech.</li>
        <li>
          Třetí a čtvrtý týden: tok běží naostro, ale člověk ještě kontroluje všechno. Zapisujete čas a chyby.
        </li>
        <li>Na konci porovnáte čísla s prvním týdnem a rozhodnete, jestli kontrolu omezit, nebo úlohu vrátit lidem.</li>
      </ol>

      <h2 id="chyby">Nejčastější chyby při automatizaci</h2>
      <ul>
        <li>
          Automatizovat nepořádek. Když každý dělá úlohu jinak, automatizace zrychlí chaos. Nejdřív sjednoťte postup.
        </li>
        <li>Nic neměřit. Bez výchozího čísla nevíte, jestli tok šetří, nebo jen přesouvá práci jinam.</li>
        <li>
          Žádný vlastník. Dodavatel změní vzhled faktury a tok přestane fungovat. Někdo musí vědět, že má opravit.
        </li>
        <li>
          Klíče na soukromém účtu. Napojení na AI patří na firemní účet s limitem útraty, ne na kartu zaměstnance, který
          jednou odejde. Víc o rizicích v článku <Link href="/poradna/bezpecnost-ai-ve-firme">Bezpečnost AI ve firmě</Link>.
        </li>
        <li>Plná automatizace hned první den. Začněte s kontrolou všeho a povolujte ji postupně podle čísel.</li>
      </ul>
      <p>
        Jaká data do automatizace s AI posílat a jak nastavit účty, popisuje článek{' '}
        <Link href="/poradna/co-nevkladat-do-ai">Co do ChatGPT nikdy nevkládat</Link>. Kde ve firmě hledat úlohy, které
        stojí za to, rozebírá článek <Link href="/poradna/ai-ve-firme">AI ve firmě</Link>.
      </p>
      <Callout title="Automatizace na míru">
        <p>
          Pomůžu vybrat úlohu, změřit ji, postavit pilot v nástrojích, které už máte, a zaučit lidi. Víc na stránce{' '}
          <Link href="/ai-pro-firmy">AI pro firmy</Link>.
        </p>
      </Callout>
    </>
  );
}
