import Link from 'next/link';
import AiSavings from '@/components/poradna/AiSavings';
import { AgentLoopAnim, AnimFigure } from '@/components/poradna/ArticleAnims';
import { Callout, Photo } from './parts';

// Modelové příklady (rozpětí z běžné praxe malé firmy), ne měření u konkrétního klienta
const EXAMPLES = [
  {
    task: 'Objednávky a faktury z PDF do systému',
    before: '5–8 min na doklad',
    after: '1–2 min',
    human: 'Projde tabulku, kterou AI vytáhla, a opraví sporné řádky.',
  },
  {
    task: 'Popisky produktů do e-shopu',
    before: '20–30 min na produkt',
    after: '5–8 min',
    human: 'Doplní, co se z parametrů vyčíst nedá, a pohlídá fakta.',
  },
  {
    task: 'Cenová nabídka z poptávky a ceníku',
    before: '30–60 min',
    after: '10–20 min',
    human: 'Zkontroluje ceny, slevy a termíny, pak nabídku podepíše.',
  },
  {
    task: 'Pravidelný report z několika tabulek',
    before: '1–2 h týdně',
    after: '20–30 min',
    human: 'Přečte souhrn a dopíše, co z čísel plyne.',
  },
  {
    task: 'Dohledání ve smlouvách a směrnicích',
    before: '10–15 min na dotaz',
    after: '2–3 min',
    human: 'Otevře odkázaný odstavec a ověří, že tam opravdu je.',
  },
];

const TOOLS = [
  { name: 'Microsoft 365 Copilot', when: 'Firma pracuje ve Wordu, Excelu, Outlooku a Teams.', note: 'Vidí do dokumentů a pošty, ke kterým má uživatel přístup.' },
  { name: 'Gemini', when: 'Firma používá Google Workspace (Gmail, Dokumenty, Disk).', note: 'Součástí firemních tarifů Workspace.' },
  { name: 'ChatGPT', when: 'Univerzální asistent na texty, tabulky, obrázky a analýzy.', note: 'Vlastní asistenti pro opakované úlohy, napojení na další aplikace.' },
  { name: 'Claude', when: 'Dlouhé dokumenty, smlouvy, tabulky a práce s kódem.', note: 'Projekty se sdílenými podklady pro celý tým.' },
  { name: 'Le Chat (Mistral)', when: 'Firma chce poskytovatele se sídlem v EU.', note: 'Francouzská společnost, firemní tarify i provoz na vlastních serverech.' },
];

