import Link from 'next/link';
import TaskPlanner from '@/components/poradna/TaskPlanner';
import { AnimFigure, TaskChainAnim } from '@/components/poradna/ArticleAnims';
import { Callout, Photo } from './parts';

const WAYS = [
  ['Jeden prompt', 'Krátký text, shrnutí, překlad, nápady', 'Přečtete výsledek a hotovo'],
  ['Řada promptů', 'Nabídka, report, článek, stovka popisků', 'Po každém kroku zkontrolujete mezivýsledek'],
  ['Úkol pro agenta', 'Práce se soubory, tabulkami a webem, kde předem nevíte, kolik kroků to bude', 'Předem napíšete hranice a podle čeho poznáte, že je hotovo'],
];

const ORDER = `# Podklady
[sem vložte poptávku, ceník, tabulku nebo smlouvu]

# Situace
Jsme tiskárna o šesti lidech. Nabídku čte majitel restaurace, který o tisku nic neví.

# Úkol
Sestav z poptávky a ceníku cenovou nabídku.

# Pravidla
Ceny ber jen z ceníku. Co v něm není, označ „doplnit“.
Vykáme, žádné odborné zkratky.

# Výstup
Dvě věty úvodem, tabulka (položka, počet, cena za kus, celkem), termín a platnost.

# Vzor
[sem vložte jednu nabídku, která se vám povedla]`;

const AGENT = `Cíl: Přehled cen dopravy pěti konkurenčních e-shopů, podle kterého nastavíme vlastní ceny.
Podklady: seznam adres v souboru konkurence.xlsx.
Hranice: Jen čti veřejné stránky. Nikde se neregistruj, nic neobjednávej a neměň původní soubor.
Hotovo, když: je v tabulce u každého e-shopu cena dopravy na adresu a na výdejnu, limit pro dopravu zdarma a odkaz na stránku, kde to stojí.
Když údaj nenajdeš, napiš „nenalezeno“. Neodhaduj ho.`;

const INTERVIEW = `Chci nový ceník pro firemní zákazníky. Než cokoli napíšeš, vyzpovídej mě.
Ptej se po jedné otázce a začni tou, která nejvíc ovlivní výsledek.
Až budeš mít dost informací, shrň zadání do deseti bodů a počkej, až ho schválím.`;

const REVIEW = `Tohle je poptávka zákazníka a nabídka, kterou na ni chceme poslat.
Zkontroluj, jestli nabídka odpovídá na všechno, co zákazník chtěl, a jestli čísla sedí s ceníkem.
Vypiš jen chyby. Ke každé uveď místo v nabídce a místo v podkladech. Když žádnou nenajdeš, napiš to.`;

