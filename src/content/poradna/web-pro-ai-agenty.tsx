import Link from 'next/link';
import RobotsBuilder from '@/components/poradna/RobotsBuilder';
import WebChecklist, { type CheckGroup } from '@/components/poradna/WebChecklist';
import { AnimFigure, AgentWebAnim } from '@/components/poradna/ArticleAnims';
import { Callout, Photo } from './parts';

const BOTS = [
  ['Vyhledávací', 'OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot', 'Hledají stránky, které AI ukáže v odpovědi s odkazem', 'Pustit'],
  ['Na pokyn člověka', 'ChatGPT-User, Claude-User, Perplexity-User', 'Otevřou stránku, protože se na ni někdo v chatu zeptal', 'Pustit'],
  ['Trénovací', 'GPTBot, ClaudeBot, CCBot', 'Sbírají texty, na kterých se učí další verze modelů', 'Jak chcete'],
];

const PRODUCT_LD = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Dětská pláštěnka Kapka, vel. 110",
  "image": "https://www.vasefirma.cz/foto/kapka-110.jpg",
  "description": "Pláštěnka do školky, vodní sloupec 5 000 mm, podlepené švy.",
  "brand": { "@type": "Brand", "name": "Kapka" },
  "gtin13": "8590000000008",
  "offers": {
    "@type": "Offer",
    "url": "https://www.vasefirma.cz/kapka-110",
    "price": "690",
    "priceCurrency": "CZK",
    "availability": "https://schema.org/InStock"
  }
}
</script>`;

const LLMS = `# Vaše firma
> Rodinný e-shop s dětským oblečením do deště. Posíláme po celém Česku.