export default function AiVeFirme() {
  return (
    <>
      <ul className="toc" aria-label="Obsah článku">
        <li>
          <a href="#kde-setri">Kde AI opravdu šetří</a>
        </li>
        <li>
          <a href="#kalkulacka">Spočítejte si to</a>
        </li>
        <li>
          <a href="#postup">Postup v pěti krocích</a>
        </li>
        <li>
          <a href="#nastroje">Který nástroj</a>
        </li>
        <li>
          <a href="#chyby">Nejčastější chyby</a>
        </li>
        <li>
          <a href="#ai-act">AI Act</a>
        </li>
      </ul>

      <p>
        Když se o AI ve firmě mluví, skoro vždycky padne příklad s e-mailem. AI ho napíše za vás, hezky a zdvořile.
        Jenže to umí každý po pěti minutách a firmě to za měsíc ušetří pár hodin, které nikdo nezměří. Skutečné peníze
        leží jinde: v práci, kterou někdo dělá třicetkrát týdně pořád stejně. Přepisuje objednávky z PDF do systému,
        skládá nabídky z ceníku, píše popisky ke stovkám produktů nebo každý pátek lepí report z pěti tabulek.
      </p>
      <p>
        Podle ČSÚ letos AI používá <strong>35 % českých firem</strong> s deseti a více zaměstnanci, dvakrát víc než
        loni (listopad 2026). Většina ji ale používá na psaní textů. Já bych začal u té nudné, opakované práce. Tam se
        dá spočítat, kolik stojí dnes a kolik s AI, a rozdíl je vidět už po prvním měsíci.
      </p>

      <h2 id="kde-setri">Kde AI ve firmě opravdu ušetří čas</h2>
      <p>Hledejte úlohy, které splní čtyři věci zároveň:</p>
      <ul>
        <li>Opakují se aspoň několikrát týdně, ideálně denně.</li>
        <li>Mají jasný vstup a výstup. Třeba PDF objednávka na vstupu, řádky v tabulce na výstupu.</li>
        <li>Výsledek jde rychle zkontrolovat. Kontrola trvá zlomek času, který by zabrala ruční práce.</li>
        <li>Dnes je dělá člověk ručně a upřímně ho to nebaví.</li>
      </ul>
      <p>
        Pár typických příkladů z malých firem. Čísla jsou orientační rozpětí, ne měření u konkrétního klienta. U vás
        můžou vyjít jinak, a proto se vyplatí je změřit.
      </p>
      <div className="table-wrap">
        <table className="fmt-table">
          <caption>Opakované úlohy, kde AI šetří nejvíc (modelové příklady)</caption>
          <thead>
            <tr>
              <th scope="col">Úloha</th>
              <th scope="col">Dnes</th>
              <th scope="col">S AI a kontrolou</th>
              <th scope="col">Co dělá člověk</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLES.map((e) => (
              <tr key={e.task}>
                <th scope="row">{e.task}</th>
                <td>{e.before}</td>
                <td>{e.after}</td>
                <td>{e.human}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Všimněte si posledního sloupce. Člověk z práce nezmizí, jen přestane přepisovat a začne kontrolovat. U dokladů,
        kterých je třicet týdně, z toho za měsíc vychází zhruba deset hodin. To je rozdíl, který pozná i účetní.
      </p>
      <Photo
        src="/poradna/ai-ve-firme-3.webp"
        alt="Ruka lepí tyrkysový papírek na tabuli s rozkresleným firemním postupem z barevných lepicích papírků a šipek"
        caption="Rozkreslete si, kudy ve firmě teče práce. Místa, kde se pořád dokola přepisuje, pak najdete hned."
      />

      <h2 id="kalkulacka">Spočítejte si to na vlastních úlohách</h2>
      <p>
        Vyberte úlohy, které se u vás opakují, a přepište čísla podle sebe: kolikrát týdně je děláte, kolik minut to
        trvá dnes a kolik by trvalo s AI včetně kontroly. Kalkulačka spočítá ušetřené hodiny, porovná je s cenou
        nástrojů a ukáže, kdy se vrátí čas strávený nastavením.
      </p>
      <AiSavings />

      <h2 id="postup">Jak AI zavést v pěti krocích</h2>
      <h3>1. Vyberte jednu úlohu a týden ji stopujte</h3>
      <p>
        Začněte jednou konkrétní prací. Týden zapisujte, kolikrát se udělala a jak dlouho trvala. Bez tohohle čísla nebudete za měsíc vědět, jestli AI něco přinesla, nebo jen působí moderně.
      </p>
      <h3>2. Sepište pravidla pro data</h3>
      <p>
        Stačí jedna strana. Co do AI smí (veřejné informace, vlastní texty, ceník), co jen anonymizované (údaje
        zákazníků) a co nikdy (hesla, rodná čísla, dokumenty pod mlčenlivostí). Bez pravidel lidé sáhnou po osobních
        bezplatných účtech a firma pak neví, kde její data skončila. Podrobněji v článku{' '}
        <Link href="/poradna/co-nevkladat-do-ai">Co do ChatGPT nikdy nevkládat</Link>.
      </p>
      <h3>3. Připravte podklady a vzor</h3>
      <p>
        Tohle jsem okoukal od programátorů, kteří s AI pracují nejdéle. Do každého projektu si uloží soubor s pravidly
        a AI si ho přečte před každým úkolem. Ve firmě je to dokument s ceníkem, číselníkem produktů, postupem a dvěma
        třemi povedenými výstupy jako vzorem. Sám takhle stavím weby, včetně tohoto. Dobře připravené podklady udělají
        víc než výběr nejdražšího nástroje.
      </p>
      <AnimFigure caption="Pracovní smyčka s AI: zadání, podklady, návrh od AI a kontrola člověkem. Když výsledek nesedí, jde zpátky k opravě.">
        <AgentLoopAnim />
      </AnimFigure>
      <h3>4. Čtyři týdny zkoušejte a znovu změřte</h3>
      <p>
        Zapojte dva tři lidi, kteří úlohu dělají nejčastěji. Po měsíci změřte totéž co na začátku. Vyšlo to? Přidejte
        další úlohu. Nevyšlo? Většinou chybí podklady nebo je zadání moc obecné, viz článek{' '}
        <Link href="/poradna/jak-psat-prompty">Jak psát prompty</Link>.
      </p>
      <h3>5. Až potom automatizujte</h3>
      <p>
        Když postup funguje ručně, dá se propojit napřímo. AI si objednávku vezme z e-mailu sama a do systému ji jen
        připraví ke schválení. Napojení na e-mail, sdílený disk, e-shop nebo CRM dnes jde přes otevřený standard MCP,
        který podporují všichni velcí poskytovatelé. Automatizace nefungujícího postupu ale jen zrychlí chyby.
      </p>

      <h2 id="nastroje">Který AI nástroj vybrat</h2>
      <p>
        Pro běžnou firemní práci jsou dnes dost dobří všichni velcí poskytovatelé a pořadí v testech se mění každých
        pár měsíců. Víc rozhoduje, jak nástroj zapadne do programů, ve kterých už pracujete.
      </p>
      <div className="table-wrap">
        <table className="fmt-table">
          <caption>AI asistenti pro firmy (prosinec 2026)</caption>
          <thead>
            <tr>
              <th scope="col">Nástroj</th>
              <th scope="col">Hodí se, když</th>
              <th scope="col">Poznámka</th>
            </tr>
          </thead>
          <tbody>
            {TOOLS.map((t) => (
              <tr key={t.name}>
                <th scope="row">{t.name}</th>
                <td>{t.when}</td>
                <td>{t.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Na celý život se rozhodovat nemusíte. Měsíční firemní tarify jde zrušit a podklady z kroku 3 fungují
        s kterýmkoli nástrojem.
      </p>
      <Photo
        src="/poradna/ai-ve-firme-2.webp"
        alt="Žena pracuje na notebooku s AI asistentem otevřeným vedle dokumentu, na stole leží vytištěné faktury a ceník"
        caption="Faktury, ceník a vzorový výstup po ruce. S nimi AI dělá míň chyb než s holým zadáním."
      />

      <h2 id="chyby">Nejčastější chyby při zavádění AI</h2>
      <ul>
        <li>
          Začít tím nejviditelnějším. Psaní e-mailů a příspěvků se dobře předvádí, ale ušetří pár minut denně, které
          nikdo nezměří. Opakovaná práce s doklady a tabulkami přinese víc.
        </li>
        <li>
          Licence pro všechny, žádná konkrétní úloha. Lidé AI párkrát vyzkouší, výsledek je průměrný a za měsíc ji
          nikdo neotevře.
        </li>
        <li>
          Nic neměřit. Bez čísla z prvního týdne se o přínosu jen debatuje a rozhodne ten, kdo mluví nejhlasitěji.
        </li>
        <li>
          Výsledky bez kontroly. AI umí věrohodně napsat číslo, které neexistuje. Ceny, množství a právní tvrzení vždycky
          ověřte.
        </li>
        <li>Automatizace chaosu. Když postup nefunguje ručně, AI ho jen zrychlí i s chybami.</li>
      </ul>

      <h2 id="ai-act">AI Act: co musí splnit běžná firma</h2>
      <p>
        Evropský AI Act dělí použití AI podle rizika. Firma, která AI používá na texty, tabulky a dokumenty, patří do
        nejmírnější skupiny. I tak se jí týkají dvě povinnosti:
      </p>
      <ul>
        <li>
          AI gramotnost. Od února 2025 má firma zajistit, aby lidé, kteří s AI pracují, rozuměli jejím možnostem a
          rizikům. Novela z roku 2026 povinnost zmírnila, ale nezrušila. Stačí školení a sepsaná pravidla.
        </li>
        <li>
          Transparentnost. Od srpna 2026 musí být zákazníkovi jasné, že mluví s chatbotem, a uměle vytvořené nebo
          upravené fotky a videa skutečných lidí a míst musí být označené.
        </li>
      </ul>
      <p>
        Přísná pravidla pro vysoce rizikové systémy, například AI při výběru nebo hodnocení zaměstnanců či posuzování
        úvěrů, posunula novela na prosinec 2027. Pokud chcete AI použít právě na tohle, poraďte se s právníkem. Tahle
        kapitola je jen přehled.
      </p>
      <Callout title="Kde u vás utíká nejvíc času?">
        <p>
          Na krátkém hovoru projdeme, co se u vás pořád opakuje, a řeknu vám, jestli na tom AI něco ušetří a zhruba
          kolik. Někdy vyjde, že skoro nic, a i to je dobré vědět dřív, než zaplatíte licence. Víc na stránce{' '}
          <Link href="/ai-pro-firmy">AI pro firmy</Link>.
        </p>
      </Callout>
    </>
  );
}