export default function JakZadavatUkolyAi() {
  return (
    <>
      <ul className="toc" aria-label="Obsah článku">
        <li>
          <a href="#co-zvolit">Prompt, řada, nebo agent</a>
        </li>
        <li>
          <a href="#poskladat">Jak poskládat prompt</a>
        </li>
        <li>
          <a href="#kroky">Rozdělení na kroky</a>
        </li>
        <li>
          <a href="#planovac">Plánovač úkolu</a>
        </li>
        <li>
          <a href="#agent">Úkol pro agenta</a>
        </li>
        <li>
          <a href="#kontrola">Kontrola</a>
        </li>
        <li>
          <a href="#znovu">Kdy začít znovu</a>
        </li>
      </ul>

      <p>
        „Tady je poptávka a ceník, udělej z toho nabídku.“ AI za půl minuty vrátí dvě stránky, které vypadají dobře. Pak
        si všimnete, že chybí doprava, jedna cena je vymyšlená a zákazník chtěl tři varianty. Opravit to trvá skoro tak
        dlouho jako nabídku napsat.
      </p>
      <p>
        Kdybyste stejnou práci dávali novému kolegovi, řekli byste mu, ať nejdřív vypíše, co zákazník chce, a ukáže vám
        výpočet, než začne psát. U AI to funguje stejně.
      </p>

      <AnimFigure caption="Celá nabídka najednou a stejná práce ve čtyřech krocích. Chyba ve výpočtu se zachytí dřív, než se dostane do hotového textu.">
        <TaskChainAnim />
      </AnimFigure>

      <h2 id="co-zvolit">Stačí jeden prompt, nebo je to práce na víc kroků?</h2>
      <div className="table-wrap">
        <table className="fmt-table">
          <caption>Jak úkol zadat podle jeho velikosti</caption>
          <thead>
            <tr>
              <th scope="col">Jak zadat</th>
              <th scope="col">Na co se hodí</th>
              <th scope="col">Vaše role</th>
            </tr>
          </thead>
          <tbody>
            {WAYS.map(([n, w, r]) => (
              <tr key={n}>
                <th scope="row">{n}</th>
                <td>{w}</td>
                <td>{r}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Začněte vždycky tím nejjednodušším. Na přepsání e-mailu nepotřebujete agenta a řada promptů by vás jen zdržela.
        Na kroky se vyplatí dělit práci, ve které by chyba na začátku pokazila všechno, co přijde po ní.
      </p>

      <h2 id="poskladat">Jak poskládat prompt, aby se v něm AI neztratila</h2>
      <p>
        Co do zadání patří (čtenář, cíl, fakta, tón, délka), rozebírá článek{' '}
        <Link href="/poradna/jak-psat-prompty">Jak psát prompty</Link>. U delší práce přibývá druhá otázka: v jakém pořadí
        to napsat. Osvědčilo se tohle:
      </p>
      <pre className="pb-prompt">{ORDER}</pre>
      <ul>
        <li>
          Dlouhé podklady patří nahoru a úkol pod ně. Anthropic u svých modelů uvádí, že otázka na konci zlepšila odpovědi
          nad několika dokumenty až o 30 %.
        </li>
        <li>
          Části oddělte nadpisy. Křížek a mezera na začátku řádku je nadpis v Markdownu, kterému rozumí všechny velké
          modely. AI pak neplete dohromady ceník a pokyny.
        </li>
        <li>
          Když záleží na podobě, přiložte vzor. Jeden pomůže, tři až pět různých je ještě lepších, protože AI pozná, co mají
          společné.
        </li>
        <li>
          Použijte sloveso, které chcete. Na „mohl bys navrhnout úpravy?“ dostanete návrhy, na „uprav to“ dostanete
          upravený text.
        </li>
      </ul>
      <p>
        Zadání si můžete rychle ověřit: ukažte ho kolegovi, který o věci nic neví. Pokud by se musel ptát, bude AI hádat.
      </p>

      <h2 id="kroky">Jak práci rozdělit na kroky</h2>
      <p>
        Krok má mít jeden výstup, který zkontrolujete do minuty. Seznam požadavků přelétnete očima, hotovou dvoustránkovou
        nabídku musíte číst celou. U nabídky to vychází na čtyři kroky:
      </p>
      <ol>
        <li>Vypsat, co zákazník chce. Zatím bez cen.</li>
        <li>Najít, co v poptávce chybí. Na část otázek odpovíte hned, zbytek pošlete zákazníkovi.</li>
        <li>Spočítat tabulku. U každé ceny ať stojí, ze kterého řádku ceníku je.</li>
        <li>Napsat text nabídky z tabulky, kterou jste schválili.</li>
      </ol>
      <p>
        Všechny kroky můžou proběhnout v jedné konverzaci. Na konec každého promptu připište „pak počkej“, jinak se AI
        s chutí pustí rovnou do dalšího.
      </p>
      <Photo
        src="/poradna/jak-zadavat-ukoly-ai-2.webp"
        alt="Pohled shora na stůl: vlevo vysoká rozházená hromada papírů, vpravo stejná práce rozdělená do čtyř úhledných hromádek s barevnými sponkami"
        caption="Malý krok zkontrolujete pohledem. Velký výsledek musíte číst celý a chyby se v něm schovají."
      />

      <h2 id="planovac">Plánovač úkolu</h2>
      <p>
        Vyberte práci a způsob zadání. Pro chat dostanete prompty po krocích, pro agenta jedno zadání s hranicemi. Text
        v hranatých závorkách nahraďte svými podklady.
      </p>
      <TaskPlanner />

      <h2 id="agent">Jak zadat úkol agentovi</h2>
      <p>
        Agent je AI, která si kroky plánuje sama, otevírá soubory, hledá na webu a spouští programy. Takhle dnes pracuje
        třeba režim agenta v ChatGPT, Claude Cowork nebo Claude Code. Postup mu předepisovat nemusíte. O to přesněji
        popište, jak má vypadat výsledek a kam až smí zajít:
      </p>
      <pre className="pb-prompt">{AGENT}</pre>
      <p>
        Nejdůležitější je řádek „Hotovo, když“. Agent podle něj sám pozná, že ještě nekončí. „Udělej průzkum konkurence“
        takovou hranici nemá, takže skončí, kdykoli se mu zdá, že toho napsal dost. A odkaz u každého údaje znamená, že
        tři náhodně vybrané ověříte za chvíli.
      </p>
      <p>
        S oprávněními buďte opatrní. Odeslání e-mailu, platbu a mazání ať agent vždycky nechá na vás. Proč, vysvětluje
        článek <Link href="/poradna/bezpecnost-ai-ve-firme">Bezpečnost AI ve firmě</Link>.
      </p>

      <h3 className="art-sub">Když sami nevíte, co přesně chcete</h3>
      <p>U nejasné práce obraťte role a nechte AI, ať se ptá:</p>
      <pre className="pb-prompt">{INTERVIEW}</pre>
      <p>
        Za deset minut máte zadání, které byste sami psali hodinu. Schválené body pak vložte do nové konverzace a nechte AI
        pracovat podle nich.
      </p>

      <h2 id="kontrola">Jak výsledek zkontrolovat</h2>
      <p>
        Na otázku „Je to správně?“ AI většinou odpoví, že ano. Víc zjistíte, když kontrolu pustíte v nové konverzaci,
        která text nepsala, a dáte jí podklady a přesná kritéria:
      </p>
      <pre className="pb-prompt">{REVIEW}</pre>
      <p>
        Součty přepočítejte v Excelu. Jazykový model počítá spolehlivě jen tehdy, když si na to spustí program, a na první
        pohled to nepoznáte. Jména, termíny a ceny porovnejte s podklady sami.
      </p>
      <Photo
        src="/poradna/jak-zadavat-ukoly-ai-3.webp"
        alt="Žena s tužkou odškrtává body kontrolního seznamu vedle vytištěné stránky, vedle má otevřený notebook s AI chatem"
        caption="Kritéria kontroly si napište dřív, než AI začne. Potom už vás hezky vypadající text svádí k tomu ho odsouhlasit."
      />

      <h2 id="znovu">Kdy konverzaci zavřít a začít znovu</h2>
      <p>
        Výzkumníci z Microsoftu a Salesforce v roce 2025 porovnali, jak modely zvládají stejný úkol zadaný najednou a po
        kouskách během rozhovoru. Po kouskách byly výsledky v průměru o 39 % horší. Model si na začátku něco domyslí,
        postaví na tom odpověď a později se od ní neumí odpoutat.
      </p>
      <p>
        Dělení na kroky s tím není v rozporu, pokud AI dostane celé zadání a podklady hned na začátku. Problém dělá
        zadání, které se vynořuje postupně: „a ještě to má být pro firmy“, „a vlastně bez DPH“.
      </p>
      <p>
        Držte se pravidla dvou oprav. Když ani druhá nepomůže, napište „shrň, na čem jsme se dohodli, do deseti bodů“,
        shrnutí opravte a vložte ho do nové konverzace. Nový úkol začínejte v nové konverzaci vždycky.
      </p>
      <Callout title="Povedený postup si uložte">
        <p>
          Kroky, které se vám osvědčily, není nutné psát pokaždé znovu. Uložte je do souboru, který si AI sama načte. Jak
          na to, popisuje článek <Link href="/poradna/skilly-a-md-soubory">Skilly a MD soubory</Link>. Pokud chcete
          postupy připravit na úlohách, které se ve firmě opakují, podívejte se na{' '}
          <Link href="/ai-pro-firmy">AI pro firmy</Link>.
        </p>
      </Callout>
    </>
  );
}
