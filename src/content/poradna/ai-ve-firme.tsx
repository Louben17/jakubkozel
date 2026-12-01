import Link from 'next/link';
import AiSavings from '@/components/poradna/AiSavings';
import { AgentLoopAnim, AnimFigure } from '@/components/poradna/ArticleAnims';
import { Callout, Photo } from './parts';

const TOOLS = [
  { name: 'Microsoft 365 Copilot', when: 'Firma pracuje ve Wordu, Excelu, Outlooku a Teams.', note: 'Vidí do dokumentů a pošty, ke kterým má uživatel přístup.' },
  { name: 'Gemini', when: 'Firma používá Google Workspace (Gmail, Dokumenty, Disk).', note: 'Součástí firemních tarifů Workspace.' },
  { name: 'ChatGPT', when: 'Univerzální asistent na texty, tabulky, obrázky a analýzy.', note: 'Vlastní asistenti pro opakované úlohy, napojení na další aplikace.' },
  { name: 'Claude', when: 'Dlouhé dokumenty, smlouvy, psaní a práce s kódem.', note: 'Projekty se sdílenými podklady pro celý tým.' },
  { name: 'Le Chat (Mistral)', when: 'Firma chce poskytovatele se sídlem v EU.', note: 'Francouzská společnost, firemní tarify i provoz na vlastních serverech.' },
];

