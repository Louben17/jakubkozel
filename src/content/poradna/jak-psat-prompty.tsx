import Link from 'next/link';
import PromptBuilder from '@/components/poradna/PromptBuilder';
import { AnimFigure, PromptAnim } from '@/components/poradna/ArticleAnims';
import { Callout, Photo } from './parts';

const BEFORE = 'Napiš e-mail zákazníkovi, že se omlouváme za zpoždění.';
const AFTER = `Napiš odpověď na e-mail zákazníka.
Čtenář: stálý zákazník, který si stěžuje, že objednávka přišla o týden později.
Cíl: aby se necítil odbytý a objednal znovu.
Fakta (nic dalšího si nedomýšlej): zpoždění způsobil dodavatel látek, zboží odešlo dnes, doručení do 2 dnů, jako omluvu dostane dopravu zdarma na příští objednávku.
Tón: přátelský, osobní, tykáme si. Délka: nejvýš 5 vět.
Vyhni se: frázím jako „Vážený zákazníku“, „Omlouváme se za způsobené nepříjemnosti“ a vykřičníkům.
Napiš dvě varianty.`;

export default function JakPsatPrompty() {
  return (
    <>
      <ul className="toc" aria-label="Obsah článku">
        <li>
          <a href="#proc">Proč AI píše obecně</a>
        </li>
        <li>
          <a href="#co-patri">Co patří do zadání</a>
        </li>
        <li>
          <a href="#skladacka">Skládačka zadání</a>
        </li>
        <li>
          <a href="#triky">Pět triků</a>
        </li>
        <li>
          <a href="#chyby">Chyby</a>
        </li>
      </ul>

      <p>
        Když AI dostane obecné zadání, napíše obecný text. „Napiš e-mail zákazníkovi, že se omlouváme za zpoždění“ dá
        odpověď, kterou by mohla poslat jakákoli firma na světě: „Vážený zákazníku, omlouváme se za způsobené
        nepříjemnosti…“ AI za to nemůže. Neví, kdo je zákazník, proč se zpoždění stalo, co mu nabízíte ani jak spolu
        mluvíte. Přidejte do zadání pět údajů a výsledek odešlete skoro bez úprav.
      </p>

      <AnimFigure caption="Jeden řádek zadání dá obecné řeči. S čtenářem, cílem, fakty, tónem a délkou dostanete text, který jde rovnou použít.">
        <PromptAnim />
      </AnimFigure>

      <h2 id="proc">Proč AI píše obecné texty</h2>
      <p>
        Jazykový model píše tak, že odhaduje nejpravděpodobnější pokračování textu. Když mu nic neřeknete, napíše
        průměr ze všech podobných e-mailů, které kdy viděl. Proto zní texty z AI tak stejně: úvodní fráze, tři odrážky,
        povzbudivý závěr. Každý údaj, který do zadání přidáte, ho od průměru posune k vaší firmě a vašemu zákazníkovi.
      </p>
      <p>Takhle vypadá stejný úkol zadaný dvakrát:</p>
      <p className="pb-label">Před</p>
      <pre className="pb-prompt">{BEFORE}</pre>
      <p className="pb-label">Po</p>
      <pre className="pb-prompt">{AFTER}</pre>
      <p>
        Druhé zadání se píše minutu. Odpověď na něj obsahuje skutečný důvod zpoždění, konkrétní termín a nabídku, kterou
        jste opravdu dali. Na tónu je znát, že píše člověk, který zákazníka zná.
      </p>

      <h2 id="co-patri">Šest věcí, které patří do zadání</h2>
      <ol>
        <li>
          Úkol. Co přesně má AI napsat: odpověď na e-mail, popis produktu, příspěvek, osnovu prezentace.
        </li>
        <li>
          Pro koho. Stálý zákazník, nový zájemce, úřad, kolega. Podle čtenáře AI volí slova i míru vysvětlování.
        </li>
        <li>
          Cíl. Co má čtenář po přečtení udělat nebo si myslet: objednat znovu, zavolat, pochopit změnu ceny.
        </li>
        <li>
          Fakta. Čísla, termíny, ceny, názvy. Připište „nic dalšího si nedomýšlej“, jinak AI chybějící údaje doplní
          věrohodně vypadajícími.
        </li>
        <li>
          Tón a délka. Tykání, nebo vykání, věcně, nebo přátelsky, kolik vět. Bez toho dostanete dlouhý zdvořilý text.
        </li>
        <li>
          Čemu se vyhnout. Fráze, které nesnášíte, slova, která ve firmě nepoužíváte, sliby, které nemůžete dát.
        </li>
      </ol>
      <Photo
        src="/poradna/jak-psat-prompty-2.webp"
        alt="Zmačkaný papír s načmáranou čárou vedle úhledné karty s několika řádky a barevnými záložkami, mezi nimi propiska"
        caption="Půl řádku zadání, nebo minuta navíc na pár údajů. Rozdíl ve výsledku je větší než mezi jednotlivými nástroji."
      />

      <h2 id="skladacka">Skládačka zadání</h2>
      <p>
        Vyberte, co potřebujete napsat, a přepište podklady podle sebe. Skládačka z nich sestaví zadání a ukáže, jak je
        úplné. Hotový text zkopírujte do ChatGPT, Claude, Gemini nebo Copilota.
      </p>
      <PromptBuilder />

      <h2 id="triky">Pět triků lidí, kteří s AI pracují každý den</h2>
      <ul>
        <li>
          Nechte AI doptat. Věta „Pokud ti něco chybí, nejdřív se zeptej“ ušetří víc času než jakékoli další ladění.
          AI se zeptá na to, co by jinak hádala.
        </li>
        <li>
          Chtějte víc variant. Ze dvou nebo tří verzí si vyberete a nejlepší kousky spojíte. Jedna verze vás svádí ji
          přijmout, i když není dobrá.
        </li>
        <li>
          Dejte vzor. Vložte e-mail nebo příspěvek, který se vám povedl, a napište „piš stejným stylem“. Vzor řekne o tónu
          víc než přídavná jména.
        </li>
        <li>
          Opravujte v konverzaci. Místo nového zadání napište, co změnit: „kratší, bez druhého odstavce, víc konkrétně
          o termínu“. AI má celý kontext pořád k dispozici.
        </li>
        <li>
          Ukládejte si, co funguje. Povedené zadání si uložte jako šablonu, nebo z něj udělejte vlastního asistenta.
          ChatGPT tomu říká GPTs, Claude Projekty a Gemini Gemy. Celý tým pak píše ve stejném stylu.
        </li>
      </ul>
      <Photo
        src="/poradna/jak-psat-prompty-3.webp"
        alt="Dva kolegové u stojacího stolu porovnávají dvě vytištěné verze textu, jedna má tyrkysovou a druhá korálovou nálepku"
        caption="Dvě varianty od AI vedle sebe. Vybrat lepší je rychlejší než opravovat jedinou."
      />

      <h2 id="chyby">Chyby, kvůli kterým AI píše špatně</h2>
      <ul>
        <li>
          Chybí fakta. AI pak doplní vlastní, třeba otevírací dobu nebo slevu, kterou nemáte. Každé číslo v hotovém
          textu zkontrolujte.
        </li>
        <li>
          Všechno v jednom zadání. „Napiš celý web“ dopadne hůř než pět zadání po stránkách. Velký úkol rozdělte.
        </li>
        <li>
          Text bez čtení. Věty jako „V dnešní uspěchané době“ nebo „Neváhejte nás kontaktovat“ prozradí, že text psala
          AI. Škrtněte je, nebo je rovnou uveďte v tom, čemu se vyhnout.
        </li>
        <li>
          Citlivá data v zadání. Jména zákazníků, smlouvy a hesla do bezplatné AI nepatří. Co a kam smíte vložit, rozebírá
          článek <Link href="/poradna/co-nevkladat-do-ai">Co do ChatGPT nikdy nevkládat</Link>.
        </li>
      </ul>
      <Callout title="Zadání pro AI a zadání pro grafika">
        <p>
          Dobré zadání pro AI se nápadně podobá dobrému zadání pro grafika: kdo je čtenář, co má udělat, jaká fakta
          platí a co nechcete. Jak napsat to druhé, popisuje článek{' '}
          <Link href="/poradna/zadani-pro-grafika">Zadání pro grafika</Link>. Jak zavést AI v celé firmě, najdete v článku{' '}
          <Link href="/poradna/ai-ve-firme">AI ve firmě</Link>, a pokud chcete tým proškolit na vlastních úlohách, podívejte
          se na <Link href="/ai-pro-firmy">AI pro firmy</Link>.
        </p>
      </Callout>
    </>
  );
}