## Nákup
- [Doprava a platba](https://www.vasefirma.cz/doprava): ceny a termíny
- [Vrácení a reklamace](https://www.vasefirma.cz/vraceni): 30 dní na vrácení

## Sortiment
- [Pláštěnky](https://www.vasefirma.cz/plastenky): velikosti 86 až 140
- [Tabulka velikostí](https://www.vasefirma.cz/velikosti)`;

const FEED = [
  ['Název', 'Druh, značka, model, velikost nebo barva', '„Kapka 110“'],
  ['Popis', 'Parametry a pro koho se hodí', 'reklamní slogan'],
  ['Cena a měna', 'stejná jako na stránce, včetně slevy', 'stará cena ve feedu'],
  ['Dostupnost', 'skladem, na objednávku, vyprodáno', '„volejte“'],
  ['EAN (GTIN)', 'skutečný kód výrobce, pokud existuje', 'vymyšlené číslo'],
  ['Doprava a vrácení', 'cena dopravy, počet dní na vrácení', 'jen odkaz na obchodní podmínky'],
];

const CHECKLIST: CheckGroup[] = [
  {
    title: 'Dostanou se k vám',
    items: [
      'robots.txt pouští vyhledávací roboty',
      'Firewall ani hosting AI roboty neblokuje',
      'Texty a ceny jsou v HTML i s vypnutým JavaScriptem',
      'Mapa webu (sitemap.xml) je aktuální',
    ],
  },
  {
    title: 'Rozumí vám',
    items: [
      'Na úvodní stránce je jednou větou, co děláte, pro koho a kde',
      'Ceník, otevírací doba a kontakt jsou text, ne obrázek nebo PDF',
      'Stránky mají strukturovaná data (firma, produkt, drobečková navigace)',
      'Adresa a telefon jsou stejné na webu, na Googlu i na Firmy.cz',
    ],
  },
  {
    title: 'Umí web ovládat',
    items: [
      'Tlačítka jsou opravdová tlačítka a mají srozumitelný název',
      'Každé pole formuláře má popisek',
      'Cookie lišta jde zavřít jedním klepnutím a nic nezakrývá',
      'Formulář nebo košík projdete jen klávesnicí',
    ],
  },
  {
    title: 'E-shop navíc',
    items: [
      'Cena, dostupnost a doprava ve feedu odpovídají webu',
      'Produkty mají EAN a parametry vypsané v textu',
      'Cena dopravy a podmínky vrácení jdou najít bez vložení do košíku',
      'Objednat jde bez registrace a před odesláním je vidět konečná cena',
    ],
  },
];

export default function WebProAiAgenty() {
  return (
    <>
      <ul className="toc" aria-label="Obsah článku">
        <li>
          <a href="#kdo-chodi">Kdo na web chodí</a>
        </li>
        <li>
          <a href="#robots">robots.txt</a>
        </li>
        <li>
          <a href="#obsah">Čitelný obsah</a>
        </li>
        <li>
          <a href="#data">Strukturovaná data</a>
        </li>
        <li>
          <a href="#ovladani">Ovládání pro agenty</a>
        </li>
        <li>
          <a href="#e-shop">E-shop</a>
        </li>
        <li>
          <a href="#kontrola">Kontrolní seznam</a>
        </li>
        <li>
          <a href="#mereni">Měření</a>
        </li>
      </ul>

      <p>
        „Najdi mi dětskou pláštěnku do 800 korun, která bude do pátku doma.“ Takovou větu dnes lidé píšou do ChatGPT nebo
        Gemini a dostanou tři tipy s odkazy. O tom, jestli je mezi nimi váš e-shop, rozhoduje i to, jestli robot dokázal
        přečíst cenu, dostupnost a termín dodání.
      </p>
      <p>
        Většina přípravy je obyčejná poctivá práce na webu, která pomůže i Googlu a lidem. Pár věcí je nových a o některých
        se píše víc, než si zaslouží.
      </p>

      <AnimFigure caption="Stejný produkt dvakrát. Z ceny v obrázku a skladovosti, která se objeví až po kliknutí, robot nic nepozná. Z textu a strukturovaných dat ano.">
        <AgentWebAnim />
      </AnimFigure>

      <h2 id="kdo-chodi">Kdo všechno na web chodí</h2>
      <div className="table-wrap">
        <table className="fmt-table">
          <caption>Tři druhy AI robotů</caption>
          <thead>
            <tr>
              <th scope="col">Druh</th>
              <th scope="col">Jména</th>
              <th scope="col">Co dělají</th>
              <th scope="col">Doporučení</th>
            </tr>
          </thead>
          <tbody>
            {BOTS.map(([k, n, w, r]) => (
              <tr key={k}>
                <th scope="row">{k}</th>
                <td>{n}</td>
                <td>{w}</td>
                <td>{r}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Čtvrtou skupinu tvoří agenti, kteří ovládají prohlížeč místo člověka. Klikají, vyplňují formuláře a v přehledu
        návštěvnosti se často tváří jako běžný návštěvník.
      </p>

      <h2 id="robots">robots.txt: koho pustit</h2>
      <p>
        Soubor robots.txt leží v kořeni webu a říká robotům, kam smějí. Najdete ho, když za svou doménu napíšete{' '}
        <code>/robots.txt</code>. Nejčastější chyba je, že kdysi někdo zakázal „všechny AI roboty“ a s trénovacími zmizeli
        i vyhledávací. Kdo zablokuje OAI-SearchBot, toho ChatGPT ve vyhledávání přestane citovat.
      </p>
      <RobotsBuilder />
      <ul>
        <li>
          Dodržování souboru je dobrovolné. Roboti „na pokyn“ od OpenAI a Perplexity se jím ale řídit nemusí, protože
          stránku otevírají jménem člověka.
        </li>
        <li>
          Robota může zastavit i firewall. Pokud máte Cloudflare nebo jinou ochranu, podívejte se, jestli AI roboty
          neblokuje ve výchozím nastavení.
        </li>
        <li>
          Google-Extended neovlivňuje pozice ve vyhledávání. Rozhoduje o tom, jestli Google váš obsah použije k tréninku
          a v odpovědích Gemini mimo vyhledávač.
        </li>
      </ul>

      <h2 id="obsah">Obsah, který robot přečte</h2>
      <p>
        Otevřete svou nejdůležitější stránku, vypněte JavaScript a načtěte ji znovu. Co zmizelo, to spousta robotů nevidí.
        Analýza společnosti Vercel z konce roku 2024 ukázala, že roboti OpenAI ani Anthropicu JavaScript nespouštějí. Google
        ano.
      </p>
      <ul>
        <li>Ceník, rozměry a otevírací doba patří do textu. Z obrázku nebo PDF je robot přečte hůř, nebo vůbec.</li>
        <li>
          Odpovídejte konkrétně. „Objednávky do 12 hodin odesíláme týž den“ jde ocitovat. „Rychlé dodání
          po celé republice“ ne.
        </li>
        <li>Jedna stránka na jednu službu nebo produkt, s nadpisem, který ji pojmenuje.</li>
        <li>
          Nepište zvláštní texty pro AI. Google výslovně říká, že to není potřeba, a stránky vyrobené pro každou variantu
          dotazu bere jako spam.
        </li>
      </ul>

      <h2 id="data">Strukturovaná data a llms.txt</h2>
      <p>
        Strukturovaná data jsou údaje v kódu stránky, které návštěvník nevidí a stroj je přečte bez hádání: tohle je cena,
        tohle měna, tohle je skladem. U produktu vypadají takhle:
      </p>
      <pre className="pb-prompt pb-code">{PRODUCT_LD}</pre>
      <p>
        Hotové e-shopové systémy je většinou vkládají samy. Ověříte to v nástroji Rich Results Test od Googlu. Podle Googlu
        nejsou pro odpovědi AI nutná, ale pořád přinášejí cenu a hvězdičky do výsledků hledání. Rozbalovací otázky (FAQ)
        už Google od května 2026 ve výsledcích neukazuje, kvůli nim je přidávat nemusíte.
      </p>
      <h3 className="art-sub">Potřebujete llms.txt?</h3>
      <p>
        Je to návrh z roku 2024: textový soubor v kořeni webu, který AI stručně řekne, kdo jste a kde co najde. Google ho
        pro vyhledávání nepoužívá a pozice vám nezlepší ani nezhorší. Na druhou stranu ho hlídá pokusný test Lighthouse
        pro agenty. Když vám to zabere dvacet minut, klidně ho přidejte, ale až nakonec:
      </p>
      <pre className="pb-prompt pb-code">{LLMS}</pre>
      <Photo
        src="/poradna/web-pro-ai-agenty-3.webp"
        alt="Vývojář a majitelka obchodu u velkého monitoru, vlevo na obrazovce barevný e-shop, vpravo stejná stránka jako strom propojených rámečků"
        caption="Vlevo stránka, jak ji vidí zákazník. Vpravo struktura, kterou čte robot."
      />

      <h2 id="ovladani">Aby agent dokázal kliknout</h2>
      <p>
        Agent v prohlížeči pozná stránku třemi způsoby: podle snímku obrazovky, podle kódu a podle takzvaného stromu
        přístupnosti, který používají i čtečky pro nevidomé. Co pomáhá nevidomému zákazníkovi, pomáhá i agentovi. Google
        na webu web.dev doporučuje hlavně tohle:
      </p>
      <ul>
        <li>Tlačítka a odkazy udělané jako tlačítka a odkazy, ne jako obrázek, na který jde náhodou kliknout.</li>
        <li>U každého pole popisek. Šedý text uvnitř pole nestačí, po kliknutí zmizí.</li>
        <li>Žádné průhledné vrstvy přes obsah. Na vyskakovacím okně s newsletterem agent často skončí.</li>
        <li>Stránka, která při načítání neposkakuje, a tlačítko „Do košíku“ na všech produktech na stejném místě.</li>
      </ul>
      <p>
        Vyzkoušejte si to sami: odložte myš a zkuste objednat jen klávesami Tab a Enter. Kde se zaseknete, tam se
        pravděpodobně zasekne i agent. Přístupnost je navíc pro větší e-shopy povinná, podrobnosti jsou v článku{' '}
        <Link href="/poradna/web-pro-zivnostnika#e-shop">Web pro živnostníka</Link>.
      </p>
      <p>
        O něco dál jde WebMCP, návrh, podle kterého web agentovi sám nabídne funkce jako „najdi produkt“ nebo „přidej do
        košíku“. Chrome ho zatím jen testuje a může se změnit. Malé firmy s ním můžou počkat.
      </p>

      <h2 id="e-shop">E-shop: co platí v Česku na konci roku 2026</h2>
      <p>
        Nákup přímo v chatu u nás zatím nefunguje. ChatGPT má nakupování spuštěné v USA a i tam posílá zákazníka
        zaplatit do e-shopu. Placení v Gemini a ve vyhledávání přes protokol UCP otevřel Google pro vybrané obchodníky
        v USA, Kanadě a Austrálii. Agent vám tedy přivede zákazníka na stránku produktu a objednávka proběhne u vás.
      </p>
      <p>
        Připravit si můžete data. Feed, tedy soubor se všemi produkty, už nejspíš máte kvůli Heurece, Zboží.cz nebo
        Googlu. Teď záleží na tom, jak je vyplněný:
      </p>
      <div className="table-wrap">
        <table className="fmt-table">
          <caption>Co zkontrolovat v produktovém feedu</caption>
          <thead>
            <tr>
              <th scope="col">Údaj</th>
              <th scope="col">Dobře</th>
              <th scope="col">Špatně</th>
            </tr>
          </thead>
          <tbody>
            {FEED.map(([n, ok, no]) => (
              <tr key={n}>
                <th scope="row">{n}</th>
                <td>{ok}</td>
                <td>{no}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Shoptet má od léta 2026 i samostatný feed pro OpenAI. Slouží pro placenou reklamu v ChatGPT a sám o sobě vás do
        běžných odpovědí nedostane.
      </p>
      <Photo
        src="/poradna/web-pro-ai-agenty-2.webp"
        alt="Majitel e-shopu ve skladu drží krabici s produktem a porovnává ji se stránkou produktu na tabletu"
        caption="Parametr, který je jen na krabici, pro AI neexistuje. Opište ho do textu i do feedu."
      />
      <p>
        Počítejte i s tím, že agent občas udělá chybu. Pomůže souhrn objednávky s konečnou cenou před odesláním, ochrana
        proti dvojímu odeslání a e-mail, ze kterého jde objednávku hned zrušit.
      </p>

      <h2 id="kontrola">Kontrolní seznam pro web a e-shop</h2>
      <p>Odškrtejte, co máte hotové. Pokud e-shop neprovozujete, poslední část přeskočte.</p>
      <WebChecklist groups={CHECKLIST} />

      <h2 id="mereni">Jak poznat, že to funguje</h2>
      <ol>
        <li>
          Sepište deset otázek, které by zákazník položil, než vás najde: „kdo v Hradci tiskne roll-upy do druhého dne“.
          Položte je v ChatGPT, Gemini a Perplexity a zapište, kdo se v odpovědích objevil a jestli údaje o vás sedí.
        </li>
        <li>
          V Google Analytics se podívejte na návštěvy z adres chatgpt.com, perplexity.ai, gemini.google.com a claude.ai.
          Bývá jich málo. Zajímavější je, jestli z nich chodí poptávky.
        </li>
        <li>Nechte si od správce hostingu vypsat z logů, kteří roboti chodí a jestli nedostávají chybu 403.</li>
        <li>Za čtvrt roku otázky zopakujte.</li>
      </ol>
      <p>
        Umístění v odpovědích AI vám nikdo poctivě nezaručí, stejný dotaz dá dvěma lidem různé tipy. Pokud máte čas jen na
        jedno odpoledne, zkontrolujte robots.txt, přepište ceny a podmínky z obrázků do textu a opravte feed.
      </p>
      <Callout title="Kontrola webu pro roboty a agenty">
        <p>
          Projdu váš web nebo e-shop očima robota, sepíšu, co mu brání, a opravím to. Víc na stránkách{' '}
          <Link href="/ai-pro-firmy">AI pro firmy</Link> a <Link href="/webdesign">Webdesign</Link>. Pokud má na vašem webu
          odpovídat vlastní chatbot, začněte článkem{' '}
          <Link href="/poradna/firemni-ai-asistent#web">Firemní AI asistent</Link>.
        </p>
      </Callout>
    </>
  );
}
