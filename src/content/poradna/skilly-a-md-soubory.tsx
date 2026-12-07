import Link from 'next/link';
import SkillBuilder from '@/components/poradna/SkillBuilder';
import { AnimFigure, SkillAnim } from '@/components/poradna/ArticleAnims';
import { Callout, Photo } from './parts';

const MARKS = [
  ['# Nadpis', 'hlavní nadpis'],
  ['## Podnadpis', 'nadpis kapitoly'],
  ['- položka', 'odrážka'],
  ['1. krok', 'číslovaný postup'],
  ['**důležité**', 'tučné písmo'],
  ['[ceník](cenik.md)', 'odkaz na jiný soubor'],
];

const FILES = [
  ['AGENTS.md, CLAUDE.md', 'Pravidla, která platí pořád: kdo jste, jak píšete, kde co leží, co je zakázané', 'na začátku každé práce ve složce'],
  ['SKILL.md', 'Postup na jednu opakovanou práci', 'jen když se ta práce objeví'],
  ['Podklady (cenik.md, vzory.md)', 'Fakta, na která se postup odkazuje', 'až když je krok potřebuje'],
];

const WHERE = [
  ['Claude (aplikace i web)', 'Všechny tarify včetně bezplatného, musí být zapnuté spouštění kódu', 'Složku se skillem zabalte do ZIP a nahrajte v části Customize → Skills'],
  ['ChatGPT', 'Business, Enterprise a Edu podle nastavení firmy', 'Plugins → Skills, vytvořit v chatu nebo nahrát z počítače'],
  ['Claude Code, Codex, GitHub Copilot, Gemini CLI', 'Nástroje, které pracují přímo se složkou v počítači', 'Složku se skillem uložte tam, kde ji nástroj hledá'],
  ['Cokoli jiného', 'Projekty, vlastní GPT, Gemy i obyčejný chat', 'Text souboru vložte do pokynů nebo ho přiložte k první zprávě'],
];

const EXAMPLE = `---
name: cenova-nabidka
description: "Sestaví cenovou nabídku z poptávky a ceníku. Použij, když uživatel vloží poptávku, chce nacenit zakázku nebo připravit nabídku."
---

# Cenová nabídka

## Postup
1. Vypiš z poptávky položky, počty, rozměry a termín.
2. Když chybí údaj, který mění cenu, zeptej se. Jinak pokračuj.
3. Spočítej tabulku podle souboru cenik.md.
4. Napiš nabídku podle souboru vzor-nabidky.md.

## Pravidla
- Ceny jen z ceníku. Co v něm není, označ „doplnit“.
- Slevu nenabízej, rozhoduje o ní obchodník.

## Než odevzdáš
- Sedí součty?
- Odpovídá nabídka na každý bod poptávky?`;

const TREE = `cenova-nabidka/
  SKILL.md           postup a pravidla
  cenik.md           aktuální ceny
  vzor-nabidky.md    nabídka, která se povedla`;

const EXTRACT = `Právě jsme spolu dodělali nabídku a jsem s ní spokojený.
Napiš z téhle konverzace SKILL.md, podle kterého ji příště připravíš napoprvé.
Zahrň hlavně to, co jsem ti musel opravovat. Obecné rady vynech.`;

