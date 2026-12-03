import Link from 'next/link';
import AssistantPicker from '@/components/poradna/AssistantPicker';
import { AnimFigure, RagAnim } from '@/components/poradna/ArticleAnims';
import { Callout, Photo } from './parts';

const OPTIONS = [
  ['Projekt v ChatGPT nebo Claude, vlastní GPT, Gem', 'Malý tým', 'do desítek', 'den'],
  ['Agent v Microsoft 365 Copilot', 'Firmy v Microsoft 365', 'stovky a víc', 'dny'],
  ['NotebookLM, Gemini ve Workspace', 'Firmy v Google Workspace', 'desítky', 'den'],
  ['Vlastní asistent přes API (RAG)', 'Zákazníci na webu, napojení na systémy', 'tisíce', 'týdny'],
];

const INSTRUCTIONS = `Odpovídej jen z přiložených dokumentů.
Když odpověď v dokumentech nenajdeš, napiš: „V podkladech to nemám“ a doporuč, na koho se obrátit.
U každé odpovědi uveď název dokumentu a kapitolu, ze které vycházíš.
Ceny, termíny a čísla přebírej přesně, nezaokrouhluj a nedopočítávej.
Piš stručně, česky a vykej.`;

export default function FiremniAiAsistent() {
  return (
    <>
      <ul className="toc" aria-label="Obsah článku">
        <li>
          <a href="#jak-funguje">Jak funguje</a>
        </li>
        <li>
          <a href="#moznosti">Kterou cestou</a>
        </li>
        <li>
          <a href="#podklady">Podklady</a>
        </li>
        <li>
          <a href="#test">Test na 30 otázkách</a>
        </li>
        <li>
          <a href="#web">Chatbot na webu</a>
        </li>
        <li>
          <a href="#chyby">Chyby</a>
        </li>
      </ul>

      <p>
        Jaká je lhůta na zakázkový tisk? Kde je poslední vzor smlouvy? Kolik stojí doprava na Slovensko? Takové otázky
        padají ve firmě denně a odpovídá na ně pořád ten samý člověk. Asistent nad firemními dokumenty odpoví za pár
        vteřin a ukáže, ze kterého dokumentu odpověď vzal. Když odpověď v podkladech není, má to přiznat. Jak ho
        nastavit, aby to opravdu dělal, popisuje tenhle článek.
      </p>

      <AnimFigure caption="Asistent dohledá odpověď v dokumentech a přidá zdroj. Na otázku, kterou podklady neřeší, odpoví, že ji nezná.">
        <RagAnim />
      </AnimFigure>

      <h2 id="jak-funguje">Jak asistent nad dokumenty funguje</h2>
      <p>
        Jazykový model vaše dokumenty nezná a ani se je „nenaučí“. Při každé otázce systém v dokumentech vyhledá pasáže,
        které s ní souvisejí, a pošle je modelu spolu s otázkou. Model pak odpoví z nich. Odborně se tomu říká RAG,
        generování odpovědí s vyhledáváním.
      </p>
      <p>Z toho plynou tři praktické věci:</p>
      <ul>
        <li>Asistent je tak dobrý, jak dobře najde správnou pasáž. Když leží vedle sebe starý a nový ceník, může vzít ten starý.</li>
        <li>Dokumenty se nepoužívají k trénování modelu. Ve firemních tarifech je poskytovatel podle svých podmínek nepoužívá vůbec.</li>
        <li>
          Když se změní ceník, stačí vyměnit dokument. Nic se nepřeučuje, jen se znovu načte.
        </li>
      </ul>

      <h2 id="moznosti">Kterou cestou: čtyři možnosti</h2>
      <div className="table-wrap">
        <table className="fmt-table">
          <caption>Možnosti firemního AI asistenta nad dokumenty</caption>
          <thead>
            <tr>
              <th scope="col">Řešení</th>
              <th scope="col">Pro koho</th>
              <th scope="col">Dokumentů</th>
              <th scope="col">Nastavení</th>
            </tr>
          </thead>
          <tbody>
            {OPTIONS.map(([n, w, c, e]) => (
              <tr key={n}>
                <th scope="row">{n}</th>
                <td>{w}</td>
                <td>{c}</td>
                <td>{e}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Odpovězte na čtyři otázky a uvidíte, kterou cestou začít:</p>
      <AssistantPicker />

      <h2 id="podklady">Podklady rozhodují víc než nástroj</h2>
      <p>
        Když asistent „nefunguje“, bývá chyba nejčastěji v podkladech. Než cokoli nahrajete, udělejte pořádek:
      </p>
      <ul>
        <li>Jedna platná verze. Staré ceníky a koncepty smažte nebo přesuňte mimo dosah asistenta.</li>
        <li>Jeden dokument, jedno téma, srozumitelný název. „Ceník tisku 2026“ místo „final_v3_opravene“.</li>
        <li>V každém dokumentu datum platnosti. Asistent ho pak může uvést v odpovědi.</li>
        <li>
          Naskenované papíry převeďte na text, který jde prohledávat. Tabulky nechte jako tabulky, ne jako obrázek.
        </li>
        <li>U každého dokumentu je jasné, kdo ho aktualizuje, když se něco změní.</li>
      </ul>
      <Photo
        src="/poradna/firemni-ai-asistent-2.webp"
        alt="Pohled shora na stůl s úhledně seřazenými šanony a složkami ve fialové a tyrkysové barvě, ruka zařazuje další složku"
        caption="Úklid podkladů zabere víc času než nastavení asistenta. Vyplatí se ale i bez AI."
      />

      <h2 id="test">Test na třiceti otázkách</h2>
      <p>
        Než asistenta pustíte k lidem, posbírejte třicet skutečných otázek z e-mailů a chatu. Přidejte i pár takových, na
        které odpověď v podkladech není. Ke každé si zapište správnou odpověď a pak výsledky asistenta rozdělte do čtyř
        skupin: správně se zdrojem, správně bez zdroje, špatně a vymyšleno. Vymyšlené odpovědi jsou nejhorší, protože
        vypadají věrohodně.
      </p>
      <p>Hodně jich ubere pár vět v pokynech asistenta:</p>
      <pre className="pb-prompt">{INSTRUCTIONS}</pre>
      <p>
        Test zopakujte po každé větší změně dokumentů nebo nastavení. Třicet otázek projdete za hodinu a víte, jestli
        se něco nerozbilo.
      </p>
      <Photo
        src="/poradna/firemni-ai-asistent-3.webp"
        alt="Tým u stolu testuje AI asistenta: jedna kolegyně čte otázky z papíru, kolega píše do notebooku, třetí lepí barevné nálepky"
        caption="Jeden čte otázky, druhý je zadává, třetí zapisuje výsledky. Za hodinu je hotovo."
      />

      <h2 id="web">Chatbot pro zákazníky na webu</h2>
      <p>
        Asistent, který odpovídá zákazníkům, je jiná liga. Co napíše, napsala firma. V roce 2024 musela kanadská
        letecká společnost Air Canada zákazníkovi doplatit rozdíl v ceně letenky, protože mu chatbot na webu popsal
        podmínky slevy, které ve skutečnosti neplatily. Tribunál odmítl argument, že za chatbota firma neodpovídá.
      </p>
      <ul>
        <li>Zákazník musí vědět, že mluví s AI. Od srpna 2026 to výslovně vyžaduje AI Act.</li>
        <li>Chatbot má jasně dané, o čem mluví. Slevy, reklamace a smlouvy předává člověku.</li>
        <li>Vždycky je po ruce cesta k člověku: e-mail, telefon, formulář.</li>
        <li>
          Konverzace se ukládají a pravidelně procházejí. Najdete v nich i otázky, na které na webu chybí odpověď.
        </li>
        <li>
          Počítejte s tím, že ho někdo zkusí přimět k nesmyslům. Jak se bránit, popisuje článek{' '}
          <Link href="/poradna/bezpecnost-ai-ve-firme">Bezpečnost AI ve firmě</Link>.
        </li>
      </ul>

      <h2 id="chyby">Chyby, kvůli kterým asistent nefunguje</h2>
      <ul>
        <li>Celý disk najednou. Začněte deseti dokumenty, na které se lidé ptají nejčastěji.</li>
        <li>Žádný test. Bez sady otázek nepoznáte, jestli asistent odpovídá líp, nebo hůř než minulý měsíc.</li>
        <li>
          Asistent vidí víc než tazatel. Když čte mzdy nebo smlouvy, může je komukoli prozradit. Hlídejte, co do
          podkladů patří, a víc v článku <Link href="/poradna/co-nevkladat-do-ai">Co do ChatGPT nikdy nevkládat</Link>.
        </li>
        <li>
          Složité výpočty. Kalkulaci ceny z několika tabulek spočítá spolehlivěji tabulka nebo systém. Asistent ať
          vysvětlí, kde co najít.
        </li>
        <li>Nikdo ho nevlastní. Po půl roce má zastaralé podklady a lidé mu přestanou věřit.</li>
      </ul>
      <Callout title="Asistent nad vašimi dokumenty">
        <p>
          Pomůžu vybrat cestu, uklidit podklady, nastavit asistenta a otestovat ho na vašich otázkách. Víc na stránce{' '}
          <Link href="/ai-pro-firmy">AI pro firmy</Link>. Kde AI ve firmě ušetří nejvíc času, popisuje článek{' '}
          <Link href="/poradna/ai-ve-firme">AI ve firmě</Link>.
        </p>
      </Callout>
    </>
  );
}