export default function AiVeFirme() {
  return (
    <>
      <ul className="toc" aria-label="Obsah článku">
        <li>
          <a href="#vyvojari">Jak to dělají vývojáři</a>
        </li>
        <li>
          <a href="#postup">Postup v šesti krocích</a>
        </li>
        <li>
          <a href="#nastroje">Který nástroj</a>
        </li>
        <li>
          <a href="#kalkulacka">Vyplatí se to?</a>
        </li>
        <li>
          <a href="#chyby">Nejčastější chyby</a>
        </li>
        <li>
          <a href="#ai-act">AI Act</a>
        </li>
      </ul>

      <p>
        Umělou inteligenci letos používá <strong>35 % českých firem</strong> s deseti a více zaměstnanci, dvakrát víc
        než loni. Mezi velkými firmami jsou to skoro tři čtvrtiny, mezi malými necelá třetina (ČSÚ, listopad 2026).
        Nejčastěji firmy AI používají na psaní textů a kódu. Jestli ale opravdu šetří čas, rozhoduje hlavně to, jak ji
        do práce zapojí. Samotné licence na to nestačí.
      </p>

      <AnimFigure caption="Vývojáři s AI pracují ve smyčce: zadání, podklady, návrh od AI a kontrola člověkem. Když výsledek nesedí, vrátí ho k opravě.">
        <AgentLoopAnim />
      </AnimFigure>

      <h2 id="vyvojari">Co se firmy můžou naučit od programátorů</h2>
      <p>
        Programátoři pracují s AI nejdéle. Podle průzkumu Stack Overflow z roku 2026 používají dvě třetiny vývojářů
        AI asistenty nebo agenty na psaní kódu. Agent je AI, která sama otevře soubory, spustí program, opraví chybu a
        výsledek předloží ke schválení. Postupně si vyzkoušeli, co funguje, a dá se to přenést i do kanceláře, obchodu
        nebo dílny. Sám tak stavím weby, včetně tohoto.
      </p>
      <ul>
        <li>
          Vývojář do projektu uloží soubor s pravidly: jak je kód organizovaný, co se nesmí měnit, jak se testuje. AI si
          ho přečte před každým úkolem. Firma může mít totéž: dokument s ceníkem, tónem komunikace, častými dotazy a
          postupy, který dostane AI pokaždé jako podklad.
        </li>
        <li>
          Úkoly zadávají po malých kouscích. „Napiš odpověď na tuhle reklamaci podle našich obchodních podmínek“ funguje
          líp než „vyřiď poštu“.
        </li>
        <li>
          Nic nejde ven bez kontroly. AI navrhne změnu, člověk ji projde a schválí, nebo vrátí s připomínkou. V kanceláři
          to znamená, že nabídku, e-mail nebo text na web vždycky čte člověk, než odejde.
        </li>
        <li>
          AI napojují na nástroje přes otevřený standard MCP (Model Context Protocol). Dnes ho podporují všichni velcí
          poskytovatelé. Stejně se AI připojí na firemní e-mail, kalendář, sdílený disk nebo CRM a pracuje pak
          s vašimi daty.
        </li>
      </ul>

      <h2 id="postup">Jak zavést AI ve firmě v šesti krocích</h2>
      <h3>1. Vyberte úlohy, ne nástroj</h3>
      <p>
        Projděte s lidmi, na čem tráví čas. Hledejte práci, která se opakuje, je v ní hodně textu a výsledek jde snadno
        zkontrolovat: odpovědi na dotazy zákazníků, popisky produktů, nabídky podle vzoru, zápisy z porad, překlady,
        hledání ve směrnicích a smlouvách. Pro začátek stačí dvě až tři takové úlohy.
      </p>
      <Photo
        src="/poradna/ai-ve-firme-3.webp"
        alt="Ruka lepí tyrkysový papírek na tabuli s rozkresleným firemním postupem z barevných lepicích papírků a šipek"
        caption="Nejdřív si rozkreslete, jak práce ve firmě teče. Místa pro AI pak najdete snadno."
      />
      <h3>2. Sepište pravidla pro data</h3>
      <p>
        Jedna strana textu stačí. Co do AI smí (veřejné informace, vlastní texty, anonymizované dokumenty), co ne
        (hesla, rodná čísla, zdravotní údaje, dokumenty pod smlouvou o mlčenlivosti) a že pracovní věci patří jen do
        firemního účtu. Bez pravidel lidé použijí osobní bezplatné účty a firma pak neví, kde její data jsou.
      </p>
      <h3>3. Vyberte nástroj a firemní tarif</h3>
      <p>
        Podle toho, v čem už pracujete. Přehled je v další kapitole. Firemní tarif se od osobního liší hlavně tím, že
        poskytovatel podle podmínek nepoužívá vaše data k trénování, správce vidí uživatele a může účty zrušit.
      </p>
      <h3>4. Zkušební provoz na čtyři až šest týdnů</h3>
      <p>
        Začněte se třemi až pěti lidmi, kteří na vybraných úlohách tráví nejvíc času a chtějí to zkusit. Na začátku si
        změřte, kolik jim úloha trvá, a na konci znovu. Sbírejte zadání, která fungovala. Z nich vznikne firemní sada
        vzorů pro ostatní.
      </p>
      <h3>5. Proškolte lidi na jejich vlastní práci</h3>
      <p>
        Obecná přednáška o AI pomůže málokomu. Lidé se nejrychleji naučí na úlohách, které dělají každý den: jak dát AI
        podklady, jak zadání upřesnit a jak poznat, že si AI něco vymyslela. Dobré zadání pro AI se nápadně podobá
        dobrému zadání pro grafika, viz článek <Link href="/poradna/zadani-pro-grafika">Zadání pro grafika</Link>.
      </p>
      <h3>6. Rozšiřte a propojte</h3>
      <p>
        Když zkušební provoz vyjde, přidejte další lidi a úlohy. Teprve pak má smysl automatizovat: asistent, který
        odpovídá z firemních dokumentů, třídění poptávek z formuláře na webu nebo návrhy odpovědí přímo v e-mailu.
        Automatizujte jen postup, který už funguje ručně.
      </p>

      <h2 id="nastroje">Který AI nástroj vybrat</h2>
      <p>
        Modely se zlepšují každých pár měsíců a pořadí v testech se mění. Pro běžnou firemní práci jsou všichni velcí
        poskytovatelé dost dobří. Víc rozhoduje, jak nástroj zapadne do programů, které už používáte.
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
        Nemusíte se rozhodnout navždy. Měsíční firemní tarify jde zrušit a podklady, které si připravíte (pravidla,
        vzory zadání, dokument o firmě), fungují s kterýmkoli nástrojem.
      </p>
      <Photo
        src="/poradna/ai-ve-firme-2.webp"
        alt="Žena pracuje na notebooku s AI asistentem otevřeným vedle dokumentu, na stole leží vytištěné faktury a ceník"
        caption="AI odpovídá nejlíp, když má po ruce vaše podklady: ceník, obchodní podmínky a vzorové odpovědi."
      />

      <h2 id="kalkulacka">Vyplatí se to? Kalkulačka přínosu AI</h2>
      <p>
        Vyberte úlohy, kolik lidí je dělá a kolik stojí hodina jejich práce. Kalkulačka spočítá ušetřený čas, porovná ho
        s cenou licencí a ukáže, kdy se vrátí čas strávený zaučením.
      </p>
      <AiSavings />

      <h2 id="chyby">Nejčastější chyby při zavádění AI</h2>
      <ul>
        <li>
          Licence pro všechny, ale žádné úlohy. Lidé AI párkrát vyzkouší, výsledek je průměrný a za měsíc ji nikdo
          neotevře.
        </li>
        <li>
          Výsledky bez kontroly. AI umí věrohodně napsat neexistující číslo, paragraf nebo citaci. Čísla, ceny a právní
          tvrzení vždycky ověřte.
        </li>
        <li>
          Žádná pravidla. Lidé pak AI používají potají na osobních účtech, včetně dat zákazníků.
        </li>
        <li>
          Čekání na dokonalý nástroj. Rozdíly mezi velkými asistenty jsou pro běžnou práci menší než rozdíl mezi dobrým
          a špatným zadáním.
        </li>
        <li>Automatizace chaosu. Když postup nefunguje ručně, AI ho jen zrychlí i s chybami.</li>
      </ul>

      <h2 id="ai-act">AI Act: co musí splnit běžná firma</h2>
      <p>
        Evropský AI Act rozděluje použití AI podle rizika. Firma, která AI používá na texty, e-maily a dokumenty, patří
        do nejmírnější skupiny. I tak se jí týkají dvě povinnosti:
      </p>
      <ul>
        <li>
          AI gramotnost. Od února 2025 musí firma zajistit, aby lidé, kteří s AI pracují, rozuměli jejím možnostem a
          rizikům. Novela z roku 2026 tuhle povinnost zmírnila, ale nezrušila. Stačí školení a sepsaná pravidla.
        </li>
        <li>
          Transparentnost. Od srpna 2026 musí být zákazníkovi jasné, že mluví s chatbotem a ne s člověkem. Uměle
          vytvořené nebo upravené fotky a videa skutečných lidí a míst musí být označené.
        </li>
      </ul>
      <p>
        Přísná pravidla pro vysoce rizikové systémy, například AI při výběru zaměstnanců, hodnocení zaměstnanců nebo
        posuzování úvěrů, posunula novela na prosinec 2027. Pokud AI chcete použít právě na tohle, poraďte se s
        právníkem. Tahle kapitola je přehled, ne právní rada.
      </p>
      <Callout title="Chcete s tím pomoct?">
        <p>
          Školení na vašich úlohách, výběr nástroje, pravidla pro data i firemního asistenta nad vašimi dokumenty
          nabízím jako službu. Víc na stránce <Link href="/ai-pro-firmy">AI pro firmy</Link>.
        </p>
      </Callout>
    </>
  );
}