export default function SkillyAMdSoubory() {
  return (
    <>
      <ul className="toc" aria-label="Obsah článku">
        <li>
          <a href="#md">Co je MD soubor</a>
        </li>
        <li>
          <a href="#soubory">Které soubory</a>
        </li>
        <li>
          <a href="#skill">Co je skill</a>
        </li>
        <li>
          <a href="#generator">Generátor skillu</a>
        </li>
        <li>
          <a href="#kam">Kam s ním</a>
        </li>
        <li>
          <a href="#jak-napsat">Jak napsat dobrý</a>
        </li>
        <li>
          <a href="#bezpecnost">Bezpečnost</a>
        </li>
      </ul>

      <p>
        Pokaždé, když otevřete nový chat, začínáte od nuly. Znovu vysvětlujete, že zákazníkům vykáte, ceny se berou
        z ceníku a nabídka má mít na konci platnost čtrnáct dní. Kolega u vedlejšího stolu vysvětluje totéž, jen trochu
        jinak, a dostává jiné nabídky.
      </p>
      <p>
        Dá se to napsat jednou, do obyčejného textového souboru. AI si ho načte sama, když ho potřebuje. Takovým souborům
        se říká skilly a k jejich napsání programátora nepotřebujete.
      </p>

      <AnimFigure caption="AI zná jen názvy a popisy skillů. Podle úkolu otevře ten správný, přečte si postup a drží se ho.">
        <SkillAnim />
      </AnimFigure>

      <h2 id="md">Co je MD soubor</h2>
      <p>
        MD je zkratka pro Markdown, způsob, jak v obyčejném textu označit nadpisy a seznamy. Soubor s koncovkou .md otevřete
        v Poznámkovém bloku a přečtete i bez znalosti značek. Celé to vypadá takhle:
      </p>
      <div className="table-wrap">
        <table className="fmt-table">
          <caption>Šest značek Markdownu, které stačí znát</caption>
          <thead>
            <tr>
              <th scope="col">Napíšete</th>
              <th scope="col">Znamená</th>
            </tr>
          </thead>
          <tbody>
            {MARKS.map(([m, d]) => (
              <tr key={m}>
                <th scope="row">
                  <code>{m}</code>
                </th>
                <td>{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Pro AI je Markdown výhodnější než Word nebo PDF. Nadpisy jí řeknou, co k čemu patří, a nic se neztratí při převodu.
        Vytvoříte ho tak, že v Poznámkovém bloku napíšete text a uložíte ho s názvem třeba <code>pravidla.md</code>. Nebo
        o převod wordového dokumentu požádáte samotnou AI.
      </p>

      <h2 id="soubory">Které soubory se používají a k čemu</h2>
      <div className="table-wrap">
        <table className="fmt-table">
          <caption>Soubory, kterými AI dáváte pravidla a postupy</caption>
          <thead>
            <tr>
              <th scope="col">Soubor</th>
              <th scope="col">Co v něm je</th>
              <th scope="col">Kdy ho AI čte</th>
            </tr>
          </thead>
          <tbody>
            {FILES.map(([f, w, r]) => (
              <tr key={f}>
                <th scope="row">{f}</th>
                <td>{w}</td>
                <td>{r}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        AGENTS.md je společný formát, kterému rozumí většina nástrojů pro práci se soubory. CLAUDE.md je jeho obdoba
        pro Claude Code. Protože se oba načítají pokaždé, držte je krátké. Anthropic u CLAUDE.md doporučuje do 200 řádků,
        s delším souborem se AI pravidly řídí hůř. Všechno, co platí jen pro jednu práci, přesuňte do skillu.
      </p>

      <h2 id="skill">Co je skill a jak funguje</h2>
      <p>
        Skill je složka se souborem SKILL.md. Nahoře má název a popis, pod nimi postup. Vedle můžou ležet další soubory,
        třeba ceník nebo vzor:
      </p>
      <pre className="pb-prompt pb-code">{TREE}</pre>
      <p>
        AI se chová jako člověk s kartotékou. Na začátku zná jen názvy a popisy všech skillů. Když úkol odpovídá některému
        popisu, kartu vytáhne a přečte celý postup. Ceník otevře, až když počítá ceny. Díky tomu můžete mít skillů
        desítky a nepletou se jí.
      </p>
      <pre className="pb-prompt pb-code">{EXAMPLE}</pre>
      <p>
        O tom, jestli se skill vůbec použije, rozhoduje řádek <code>description</code>. Napište do něj, co skill dělá
        a při jakých slovech se má ozvat. „Pomáhá s nabídkami“ je málo. „Použij, když uživatel vloží poptávku nebo chce
        nacenit zakázku“ funguje.
      </p>
      <Photo
        src="/poradna/skilly-a-md-soubory-2.webp"
        alt="Otevřené fialové desky na dřevěném stole, v nich list s postupem, menší vzorový list, tyrkysové kartičky a pravítko"
        caption="Skill je jako desky pro nového kolegu: nahoře postup, pod ním ceník a vzor."
      />

      <h2 id="generator">Generátor skillu</h2>
      <p>
        Vyberte práci, přepište ji podle sebe a soubor si stáhněte. Poslední volba vytvoří pravidla pro celou firmu.
      </p>
      <SkillBuilder />

      <h2 id="kam">Kam hotový soubor dát</h2>
      <p>
        Formát skillů zveřejnil Anthropic v prosinci 2025 jako otevřený standard a další výrobci ho převzali. Jeden skill
        tak můžete použít ve více nástrojích. Stav k prosinci 2026:
      </p>
      <div className="table-wrap">
        <table className="fmt-table">
          <caption>Kde skilly fungují</caption>
          <thead>
            <tr>
              <th scope="col">Nástroj</th>
              <th scope="col">Pro koho</th>
              <th scope="col">Jak ho přidat</th>
            </tr>
          </thead>
          <tbody>
            {WHERE.map(([n, p, h]) => (
              <tr key={n}>
                <th scope="row">{n}</th>
                <td>{p}</td>
                <td>{h}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Ve firemních tarifech Claude i ChatGPT jde skill sdílet s kolegy. Upravíte ho na jednom místě a všichni pracují
        podle stejné verze.
      </p>

      <h2 id="jak-napsat">Jak napsat skill, který opravdu pomůže</h2>
      <p>
        Nezačínejte prázdným souborem. Udělejte práci s AI jednou v chatu, opravujte ji, dokud nejste spokojení, a pak jí
        napište:
      </p>
      <pre className="pb-prompt">{EXTRACT}</pre>
      <p>Výsledek ještě projděte:</p>
      <ul>
        <li>
          Škrtněte, co AI umí sama. „Piš srozumitelně a bez chyb“ nic nezmění. „Termín piš jako datum, ne jako počet dní“
          ano.
        </li>
        <li>Ke každému zákazu připište důvod. AI pak lépe odhadne i situaci, na kterou jste nemysleli.</li>
        <li>Jeden skill na jednu práci. Nabídka a reklamace jsou dva soubory.</li>
        <li>Ceny a další údaje, které se mění, dejte do samostatného souboru. Postup pak nemusíte přepisovat.</li>
        <li>
          Vyzkoušejte ho na pěti starých zakázkách, u kterých víte, jak měly dopadnout. Co AI udělala jinak, doplňte do
          pravidel.
        </li>
      </ul>
      <Photo
        src="/poradna/skilly-a-md-soubory-3.webp"
        alt="Zkušený kolega s šedým plnovousem vysvětluje v tiskařské dílně svůj postup mladé kolegyni, která ho zapisuje do notebooku"
        caption="Nejlepší skill napíše člověk, který práci dělá deset let. Stačí, když ji nahlas popíše a někdo to zapíše."
      />
      <p>
        Vedlejší užitek je, že vám ve firmě vznikne sepsaný postup. Hodí se novému kolegovi, i když AI zrovna nefunguje.
      </p>

      <h2 id="bezpecnost">Na co si dát pozor</h2>
      <ul>
        <li>
          Cizí skilly si před použitím přečtěte. Můžou obsahovat programy, které AI spustí na vašem počítači, nebo pokyny
          poslat data jinam. Anthropic i OpenAI doporučují instalovat jen skilly z důvěryhodných zdrojů.
        </li>
        <li>Hesla a přístupové klíče do MD souborů nepatří. Jsou to obyčejné texty, které si přečte každý.</li>
        <li>
          Skill je pokyn a AI ho občas nedodrží. Co se stát nesmí, zakažte v oprávněních nástroje.
        </li>
        <li>
          Určete, kdo soubor udržuje, a napište do něj datum poslední změny. Skill se starým ceníkem napáchá víc škody než
          žádný.
        </li>
      </ul>
      <Callout title="Kdy skill a kdy něco jiného">
        <p>
          Když má AI hlavně odpovídat na otázky z dokumentů, postavte{' '}
          <Link href="/poradna/firemni-ai-asistent">firemního asistenta</Link>. Když má práce běžet sama, jakmile přijde
          e-mail, hodí se <Link href="/poradna/automatizace-s-ai">automatizace</Link>. Jak práci nejdřív rozložit na
          kroky, popisuje článek <Link href="/poradna/jak-zadavat-ukoly-ai">Jak zadávat úkoly AI</Link>. A pokud chcete
          skilly připravit pro celý tým, podívejte se na <Link href="/ai-pro-firmy">AI pro firmy</Link>.
        </p>
      </Callout>
    </>
  );
}
