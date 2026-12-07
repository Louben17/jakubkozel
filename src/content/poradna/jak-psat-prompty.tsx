import Link from 'next/link';
import PromptBuilder from '@/components/poradna/PromptBuilder';
import { AnimFigure, PromptAnim } from '@/components/poradna/ArticleAnims';
import { Callout, Photo } from './parts';

const BEFORE = 'Napiš popis produktu do e-shopu: dětská pláštěnka.';
const AFTER = `Napiš popis produktu do e-shopu.
Čtenář: rodič, který hledá pláštěnku pro dítě do školky.
Cíl: aby poznal, jestli pláštěnka vydrží každodenní nošení a jakou velikost vybrat.
Fakta z parametrů (nic dalšího si nedomýšlej): vodní sloupec 5 000 mm, podlepené švy, reflexní pruhy vpředu i vzadu, velikosti 98–128, kapuce na patentky, praní na 30 °C.
Tón: věcný, vykáme. Délka: dva krátké odstavce a pod nimi čtyři odrážky s parametry.
Vyhni se: slovům „stylový“, „prémiový“, „objevte“ a vykřičníkům.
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
          <a href="#sablona">Zadání jako šablona</a>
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
        Zkuste do AI napsat „Napiš popis produktu: dětská pláštěnka“. Dostanete něco jako „Objevte naši stylovou
        pláštěnku, která spojuje kvalitu a pohodlí…“ Takový text by mohl stát v kterémkoli e-shopu na světě a nikomu
        nepomůže vybrat. AI za to nemůže. Neví, kdo bude text číst, co pláštěnka umí ani jak se u vás píše. Stačí jí
        to říct.
      </p>
      <p>
        U jednoho popisku je to drobnost. Když ale popisků píšete sto, nebo každý týden skládáte nabídky podle stejného
        vzoru, rozhoduje dobré zadání o tom, jestli vám AI práci ušetří, nebo přidá další opravování.
      </p>

      <AnimFigure caption="Jeden řádek zadání dá obecné řeči. S čtenářem, cílem, fakty, tónem a délkou dostanete text, který jde rovnou použít.">
        <PromptAnim />
      </AnimFigure>

      <h2 id="proc">Proč AI píše obecné texty</h2>
      <p>
        Jazykový model odhaduje nejpravděpodobnější pokračování textu. Když mu nic neřeknete, napíše průměr ze všech
        podobných popisků, které kdy viděl. Proto texty z AI znějí tak stejně: úvodní fráze, tři odrážky, povzbudivý
        závěr. Každý údaj navíc ho od průměru posune blíž k vašemu produktu a vašemu zákazníkovi.
      </p>
      <p>Stejný úkol zadaný dvakrát:</p>
      <p className="pb-label">Před</p>
      <pre className="pb-prompt">{BEFORE}</pre>
      <p className="pb-label">Po</p>
      <pre className="pb-prompt">{AFTER}</pre>
      <p>
        Druhé zadání zabere minutu. Odpověď na něj obsahuje skutečné parametry, odpovídá na otázku, kterou si rodič
        opravdu klade, a nezní jako reklamní leták. Většinou ji stačí přečíst a vložit.
      </p>

      <h2 id="co-patri">Šest věcí, které patří do zadání</h2>
      <ol>
        <li>Úkol. Co přesně má AI udělat: popis produktu, cenovou nabídku, shrnutí reportu, tabulku z PDF.</li>
        <li>
          Pro koho. Zákazník, který produkt nezná, majitel firmy, úřad, kolega ze skladu. Podle čtenáře AI volí slova i
          míru vysvětlování.
        </li>
        <li>
          Cíl. Co má čtenář po přečtení udělat nebo vědět: vybrat velikost, schválit nabídku, poznat, kde zasáhnout.
        </li>
        <li>
          Fakta. Čísla, termíny, ceny, parametry. Připište „nic dalšího si nedomýšlej“, jinak AI chybějící údaje doplní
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

      <h2 id="sablona">Z dobrého zadání udělejte šablonu</h2>
      <p>
        Tady se dobré zadání začne vracet. Jakmile ho jednou vyladíte, nepište ho znovu. Uložte si ho a u dalšího
        produktu vyměňte jen řádek s fakty. Čtenář, cíl, tón i zakázaná slova zůstávají stejné.
      </p>
      <p>
        Ještě líp je udělat ze šablony vlastního asistenta. ChatGPT tomu říká GPTs, Claude Projekty a Gemini Gemy.
        Asistent má zadání, ceník a pár povedených vzorů uložené natrvalo a vy mu posíláte jen parametry dalšího
        produktu nebo další poptávku. Celý tým pak píše stejně a nikdo nevymýšlí zadání od nuly. Ještě dál jdou{' '}
        <Link href="/poradna/skilly-a-md-soubory">skilly</Link>, soubory s postupem, které si AI načte sama.
      </p>
      <p>
        Kolik takhle ušetříte na úlohách, které se u vás opakují, si můžete spočítat v článku{' '}
        <Link href="/poradna/ai-ve-firme#kalkulacka">AI ve firmě</Link>.
      </p>

      <h2 id="skladacka">Skládačka zadání</h2>
      <p>
        Vyberte, co potřebujete, a přepište podklady podle sebe. Skládačka z nich sestaví zadání a ukáže, jak je úplné.
        Hotový text zkopírujte do ChatGPT, Claude, Gemini nebo Copilota.
      </p>
      <PromptBuilder />

      <h2 id="triky">Pět triků, které používám každý den</h2>
      <ul>
        <li>
          Nechte AI doptat. Věta „Pokud ti něco chybí, nejdřív se zeptej“ ušetří víc času než jakékoli další ladění.
          AI se zeptá na to, co by jinak hádala.
        </li>
        <li>
          Chtějte víc variant. Ze dvou nebo tří verzí si vyberete a nejlepší kousky spojíte. U jediné verze máte sklon
          ji přijmout, i když není dobrá.
        </li>
        <li>
          Dejte vzor. Vložte popisek nebo nabídku, která se vám povedla, a napište „piš stejným stylem“. Vzor řekne
          o tónu víc než přídavná jména.
        </li>
        <li>
          Opravujte v konverzaci. Místo nového zadání napište, co změnit: „kratší, bez druhého odstavce, víc
          o velikostech“. AI má celý kontext pořád k dispozici.
        </li>
        <li>
          Velké dávky po malých kouscích. Sto produktů najednou dopadne hůř než deset desítek. Po první desítce
          zkontrolujte výsledek a zadání podle něj dolaďte.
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
          Chybí fakta. AI pak doplní vlastní, třeba materiál nebo slevu, kterou nemáte. Každé číslo v hotovém textu
          zkontrolujte.
        </li>
        <li>
          Všechno v jednom zadání. „Napiš celý web“ dopadne hůř než pět zadání po stránkách. Jak velkou práci rozdělit,
          popisuje článek <Link href="/poradna/jak-zadavat-ukoly-ai">Jak zadávat úkoly AI</Link>.
        </li>
        <li>
          Text bez čtení. Věty jako „V dnešní uspěchané době“ nebo „Neváhejte nás kontaktovat“ prozradí, že text psala
          AI. Škrtněte je, nebo je rovnou dejte do toho, čemu se vyhnout.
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
          <Link href="/poradna/zadani-pro-grafika">Zadání pro grafika</Link>. Pokud chcete šablony a asistenty postavit
          na úlohách, které ve firmě opravdu děláte, podívejte se na <Link href="/ai-pro-firmy">AI pro firmy</Link>.
        </p>
      </Callout>
    </>
  );
}
